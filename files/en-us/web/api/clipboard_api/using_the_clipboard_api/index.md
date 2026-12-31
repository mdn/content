---
title: Using the Clipboard API
slug: Web/API/Clipboard_API/Using_the_Clipboard_API
page-type: guide
---

{{DefaultAPISidebar("Clipboard API")}}

The [Clipboard API](/en-US/docs/Web/API/Clipboard_API) lets web applications read from and write to the system clipboard.
This guide shows how to use it in real applications, including how to handle the differences between browsers — particularly around permissions and user gestures — and how to fall back gracefully where the API isn't available.

## Before you start

The Clipboard API is only available in [secure contexts](/en-US/docs/Web/Security/Defenses/Secure_Contexts), so your page must be served over HTTPS (or from `localhost` during development).
The API is exposed through the {{domxref("Navigator.clipboard")}} property, which returns a {{domxref("Clipboard")}} object.

There are two levels of clipboard access:

- **Text only:** {{domxref("Clipboard.readText", "readText()")}} and {{domxref("Clipboard.writeText", "writeText()")}} copy and paste plain text. These cover most use cases, such as "copy link" or "copy code snippet" buttons.
- **Rich data:** {{domxref("Clipboard.read", "read()")}} and {{domxref("Clipboard.write", "write()")}} work with {{domxref("ClipboardItem")}} objects, which can hold several representations of the same content — for example, an HTML table plus a plain-text version of it — so the pasting application can pick the format it understands best.

Reading from the clipboard is more restricted than writing to it: browsers require the user to have recently interacted with the page ([transient user activation](/en-US/docs/Web/Security/Defenses/User_activation)), and may show a permission prompt.
See [Working with permissions](#working_with_permissions) for how this differs between browsers.

## Checking for support

Before using the API, check that it exists. In an insecure context, or in an older browser, `navigator.clipboard` is `undefined`:

```js
if (!navigator.clipboard) {
  console.log("The Clipboard API is not available in this context.");
}
```

For the rich-data methods, also check that the specific format you want to use is supported with {{domxref("ClipboardItem.supports_static", "ClipboardItem.supports()")}}:

```js
if (ClipboardItem.supports("image/png")) {
  // This browser can copy and paste PNG images.
}
```

## Copying text

The simplest way to copy text is {{domxref("Clipboard.writeText", "writeText()")}}. It must be called in response to a user gesture, such as a button click:

```js
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    console.log("Copied to clipboard.");
  } catch (error) {
    console.error(`Copy failed: ${error.message}`);
  }
}

document.querySelector("#copy-button").addEventListener("click", () => {
  copyText("Hello, clipboard!");
});
```

### Falling back in older browsers

If `navigator.clipboard` is unavailable, you can fall back to the legacy approach of selecting the contents of a temporary {{htmlelement("textarea")}} and calling the deprecated {{domxref("document.execCommand()", "document.execCommand(\"copy\")")}} method.
This fallback still works in browsers that don't support the Clipboard API, but it is deprecated and should only be used when the modern API is missing:

```js
function copyTextFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  // Move the element off-screen so it doesn't affect the layout.
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
  } catch (error) {
    console.error(`Copy failed: ${error.message}`);
  }
  document.body.removeChild(textarea);
}

async function copyText(text) {
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      console.error(`Copy failed: ${error.message}`);
      return;
    }
  }
  copyTextFallback(text);
}
```

> [!NOTE]
> There is no equivalent fallback for programmatically reading the clipboard. If `navigator.clipboard` is unavailable, the best you can do is let the user paste with their keyboard or context menu, and read the pasted content from a {{domxref("Element/paste_event", "paste")}} event — see [Reading pasted content from a paste event](#reading_pasted_content_from_a_paste_event).

## Pasting text

Use {{domxref("Clipboard.readText", "readText()")}} to read text from the clipboard. As with writing, call it from a user gesture:

```js
async function pasteText() {
  try {
    const text = await navigator.clipboard.readText();
    console.log(`Pasted: ${text}`);
    return text;
  } catch (error) {
    console.error(`Paste failed: ${error.message}`);
    return null;
  }
}

document.querySelector("#paste-button").addEventListener("click", pasteText);
```

In Chromium browsers, the first read triggers a permission prompt. In Firefox and Safari, reading triggers a prompt in the form of an ephemeral context menu with a "Paste" option instead — see [Working with permissions](#working_with_permissions).

### Reading pasted content from a paste event

If you only need the content the user pastes into a particular element, you can handle the {{domxref("Element/paste_event", "paste")}} event instead of calling `readText()`. The pasted data is available synchronously through the event's {{domxref("ClipboardEvent.clipboardData", "clipboardData")}} property, and this works in browsers that don't support the async Clipboard API:

```js
document.querySelector("#editor").addEventListener("paste", (event) => {
  const pastedText = event.clipboardData.getData("text/plain");
  console.log(`User pasted: ${pastedText}`);
});
```

This is the most compatible way to react to a paste, but it only works when the user pastes into your page — it can't read the clipboard on demand.

## Copying and pasting richer data

To copy anything other than plain text, use {{domxref("Clipboard.write", "write()")}} with a {{domxref("ClipboardItem")}}.
Each item holds one or more representations of the same content, keyed by [media type](/en-US/docs/Web/HTTP/Guides/MIME_types).
Always include a `text/plain` representation as a fallback, so applications that can't handle your richer format still get something useful.

The example below copies an image from a {{htmlelement("canvas")}} as a PNG, and reads it back:

### HTML

```html
<canvas id="source-canvas" width="200" height="100"></canvas>
<button id="copy-image" type="button">Copy image</button>
<button id="paste-image" type="button">Paste image</button>
<div id="paste-target"></div>
```

### JavaScript

```js
const canvas = document.querySelector("#source-canvas");
const context = canvas.getContext("2d");
// Draw something to copy.
context.fillStyle = "rebeccapurple";
context.fillRect(0, 0, 200, 100);
context.fillStyle = "white";
context.font = "30px sans-serif";
context.fillText("Hello!", 60, 60);

document.querySelector("#copy-image").addEventListener("click", async () => {
  try {
    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/png"),
    );
    const item = new ClipboardItem({ "image/png": blob });
    await navigator.clipboard.write([item]);
    console.log("Image copied.");
  } catch (error) {
    console.error(`Copy failed: ${error.message}`);
  }
});

document.querySelector("#paste-image").addEventListener("click", async () => {
  try {
    const [item] = await navigator.clipboard.read();
    if (item.types.includes("image/png")) {
      const blob = await item.getType("image/png");
      const img = document.createElement("img");
      img.src = URL.createObjectURL(blob);
      document.querySelector("#paste-target").replaceChildren(img);
    } else {
      console.log("No image on the clipboard.");
    }
  } catch (error) {
    console.error(`Paste failed: ${error.message}`);
  }
});
```

When reading, always check `item.types` before calling `getType()` — the clipboard may hold data in a format you don't expect, or the user may have copied something else entirely since your app last wrote to it.

Browsers are required to support `text/plain`, `text/html`, and `image/png` with `read()` and `write()`. Other formats, including [custom formats](/en-US/docs/Web/API/Clipboard_API#custom_clipboard_formats), are optional, so check them with `ClipboardItem.supports()` before relying on them.

## Working with permissions

Browsers have diverged from the specification on permissions, so the same code can behave differently depending on where it runs:

| Behavior        | Chromium                                                                                                                                                  | Firefox and Safari                                                                                                                                                                                          |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Writing         | Requires the `clipboard-write` permission or transient user activation. If the permission is granted, it persists.                                        | Requires transient user activation.                                                                                                                                                                         |
| Reading         | If the read isn't allowed by the specification and the document has focus, the browser requests the `clipboard-read` permission and the user is prompted. | If transient user activation is still met, the browser shows an ephemeral context menu with a single "Paste" option. The prompt is suppressed when reading clipboard content written by a same-origin page. |
| Permissions API | The `clipboard-read` and `clipboard-write` permissions can be queried with the [Permissions API](/en-US/docs/Web/API/Permissions_API).                    | The `clipboard-read` and `clipboard-write` permissions are not supported.                                                                                                                                   |

Practical consequences:

- **Always call clipboard methods from a user gesture.** Even in Chromium, where a granted `clipboard-write` permission can outlive the gesture, tying the call to a click keeps your code working in Firefox and Safari.
- **Don't assume you can query the permission.** Code that checks `navigator.permissions.query({ name: "clipboard-read" })` will fail in Firefox and Safari, so treat the permission state as unknown there and handle a rejected promise instead.
- **Expect a prompt on read.** The first `read()` or `readText()` call typically asks the user for permission, so only read when the user has asked to paste, and explain in your UI why the prompt appears.
- **Iframes need permission.** The HTTP {{httpheader("Permissions-Policy")}} directives {{httpheader("Permissions-Policy/clipboard-read", "clipboard-read")}} and {{httpheader("Permissions-Policy/clipboard-write", "clipboard-write")}} must be granted for an {{htmlelement("iframe")}} to access the clipboard.

## Handling errors

Clipboard operations are asynchronous and can fail for reasons outside your control: the user denies permission, the clipboard is empty or holds an unsupported format, or the call wasn't made from a user gesture. Always wrap calls in `try...catch` and tell the user what happened instead of failing silently.

The most common errors are:

- `NotAllowedError` — the operation wasn't allowed, usually because permission was denied or there was no user gesture.
- `NotFoundError` — the clipboard data couldn't be provided in the requested format, for example when calling `readText()` on clipboard contents with no text representation.

```js
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    if (error.name === "NotAllowedError") {
      console.error("Clipboard access denied. Try clicking the button again.");
    } else {
      console.error(`Copy failed: ${error.message}`);
    }
  }
}
```

## Complete example: copy and paste text

This example ties the pieces together: a copy button that writes text with `writeText()`, a paste button that reads it back with `readText()`, and error messages shown to the user when either operation fails.

### HTML

```html
<p id="source-text">The quick brown fox jumps over the lazy dog.</p>
<button id="copy-text" type="button">Copy</button>
<button id="paste-text" type="button">Paste</button>
<p id="target-text"></p>
```

```css hidden
#target-text {
  min-height: 1.2em;
  border: 1px solid black;
  padding: 0.5rem;
}
```

### JavaScript

```js
const sourceText = document.querySelector("#source-text");
const targetText = document.querySelector("#target-text");

document.querySelector("#copy-text").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(sourceText.textContent);
    targetText.textContent = "Copied.";
  } catch (error) {
    targetText.textContent = `Copy failed: ${error.message}`;
  }
});

document.querySelector("#paste-text").addEventListener("click", async () => {
  try {
    targetText.textContent = await navigator.clipboard.readText();
  } catch (error) {
    targetText.textContent = `Paste failed: ${error.message}`;
  }
});
```

### Result

Click "Copy", then click "Paste" to read the text back.

{{EmbedLiveSample("Complete example: copy and paste text", "100%", "150", "", "", "", "clipboard-read; clipboard-write")}}

> [!NOTE]
> If prompted, grant permission in order to copy and paste.

## See also

- [Clipboard API](/en-US/docs/Web/API/Clipboard_API)
- {{domxref("Clipboard")}}
- {{domxref("ClipboardItem")}}
- [Permissions API](/en-US/docs/Web/API/Permissions_API)
- [Transient user activation](/en-US/docs/Web/Security/Defenses/User_activation)
