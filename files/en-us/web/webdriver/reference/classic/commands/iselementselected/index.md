---
title: Is Element Selected
short-title: Is Element Selected
slug: Web/WebDriver/Reference/Classic/Commands/IsElementSelected
page-type: webdriver-command
browser-compat: webdriver.classic.IsElementSelected
sidebar: webdriver
---

The _Is Element Selected_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API returns whether an element is selected. This is equivalent to reading the {{domxref("HTMLInputElement.checked")}} property of a [checkbox](/en-US/docs/Web/HTML/Reference/Elements/input/checkbox) or [radio button](/en-US/docs/Web/HTML/Reference/Elements/input/radio), or the {{domxref("HTMLOptionElement.selected")}} property of an {{HTMLElement("option")}} element, in JavaScript.

The command reports the current state of the element, not its `checked` or `selected` attribute: after a click or a script changes a checkbox, the command returns its new state.

For any other element, including a {{HTMLElement("select")}} element and an element with the [`aria-selected`](/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-selected) attribute, the command returns `false`.

## Syntax

| Method                                              | URI template                                          |
| --------------------------------------------------- | ----------------------------------------------------- |
| [`GET`](/en-US/docs/Web/HTTP/Reference/Methods/GET) | `/session/{session id}/element/{element id}/selected` |

### URL parameters

- `session id`
  - : Identifier of the session.
- `element id`
  - : Identifier of the element: the value of the `element-6066-11e4-a52e-4f735466cecf` field of a web element reference, such as one returned by [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement).

### Return value

`true` if the element is a checked checkbox or radio button, or a selected `<option>` element, and `false` otherwise.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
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

### Checking whether a checkbox is checked

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/checkout` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page has a checked checkbox for subscribing to a newsletter.

Assume also that you found the checkbox using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#newsletter`, which returned its web element reference.

To check whether the checkbox is checked, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i http://localhost:4444/session/ID/element/3be28343-afd3-4dea-a2b6-a863fbbb80e1/selected
```

The server responds with `true`:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":true}
```

### Checking a radio button that isn't selected

Using the same server, session, and page as in the first example, assume the page also has two radio buttons for the shipping method, and the first one, for standard shipping, is checked. You found the second one, for express shipping, using Find Element with the CSS selector `#express`.

Send the same request with the radio button's reference:

```bash
curl -i http://localhost:4444/session/ID/element/f5a28998-91ba-47c6-a022-d409cad945a5/selected
```

The server responds with `false`, because the express shipping radio button isn't checked:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":false}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) command
- [Is Element Enabled](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/IsElementEnabled) command
- [Element Click](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClick) command
- {{domxref("HTMLInputElement.checked")}}
- {{domxref("HTMLOptionElement.selected")}}
