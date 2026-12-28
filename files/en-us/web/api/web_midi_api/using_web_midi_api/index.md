---
title: Using the Web MIDI API
slug: Web/API/Web_MIDI_API/Using_Web_MIDI_API
page-type: guide
---

{{DefaultAPISidebar("Web MIDI API")}}{{SecureContext_Header}}

The [Web MIDI API](/en-US/docs/Web/API/Web_MIDI_API) lets web applications connect to MIDI (Musical Instrument Digital Interface) hardware such as keyboards, drum pads, controllers, and synthesizers.
This guide walks through the core workflow: requesting permission, discovering connected devices, reacting to connection changes, receiving input messages, and sending output messages.

## Prerequisites and security

Before calling the API, keep these requirements in mind:

- **Secure context:** {{domxref("navigator.requestMIDIAccess()")}} only works over HTTPS or `localhost`.
- **User permission:** The browser prompts the user before granting access. Access can also be blocked by the [`midi`](/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy/midi) `Permissions-Policy` header.
- **Browser support:** Check the browser compatibility table on the [Web MIDI API](/en-US/docs/Web/API/Web_MIDI_API#browser_compatibility) overview page before shipping to users.

## Step 1: Request MIDI access

Call {{domxref("navigator.requestMIDIAccess()")}} to ask for access to the user's MIDI devices.
It returns a {{jsxref("Promise")}} that resolves to a {{domxref("MIDIAccess")}} object if permission is granted, or rejects if access is denied or unsupported.

```js
async function initMIDI() {
  if (!navigator.requestMIDIAccess) {
    console.error("Web MIDI API is not supported in this browser.");
    return null;
  }

  try {
    const midiAccess = await navigator.requestMIDIAccess();
    console.log("MIDI access granted.");
    return midiAccess;
  } catch (error) {
    console.error("Failed to get MIDI access:", error);
    return null;
  }
}
```

If your application needs to send or receive System Exclusive (`sysex`) messages, pass `{ sysex: true }`.
Note that requesting `sysex` triggers a stricter permission prompt and should only be enabled when required.

```js
const midiAccess = await navigator.requestMIDIAccess({ sysex: true });
```

You can also inspect the current permission state without triggering a prompt by using the [Permissions API](/en-US/docs/Web/API/Permissions_API):

```js
const status = await navigator.permissions.query({ name: "midi" });
console.log(`MIDI permission state: ${status.state}`);
```

## Step 2: List connected devices

A {{domxref("MIDIAccess")}} object exposes two read-only maps:

- {{domxref("MIDIAccess.inputs")}}: a {{domxref("MIDIInputMap")}} of devices that send MIDI messages to your app.
- {{domxref("MIDIAccess.outputs")}}: a {{domxref("MIDIOutputMap")}} of devices that receive MIDI messages from your app.

Each entry is a {{domxref("MIDIPort")}} ({{domxref("MIDIInput")}} or {{domxref("MIDIOutput")}}) with metadata properties such as `id`, `name`, `manufacturer`, `state`, and `connection`.

```js
function listDevices(midiAccess) {
  console.log("Inputs:");
  for (const input of midiAccess.inputs.values()) {
    console.log(`- ${input.name} (${input.manufacturer}) [${input.state}]`);
  }

  console.log("Outputs:");
  for (const output of midiAccess.outputs.values()) {
    console.log(`- ${output.name} (${output.manufacturer}) [${output.state}]`);
  }
}
```

## Step 3: Handle devices being plugged in or unplugged

Users may connect or disconnect devices while your app is open.
Listen for the {{domxref("MIDIAccess.statechange_event", "statechange")}} event on `midiAccess` to stay in sync.
The handler receives a {{domxref("MIDIConnectionEvent")}} whose `port` property references the changed {{domxref("MIDIPort")}}.

```js
function watchDeviceChanges(midiAccess) {
  midiAccess.addEventListener("statechange", (event) => {
    const { port } = event;
    console.log(
      `${port.type} port "${port.name}" is now ${port.state} (connection: ${port.connection}).`,
    );

    if (port.type === "input" && port.state === "connected") {
      attachInputListener(port);
    }
  });
}
```

## Step 4: Listen for incoming MIDI messages

Attach a {{domxref("MIDIInput.midimessage_event", "midimessage")}} listener to each {{domxref("MIDIInput")}} you want to read from.
Each event is a {{domxref("MIDIMessageEvent")}} with a `data` property containing a {{jsxref("Uint8Array")}} of raw MIDI bytes and a `timeStamp` indicating when the message arrived.

For standard channel messages (such as Note On and Note Off):

- The first byte (`status`) encodes the message type in the upper 4 bits (`status & 0xf0`) and the MIDI channel in the lower 4 bits (`status & 0x0f`).
- For Note On (`0x90`) and Note Off (`0x80`), the second byte is the note number (`0`–`127`, where `60` is middle C) and the third byte is velocity (`0`–`127`). A Note On with velocity `0` is commonly treated as a Note Off.

```js
function handleMIDIMessage(event) {
  const [status, note, velocity] = event.data;
  const command = status & 0xf0;
  const channel = (status & 0x0f) + 1;

  if (command === 0x90 && velocity > 0) {
    console.log(
      `Note On: note=${note}, velocity=${velocity}, channel=${channel}`,
    );
  } else if (command === 0x80 || (command === 0x90 && velocity === 0)) {
    console.log(`Note Off: note=${note}, channel=${channel}`);
  }
}

function attachInputListener(input) {
  input.addEventListener("midimessage", handleMIDIMessage);
}
```

> [!NOTE]
> Adding a `midimessage` listener automatically opens the input port if it was closed.

## Step 5: Send MIDI messages to an output

Use {{domxref("MIDIOutput.send()")}} to send byte arrays to an output port.
Omit the optional second argument to send immediately, or pass a timestamp in milliseconds (relative to {{domxref("Performance.timeOrigin")}}) to schedule the message in the future.

```js
function playMiddleC(output, durationMs = 500) {
  const noteOn = [0x90, 60, 0x7f]; // Channel 1, middle C (60), max velocity
  const noteOff = [0x80, 60, 0x00]; // Channel 1, middle C (60), release

  output.send(noteOn);
  output.send(noteOff, performance.now() + durationMs);
}
```

## Putting it all together

The following example combines all the steps above: it requests access, lists available devices, listens for note events on every connected input, and plays middle C on the first available output if one exists.

```js
async function startMIDI() {
  if (!navigator.requestMIDIAccess) {
    console.error("Web MIDI API is not supported in this browser.");
    return;
  }

  let midiAccess;
  try {
    midiAccess = await navigator.requestMIDIAccess();
  } catch (error) {
    console.error("MIDI access denied:", error);
    return;
  }

  listDevices(midiAccess);
  watchDeviceChanges(midiAccess);

  for (const input of midiAccess.inputs.values()) {
    attachInputListener(input);
  }

  const firstOutput = midiAccess.outputs.values().next().value;
  if (firstOutput) {
    playMiddleC(firstOutput);
  }
}

startMIDI();
```

## See also

- [Web MIDI API](/en-US/docs/Web/API/Web_MIDI_API) overview and reference
- {{domxref("MIDIAccess")}}, {{domxref("MIDIInput")}}, {{domxref("MIDIOutput")}}, {{domxref("MIDIPort")}}
- [Permissions API](/en-US/docs/Web/API/Permissions_API)
