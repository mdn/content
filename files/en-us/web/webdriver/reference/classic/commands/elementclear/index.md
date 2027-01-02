---
title: Element Clear
short-title: Element Clear
slug: Web/WebDriver/Reference/Classic/Commands/ElementClear
page-type: webdriver-command
browser-compat: webdriver.classic.ElementClear
sidebar: webdriver
---

The _Element Clear_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API clears the content of an editable element, such as a text field.

The command clears the following elements:

- {{HTMLElement("input")}} elements of the types `text`, `search`, `url`, `tel`, `email`, `password`, `date`, `month`, `week`, `time`, `datetime-local`, `number`, `range`, `color` and `file`, and {{HTMLElement("textarea")}} elements, unless they have the [`readonly`](/en-US/docs/Web/HTML/Reference/Attributes/readonly) attribute or are disabled
- Elements that can be edited, such as an element with the [`contenteditable`](/en-US/docs/Web/HTML/Reference/Global_attributes/contenteditable) attribute, or any element of a document whose {{domxref("Document.designMode")}} is `"on"`, such as its body

For any other element, the command returns an `invalid element state` error.

Clearing a form control sets its value to an empty string, or, for a type that doesn't allow an empty value, to that type's default: the range's default value for `range` (`"50"` with the default `min`, `max` and `step`) and `"#000000"` for `color`. For a file input, it removes the selected files. Clearing any other editable element, such as one with the `contenteditable` attribute, removes all of its content.

The browser focuses the element while it clears it, and removes the focus afterwards, so the element receives a {{domxref("Element/blur_event", "blur")}} event, and a {{domxref("Element/focus_event", "focus")}} event unless it already had focus. A form control also receives a {{domxref("HTMLElement/change_event", "change")}} event. If the element is already empty, and a form control's value is valid, the browser doesn't focus or change it, so no events fire.

Before clearing, the browser scrolls the element into view. If the element isn't interactable, for example because it's hidden with [`display: none`](/en-US/docs/Web/CSS/Reference/Properties/display), the command waits for it to become interactable, until the session's implicit wait timeout ends. If the element still isn't interactable then, the command returns an `element not interactable` error. The timeout is the `implicit` value of the session's [timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Timeouts#implicit), which [Set Timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SetTimeouts) changes. It's `0` by default, so the command returns the error at once. If it's `null`, the command waits until the element becomes interactable.

Unlike [Element Click](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClick), the command clears an element covered by another element without an error.

## Syntax

| Method                                                | URI template                                       |
| ----------------------------------------------------- | -------------------------------------------------- |
| [`POST`](/en-US/docs/Web/HTTP/Reference/Methods/POST) | `/session/{session id}/element/{element id}/clear` |

### URL parameters

- `session id`
  - : Identifier of the session.
- `element id`
  - : Identifier of the element to clear: the value of the `element-6066-11e4-a52e-4f735466cecf` field of a web element reference, such as one returned by [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement).

### Return value

`null` if successful.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
- `element not interactable`
  - : The element isn't interactable, for example because it's hidden with `display: none`, and the implicit wait timeout has ended.
- `invalid element state`
  - : The element can't be cleared: it isn't one of the form controls listed above or an editable element, or it has the `readonly` attribute or is disabled.
    So a read-only or disabled field that is also hidden returns this error, not `element not interactable`.
- `no such element`
  - : The element identified by `element id` is not known in the current browsing context, for example because it was found in another frame.
    This error is also returned if the reference identifies a node that isn't an element, such as a shadow root.
- `no such window`
  - : The [`window`](/en-US/docs/Web/API/Window) object has been discarded, indicating that the tab or window has been closed.
    This error is also returned if the current frame has been removed from its document.
- [`stale element reference`](/en-US/docs/Web/WebDriver/Reference/Errors/StaleElementReference)
  - : The element identified by `element id` is no longer in its document, or its document is no longer the one displayed, for example after a reload.
- `unexpected alert open`
  - : A user prompt, such as [`window.alert`](/en-US/docs/Web/API/Window/alert), is open, and the session's user prompt handler reports it.
    By default, the browser dismisses the prompt and returns this error, except for a `beforeunload` prompt, which it accepts without an error.
    The `unhandledPromptBehavior` [capability](/en-US/docs/Web/WebDriver/Reference/Capabilities) changes how prompts are handled.
    The prompt is handled before the element identified by `element id` is checked.

## Examples

### Clearing a text field

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/checkout` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page has the following email field, filled in with a value:

```html
<input type="email" id="email" name="email" value="jane@example.com" />
```

Assume also that you found the field using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#email`, which returned its web element reference.

To clear the field, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i -H "Content-Type: application/json" -d '{}' \
  http://localhost:4444/session/ID/element/3be28343-afd3-4dea-a2b6-a863fbbb80e1/clear
```

The server responds with `null`:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The field is now empty: [Get Element Property](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementProperty) with the `value` property returns `""`, and the field has received `focus`, `change` and `blur` events.

### Clearing a read-only field

Using the same server, session, and page as in the first example, assume the page also has the following field, which has the `readonly` attribute:

```html
<input id="order-id" name="order" value="A-1042" readonly />
```

You found the field using Find Element with the CSS selector `#order-id`. Send the same request with its reference:

```bash
curl -i -H "Content-Type: application/json" -d '{}' \
  http://localhost:4444/session/ID/element/f5a28998-91ba-47c6-a022-d409cad945a5/clear
```

The server responds with an `invalid element state` error, and the field keeps its value (for brevity, the `stacktrace` field has been omitted):

```http
HTTP/1.1 400 Bad Request
content-type: application/json; charset=utf-8

{"value":{"error":"invalid element state","message":"Element is read-only: <input id=\"order-id\" name=\"order\">"}}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) command
- [Element Send Keys](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementSendKeys) command
- [Get Element Property](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementProperty) command
