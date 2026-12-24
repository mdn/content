---
title: Get Element Rect
short-title: Get Element Rect
slug: Web/WebDriver/Reference/Classic/Commands/GetElementRect
page-type: webdriver-command
browser-compat: webdriver.classic.GetElementRect
sidebar: webdriver
---

The _Get Element Rect_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API returns the position and size of an element's bounding rectangle: the smallest rectangle that contains the element, including its padding and border, as described by {{domxref("Element.getBoundingClientRect()")}}.

Unlike the rectangle that `getBoundingClientRect()` returns, the position is relative to the top-left corner of the current document, not of the viewport. Scrolling the page doesn't change the position of an element that scrolls with the page.

## Syntax

| Method                                              | URI template                                      |
| --------------------------------------------------- | ------------------------------------------------- |
| [`GET`](/en-US/docs/Web/HTTP/Reference/Methods/GET) | `/session/{session id}/element/{element id}/rect` |

### URL parameters

- `session id`
  - : Identifier of the session.
- `element id`
  - : Identifier of the element: the value of the `element-6066-11e4-a52e-4f735466cecf` field of a web element reference, such as one returned by [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement).

### Return value

An object that describes the position and size of the element's bounding rectangle.
It contains the following fields, whose values can have a fractional part:

- `x`
  - : The horizontal position of the left edge of the element's bounding rectangle, in {{glossary("CSS pixel", "CSS pixels")}}, relative to the left edge of the document.
- `y`
  - : The vertical position of the top edge of the element's bounding rectangle, in {{glossary("CSS pixel", "CSS pixels")}}, relative to the top edge of the document.
- `width`
  - : The width of the element's bounding rectangle, in {{glossary("CSS pixel", "CSS pixels")}}.
- `height`
  - : The height of the element's bounding rectangle, in {{glossary("CSS pixel", "CSS pixels")}}.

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

### Getting the position and size of an element

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/dashboard` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page's stylesheet positions a card with the following rules:

```css
body {
  margin: 0;
  position: relative;
}

#card {
  position: absolute;
  left: 40px;
  top: 160px;
  width: 300px;
  height: 180px;
  border: 10px solid;
}
```

The card's containing block is the `<body>` element, which has no margin, so the card's position in the document is the one specified in the rule.

Assume also that you found the card using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#card`, which returned its web element reference.

To get the card's position and size, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i http://localhost:4444/session/ID/element/3be28343-afd3-4dea-a2b6-a863fbbb80e1/rect
```

The server responds with the card's rectangle. Its width and height include the 10-pixel border on each side:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":{"x":40.0,"y":160.0,"width":320.0,"height":200.0}}
```

### Getting the position after the page is scrolled

Using the same server, session, and element as in the first example, assume the page is taller than the viewport, and a script has then scrolled it down by 120 pixels with {{domxref("Window.scrollTo()")}}, so the card's top edge is 40 pixels below the top of the viewport. Send the same request again:

```bash
curl -i http://localhost:4444/session/ID/element/3be28343-afd3-4dea-a2b6-a863fbbb80e1/rect
```

The server responds with the same rectangle, since the position is relative to the document:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":{"x":40.0,"y":160.0,"width":320.0,"height":200.0}}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) command
- [Get Window Rect](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetWindowRect) command
- [Get Element CSS Value](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementCSSValue) command
- {{domxref("Element.getBoundingClientRect()")}}
