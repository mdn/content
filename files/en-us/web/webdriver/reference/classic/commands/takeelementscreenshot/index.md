---
title: Take Element Screenshot
short-title: Take Element Screenshot
slug: Web/WebDriver/Reference/Classic/Commands/TakeElementScreenshot
page-type: webdriver-command
browser-compat: webdriver.classic.TakeElementScreenshot
sidebar: webdriver
---

The _Take Element Screenshot_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API captures the visible part of an element's bounding rectangle as a [PNG](/en-US/docs/Web/Media/Guides/Formats/Image_types#png_portable_network_graphics) image and returns it as a [Base64](/en-US/docs/Glossary/Base64)-encoded string.

Before taking the screenshot, the browser scrolls the element into view. The image then covers the element's bounding rectangle: the smallest rectangle that contains the element, including its padding and border, as described by {{domxref("Element.getBoundingClientRect()")}}. If part of the rectangle is still outside the {{glossary("viewport")}}, for example because the element is larger than the viewport, the image includes only the part inside the viewport.

If the element's bounding rectangle has a width or height of 0, for example because the element is hidden with [`display: none`](/en-US/docs/Web/CSS/Reference/Properties/display), the command returns an `unable to capture screen` error.

The browser takes the screenshot the next time it updates the rendering of the page.

Each pixel of the image is a device pixel, so the image's width and height are the element's visible width and height, in {{glossary("CSS pixel", "CSS pixels")}}, multiplied by {{domxref("Window.devicePixelRatio")}}.

To capture the whole viewport instead, use [Take Screenshot](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/TakeScreenshot).

## Syntax

| Method                                              | URI template                                            |
| --------------------------------------------------- | ------------------------------------------------------- |
| [`GET`](/en-US/docs/Web/HTTP/Reference/Methods/GET) | `/session/{session id}/element/{element id}/screenshot` |

### URL parameters

- `session id`
  - : Identifier of the session.
- `element id`
  - : Identifier of the element to capture: the value of the `element-6066-11e4-a52e-4f735466cecf` field of a web element reference, such as one returned by [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement).

### Return value

A string containing the PNG image, encoded in [Base64](/en-US/docs/Glossary/Base64).
The string has no [`data:` URL](/en-US/docs/Web/URI/Reference/Schemes/data) prefix.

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
- `unable to capture screen`
  - : The element's bounding rectangle has a width or height of 0.
    This error is also returned if the browser can't capture the viewport, for example because the viewport's width or height is 0.
- `unexpected alert open`
  - : A user prompt, such as [`window.alert`](/en-US/docs/Web/API/Window/alert), is open, and the session's user prompt handler reports it.
    By default, the browser dismisses the prompt and returns this error, except for a `beforeunload` prompt, which it accepts without an error.
    The `unhandledPromptBehavior` [capability](/en-US/docs/Web/WebDriver/Reference/Capabilities) changes how prompts are handled.
    The prompt is handled before the element identified by `element id` is checked.

## Examples

### Taking a screenshot of an element below the fold

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/dashboard` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The viewport is 1280 by 715 {{glossary("CSS pixel", "CSS pixels")}}, and `devicePixelRatio` is `1`. The page is taller than the viewport, and its stylesheet places a chart card below the fold with the following rules:

```css
body {
  margin: 0;
  position: relative;
}

#chart {
  position: absolute;
  left: 40px;
  top: 1200px;
  width: 300px;
  height: 180px;
  padding: 10px;
  border: 10px solid #e63946;
}
```

Assume also that you found the card using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#chart`, which returned its web element reference.

To take a screenshot of the card, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i http://localhost:4444/session/ID/element/3be28343-afd3-4dea-a2b6-a863fbbb80e1/screenshot
```

The server responds with the image as a Base64-encoded string (for brevity, the string has been shortened):

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":"iVBORw0KGgoAAAANSUhEUgAAAVQAAADcCAYAAAAv…"}
```

The browser scrolled the page down so that the card is in the viewport. The image is 340 by 220 pixels: the card's size, including its padding and border.

To save the image to a file, decode the string as shown in the [Take Screenshot](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/TakeScreenshot#saving_the_screenshot_to_a_file) examples.

### Taking a screenshot of an element taller than the viewport

Using the same server, session, and page as in the first example, assume the page also has an activity log that is 300 pixels wide and 1500 pixels tall, placed 400 pixels from the left edge of the page, so it fits within the viewport's width but not its height.

Assume also that you found the log using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#log`, which returned its web element reference.

Send the following request to take a screenshot of the log:

```bash
curl -i http://localhost:4444/session/ID/element/f5a28998-91ba-47c6-a022-d409cad945a5/screenshot
```

The server responds with an image of the part of the log that is in the viewport after scrolling (for brevity, the string has been shortened):

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":"iVBORw0KGgoAAAANSUhEUgAAASwAAALLCAYAAABD…"}
```

The image is 300 by 715 pixels: the log's width and the height of the viewport.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Take Screenshot](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/TakeScreenshot) command
- [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) command
- [Get Element Rect](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementRect) command
- [`browsingContext.captureScreenshot`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/captureScreenshot) command (WebDriver BiDi)
- {{domxref("Element.getBoundingClientRect()")}}
