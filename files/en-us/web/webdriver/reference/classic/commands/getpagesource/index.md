---
title: Get Page Source
short-title: Get Page Source
slug: Web/WebDriver/Reference/Classic/Commands/GetPageSource
page-type: webdriver-command
browser-compat: webdriver.classic.GetPageSource
sidebar: webdriver
---

The _Get Page Source_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API returns the markup of the document in the current browsing context, serialized from its current DOM.

The browser serializes the document as it is when the command runs, so the source includes the changes that scripts have made. Since the browser serializes the parsed document rather than returning the markup it received, the source can also differ from that markup in other ways, such as its whitespace.

For an HTML document, the source is equivalent to the value of the {{domxref("Element.outerHTML", "outerHTML")}} property of the document's root element, {{domxref("Document.documentElement")}}. It starts with the root element, such as `<html>`, so it doesn't include the doctype, or comments outside the root element.

For an XML document, including an XHTML document, the source is serialized as XML: for example, a `<br>` element is serialized as `<br />`. If the root element or its content can't be serialized as well-formed XML, for example because a comment contains `--`, the source is the serialization of the whole document instead, including its doctype.

The command applies to the current browsing context: after [Switch To Frame](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SwitchToFrame), it returns the source of the frame's document.

## Syntax

| Method                                              | URI template                   |
| --------------------------------------------------- | ------------------------------ |
| [`GET`](/en-US/docs/Web/HTTP/Reference/Methods/GET) | `/session/{session id}/source` |

### URL parameters

- `session id`
  - : Identifier of the session.

### Return value

A string containing the serialized document.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
- `no such window`
  - : The [`window`](/en-US/docs/Web/API/Window) object has been discarded, indicating that the tab or window has been closed.
    This error is also returned if the current frame has been removed from its document.
- `unexpected alert open`
  - : A user prompt, such as [`window.alert`](/en-US/docs/Web/API/Window/alert), is open, and the session's user prompt handler reports it.
    By default, the browser dismisses the prompt and returns this error, except for a `beforeunload` prompt, which it accepts without an error.
    The `unhandledPromptBehavior` [capability](/en-US/docs/Web/WebDriver/Reference/Capabilities) changes how prompts are handled.

## Examples

### Getting the source of a page

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/welcome` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page has the following HTML, whose inline script adds a paragraph to the body:

<!-- prettier-ignore-start -->
```html
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Welcome</title></head>
<body>
<h1>Welcome</h1>
<script>document.body.insertAdjacentHTML("beforeend", '<p id="status">Signed in</p>');</script>
</body>
</html>
```
<!-- prettier-ignore-end -->

To get the source of the page, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i http://localhost:4444/session/ID/source
```

The server responds with the source as a string:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":"<html lang=\"en\"><head><meta charset=\"utf-8\"><title>Welcome</title></head>\n<body>\n<h1>Welcome</h1>\n<script>document.body.insertAdjacentHTML(\"beforeend\", '<p id=\"status\">Signed in</p>');</script><p id=\"status\">Signed in</p>\n\n\n</body></html>"}
```

The source starts with the `<html>` element, without the doctype, and includes the `<p id="status">` element that the page's script added.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Execute Script](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ExecuteScript) command
- [Switch To Frame](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SwitchToFrame) command
- {{domxref("Element.outerHTML")}}
