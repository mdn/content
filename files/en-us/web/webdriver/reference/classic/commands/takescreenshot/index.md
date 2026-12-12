---
title: Take Screenshot
short-title: Take Screenshot
slug: Web/WebDriver/Reference/Classic/Commands/TakeScreenshot
page-type: webdriver-command
browser-compat: webdriver.classic.TakeScreenshot
sidebar: webdriver
---

The _Take Screenshot_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API captures the {{glossary("viewport")}} of the current top-level browsing context as a [PNG](/en-US/docs/Web/Media/Guides/Formats/Image_types#png_portable_network_graphics) image and returns it as a [Base64](/en-US/docs/Glossary/Base64)-encoded string.

The image shows the part of the page that is visible in the viewport, not the whole document: content that has been scrolled out of view isn't included.

The command always captures the top-level browsing context, even when the current browsing context is a frame selected with [Switch To Frame](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SwitchToFrame).

The browser takes the screenshot the next time it updates the rendering of the page.

Each pixel of the image is a device pixel, so the image's width and height are the viewport's, in {{glossary("CSS pixel", "CSS pixels")}}, multiplied by {{domxref("Window.devicePixelRatio")}}. For example, a viewport of 1280 by 715 CSS pixels gives an image of 2560 by 1430 pixels when `devicePixelRatio` is `2`.

To capture a single element, use [Take Element Screenshot](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/TakeElementScreenshot) instead.

## Syntax

| Method                                              | URI template                       |
| --------------------------------------------------- | ---------------------------------- |
| [`GET`](/en-US/docs/Web/HTTP/Reference/Methods/GET) | `/session/{session id}/screenshot` |

### URL parameters

- `session id`
  - : Identifier of the session.

### Return value

A string containing the PNG image, encoded in [Base64](/en-US/docs/Glossary/Base64).
The string has no [`data:` URL](/en-US/docs/Web/URI/Reference/Schemes/data) prefix.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
- `no such window`
  - : The [`window`](/en-US/docs/Web/API/Window) object has been discarded, indicating that the tab or window has been closed.
- `unable to capture screen`
  - : The browser can't capture the viewport, for example because its width or height is 0.
- `unexpected alert open`
  - : A user prompt, such as [`window.alert`](/en-US/docs/Web/API/Window/alert), is open, and the session's user prompt handler reports it.
    By default, the browser dismisses the prompt and returns this error, except for a `beforeunload` prompt, which it accepts without an error.
    The `unhandledPromptBehavior` [capability](/en-US/docs/Web/WebDriver/Reference/Capabilities) changes how prompts are handled.

## Examples

### Taking a screenshot of the viewport

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/dashboard` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The viewport is 1280 by 715 {{glossary("CSS pixel", "CSS pixels")}}, and `devicePixelRatio` is `1`.

To take a screenshot of the viewport, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i http://localhost:4444/session/ID/screenshot
```

The server responds with the image as a Base64-encoded string (for brevity, the string has been shortened):

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":"iVBORw0KGgoAAAANSUhEUgAABQAAAALLCAYAAACm…"}
```

The string decodes to a PNG image of the viewport, 1280 by 715 pixels.

### Saving the screenshot to a file

Using the same server and session as in the first example, you can save the image to a file by extracting the `value` field from the response with [jq](https://jqlang.org/) and decoding it with `base64`:

```bash
curl -s http://localhost:4444/session/ID/screenshot | jq -r .value | base64 --decode > screenshot.png
```

The `screenshot.png` file then contains a PNG image of the viewport, as in the first example.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Take Element Screenshot](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/TakeElementScreenshot) command
- [`browsingContext.captureScreenshot`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/captureScreenshot) command (WebDriver BiDi)
- {{domxref("Window.devicePixelRatio")}}
