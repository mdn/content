---
title: "HTMLInputElement: cancel event"
short-title: cancel
slug: Web/API/HTMLInputElement/cancel_event
page-type: web-api-event
browser-compat: api.HTMLInputElement.cancel_event
---

{{APIRef("HTML DOM")}}

The **`cancel`** event fires on an {{HTMLElement("input")}} element of `type="file"` when the user cancels the file picker dialog via the <kbd>Esc</kbd> key or the cancel button without changing their selection.

Whether re-selecting the same files, or canceling the dialog when files are already selected, fires `cancel` or {{domxref("HTMLElement/change_event", "change")}} is up to the browser. A `change` event with an empty {{domxref("HTMLInputElement.files", "files")}} list can also mean that the user canceled the dialog.

This event is not cancelable but can bubble.

## Syntax

Use the event name in {{domxref("EventTarget/addEventListener", "addEventListener()")}}:

```js-nolint
addEventListener("cancel", (event) => { })
```

Alternatively, assign to the [event handler property](/en-US/docs/Web/API/Document_Object_Model/Events#using_onevent_properties) of the interface:

```js-nolint
oncancel = (event) => { }
```

## Event type

A generic {{domxref("Event")}}.

## Examples

### Canceling an input element

#### HTML

```html
<label for="file">Select a file. Or don't.</label>
<input type="file" id="file" name="file" />

<div id="result"></div>
```

```css hidden
div {
  margin-bottom: 10px;
}
```

#### JavaScript

```js
const elem = document.getElementById("file");

const result = document.getElementById("result");

elem.addEventListener("cancel", () => {
  result.textContent = "Canceled.";
});

elem.addEventListener("change", () => {
  if (elem.files.length > 0) {
    result.textContent = "File selected.";
  } else {
    result.textContent = "Canceled.";
  }
});
```

#### Result

{{ EmbedLiveSample('Canceling an input element', '100%', '100px') }}

Open the file selector, then close the selection dialog with the escape key or the cancel button. Both of these will cause the `cancel` event to be fired. Also, try selecting a local file on your machine, then reopen the file selection window and either reselect the same file or cancel the dialog. Depending on the browser, this fires either `cancel` or `change`.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- HTML {{HTMLElement("input")}} element
