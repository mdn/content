---
title: Using the Web MIDI API
slug: Web/API/Web_MIDI_API/Using_the_Web_MIDI_API
page-type: guide
---

{{DefaultAPISidebar("Web MIDI API")}}

The [Web MIDI API](/en-US/docs/Web/API/Web_MIDI_API) lets web applications communicate with MIDI devices such as keyboards, controllers, synthesizers, and drum machines. This guide shows how to request access, discover ports, receive input, and send MIDI messages.

## Prerequisites

Before requesting MIDI access, check the following:

- Your page is served from a [secure context](/en-US/docs/Web/Security/Secure_Contexts), such as HTTPS or `localhost`.
- The browser supports {{domxref("Navigator.requestMIDIAccess()")}}.
- The user has connected a MIDI device and has granted permission to use it.

The browser may also restrict access through the [`midi`](/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy/midi) [Permissions Policy](/en-US/docs/Web/HTTP/Guides/Permissions_Policy).

## Requesting access

Call {{domxref("Navigator.requestMIDIAccess()")}} to request a {{domxref("MIDIAccess")}} object. The returned promise is rejected if the browser does not support the API, the page is not allowed to use MIDI, or the user denies permission.

```js
async function requestMidiAccess() {
  if (!navigator.requestMIDIAccess) {
    throw new Error("Web MIDI API is not supported");
  }

  return navigator.requestMIDIAccess();
}

try {
  const midiAccess = await requestMidiAccess();
  console.log("MIDI access granted", midiAccess);
} catch (error) {
  console.error("Could not access MIDI devices", error);
}
```

## Finding MIDI ports

The {{domxref("MIDIAccess.inputs")}} and {{domxref("MIDIAccess.outputs")}} properties are maps of {{domxref("MIDIInput")}} and {{domxref("MIDIOutput")}} objects. Each port has identifying information such as its `name`, `manufacturer`, and `state`.

```js
function listPorts(midiAccess) {
  for (const input of midiAccess.inputs.values()) {
    console.log("Input", {
      id: input.id,
      name: input.name,
      manufacturer: input.manufacturer,
      state: input.state,
    });
  }

  for (const output of midiAccess.outputs.values()) {
    console.log("Output", {
      id: output.id,
      name: output.name,
      manufacturer: output.manufacturer,
      state: output.state,
    });
  }
}

const midiAccess = await requestMidiAccess();
listPorts(midiAccess);
```

## Handling connected and disconnected devices

The {{domxref("MIDIAccess.statechange_event", "statechange")}} event is fired when a MIDI port is connected, disconnected, or changes state. Re-enumerate the ports in the handler so that the application can update its device list.

```js
midiAccess.addEventListener("statechange", (event) => {
  const port = event.port;
  console.log(`${port.type} port ${port.name ?? port.id} is ${port.state}`);
  listPorts(midiAccess);
});
```

## Receiving MIDI messages

Attach a `midimessage` event listener to a {{domxref("MIDIInput")}}. The event's `data` property contains the bytes of the MIDI message. The first byte contains the message type and MIDI channel; the remaining bytes contain message-specific data.

```js
function handleMIDIMessage(event) {
  const [status, data1, data2] = event.data;
  const messageType = status & 0xf0;
  const channel = (status & 0x0f) + 1;

  if (messageType === 0x90 && data2 > 0) {
    console.log(`Note ${data1} started on channel ${channel}`);
  } else if (messageType === 0x80 || (messageType === 0x90 && data2 === 0)) {
    console.log(`Note ${data1} stopped on channel ${channel}`);
  } else {
    console.log("MIDI message", [...event.data]);
  }
}

for (const input of midiAccess.inputs.values()) {
  input.addEventListener("midimessage", handleMIDIMessage);
}
```

If devices can be connected after the application starts, attach the listener when a new input port becomes available:

```js
function attachInput(input) {
  input.addEventListener("midimessage", handleMIDIMessage);
}

for (const input of midiAccess.inputs.values()) {
  attachInput(input);
}

midiAccess.addEventListener("statechange", (event) => {
  if (event.port.type === "input" && event.port.state === "connected") {
    attachInput(event.port);
  }
});
```

## Sending MIDI messages

Use {{domxref("MIDIOutput.send()")}} to queue one or more complete MIDI messages. For example, the following sends a note-on message immediately and a note-off message one second later.

```js
const output = midiAccess.outputs.values().next().value;

if (output) {
  const note = 60;
  const velocity = 0x7f;
  const channel = 0;

  output.send([0x90 | channel, note, velocity]);
  output.send([0x80 | channel, note, 0x00], performance.now() + 1000);
}
```

The message status byte identifies the operation and channel. MIDI channels are numbered from 1 to 16 for users, but are encoded from 0 to 15 in the status byte.

You can wrap note messages in helper functions to make an application easier to read:

```js
function noteOn(output, note, velocity = 0x7f, channel = 0) {
  output.send([0x90 | (channel & 0x0f), note & 0x7f, velocity & 0x7f]);
}

function noteOff(output, note, channel = 0) {
  output.send([0x80 | (channel & 0x0f), note & 0x7f, 0]);
}

noteOn(output, 60);
noteOff(output, 60);
```

## Requesting system exclusive access

System exclusive (SysEx) messages are manufacturer-specific messages that can contain arbitrary device data. Request this access only when it is required by the application:

```js
const midiAccessWithSysEx = await navigator.requestMIDIAccess({ sysex: true });
```

SysEx access is a stronger permission than ordinary MIDI access because it can expose more information about connected devices. The browser may show a separate permission prompt or reject the request.

## Closing ports

Calling {{domxref("MIDIPort.close()")}} releases an explicit connection to a port. Remove event listeners before closing an input so that the application no longer processes messages from it.

```js
async function closeMidiAccess(midiAccess) {
  for (const input of midiAccess.inputs.values()) {
    input.removeEventListener("midimessage", handleMIDIMessage);
    await input.close();
  }

  for (const output of midiAccess.outputs.values()) {
    await output.close();
  }
}
```

## See also

- {{domxref("Web_MIDI_API")}}
- {{domxref("MIDIAccess")}}
- {{domxref("MIDIInput")}}
- {{domxref("MIDIOutput")}}
- [Web MIDI API specification](https://www.w3.org/TR/webmidi/)
