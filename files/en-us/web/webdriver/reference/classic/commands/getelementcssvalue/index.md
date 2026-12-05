---
title: Get Element CSS Value
short-title: Get Element CSS Value
slug: Web/WebDriver/Reference/Classic/Commands/GetElementCSSValue
page-type: webdriver-command
browser-compat: webdriver.classic.GetElementCSSValue
sidebar: webdriver
---

The _Get Element CSS Value_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API returns the [computed value](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#computed_value) of a CSS property of an element.

The computed value results from the styles that apply to the element, whether they come from a stylesheet, from the element's `style` attribute, or by inheritance from its parent, or else from the property's initial value. Relative values are made absolute where possible: for example, a {{cssxref("font-size")}} specified as `1.5em` is returned in pixels.

If the current document is an XML document rather than an HTML document, including an XHTML document served as `application/xhtml+xml`, the command returns an empty string.

## Syntax

| Method                                              | URI template                                                     |
| --------------------------------------------------- | ---------------------------------------------------------------- |
| [`GET`](/en-US/docs/Web/HTTP/Reference/Methods/GET) | `/session/{session id}/element/{element id}/css/{property name}` |

### URL parameters

- `session id`
  - : Identifier of the session.
- `element id`
  - : Identifier of the element: the value of the `element-6066-11e4-a52e-4f735466cecf` field of a web element reference, such as one returned by [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement).
- `property name`
  - : The name of the CSS property, as written in CSS, such as `background-color`.

### Return value

A string containing the computed value of the property.
If the current document is an XML document, the string is empty.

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

### Getting the display value of an element

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/order-status` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page has a notice, and its stylesheet has a rule for the notice that includes the following declarations:

```css
#notice {
  display: flex;
  font-size: 1.5em;
}
```

Assume also that you found the notice using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#notice`, which returned its web element reference.

To get the value of the notice's {{cssxref("display")}} property, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i http://localhost:4444/session/ID/element/3be28343-afd3-4dea-a2b6-a863fbbb80e1/css/display
```

The server responds with the value from the stylesheet:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":"flex"}
```

### Getting a font size specified in a relative unit

Using the same server, session, and element as in the first example, assume also that the notice's parent, the `<body>` element, doesn't set a font size, so it has the browser's default font size, `16px`.

Send the following request to get the value of the notice's `font-size` property:

```bash
curl -i http://localhost:4444/session/ID/element/3be28343-afd3-4dea-a2b6-a863fbbb80e1/css/font-size
```

The server responds with 1.5 times the parent's font size, in pixels:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":"24px"}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) command
- [Get Element Rect](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementRect) command
- {{domxref("Window.getComputedStyle()")}}
- [Property value processing](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing)
