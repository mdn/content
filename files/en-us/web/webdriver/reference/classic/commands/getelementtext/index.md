---
title: Get Element Text
short-title: Get Element Text
slug: Web/WebDriver/Reference/Classic/Commands/GetElementText
page-type: webdriver-command
browser-compat: webdriver.classic.GetElementText
sidebar: webdriver
---

The _Get Element Text_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API returns the rendered text of an element, which follows how the element's text is displayed on the page.

The rendered text differs from the element's {{domxref("Node.textContent", "textContent")}} in the following ways:

- Text that isn't displayed, such as the content of an element hidden with [`display: none`](/en-US/docs/Web/CSS/Reference/Properties/display) or [`visibility: hidden`](/en-US/docs/Web/CSS/Reference/Properties/visibility), is left out.
- Text is transformed as specified by the {{cssxref("text-transform")}} property, so text styled with `text-transform: uppercase` is returned in uppercase.
- Whitespace is collapsed and trimmed as on the page.
- A {{HTMLElement("br")}} element or a block-level element inside the element starts a new line, separated by a line feed character (`\n`).
- If the element has a [shadow root](/en-US/docs/Web/API/ShadowRoot), the text follows what the shadow root displays: the content assigned to each {{HTMLElement("slot")}} element, or the slot's default content when nothing is assigned.

The value of an {{HTMLElement("input")}} element isn't part of its text: for a text field, the command returns an empty string, even after text is typed into it. To read the value, use [Get Element Property](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementProperty) with the `value` property.

The `link text` and `partial link text` location strategies of [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) and the other Find commands match links by this rendered text.

## Syntax

| Method                                              | URI template                                      |
| --------------------------------------------------- | ------------------------------------------------- |
| [`GET`](/en-US/docs/Web/HTTP/Reference/Methods/GET) | `/session/{session id}/element/{element id}/text` |

### URL parameters

- `session id`
  - : Identifier of the session.
- `element id`
  - : Identifier of the element: the value of the `element-6066-11e4-a52e-4f735466cecf` field of a web element reference, such as one returned by [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement).

### Return value

A string containing the rendered text of the element.
If none of the element's text is displayed, the string is empty.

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

### Getting the text of a paragraph with hidden content

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/order-summary` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page has the following paragraph, which hides part of its text:

```html
<p id="total">
  Total: <strong>€42.00</strong
  ><span style="display: none"> (hidden discount)</span>
</p>
```

Assume also that you found the paragraph using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#total`, which returned its web element reference.

To get the text of the paragraph, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i http://localhost:4444/session/ID/element/3be28343-afd3-4dea-a2b6-a863fbbb80e1/text
```

The server responds with the displayed text only, without the hidden span:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":"Total: €42.00"}
```

### Getting text styled with text-transform

Using the same server, session, and page as in the first example, assume the page also has the following paragraph:

```html
<p id="shout" style="text-transform: uppercase">free shipping</p>
```

You found the paragraph using Find Element with the CSS selector `#shout`. Send the same request with its reference:

```bash
curl -i http://localhost:4444/session/ID/element/f5a28998-91ba-47c6-a022-d409cad945a5/text
```

The server responds with the text in uppercase, as it is displayed:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":"FREE SHIPPING"}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) command
- [Get Element Property](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementProperty) command
- {{domxref("HTMLElement.innerText")}}
