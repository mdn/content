---
title: Execute Async Script
short-title: Execute Async Script
slug: Web/WebDriver/Reference/Classic/Commands/ExecuteAsyncScript
page-type: webdriver-command
browser-compat: webdriver.classic.ExecuteAsyncScript
sidebar: webdriver
---

The _Execute Async Script_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API runs JavaScript in the current browsing context, waits for the script to call a callback function, and returns the value passed to the callback.

The browser runs the script as the body of a function, in the current browsing context, as [Execute Script](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ExecuteScript) does. It calls the function with the values in the `args` array of the payload as its arguments, followed by one more argument: the callback. The script reads them from the [`arguments`](/en-US/docs/Web/JavaScript/Reference/Functions/arguments) object, where the callback is the last item (`arguments[arguments.length - 1]`).

To finish, the script calls the callback with the value to return as its argument, for example once a {{domxref("Window/setTimeout", "setTimeout()")}} callback has run or a {{domxref("Window/fetch", "fetch()")}} request has completed. The command returns the value of the first call, and later calls have no effect. If the script passes a {{jsxref("Promise")}} to the callback, the command waits for the promise to settle and returns the value it's fulfilled with, or a `javascript error` if the promise is rejected.

If the script throws an error before it returns, and hasn't called the callback before, the command returns a `javascript error`. An error thrown later, for example in a timer callback that the script set, doesn't end the command.

The command waits until the session's script timeout ends. If the command hasn't finished then, it returns a `script timeout` error. The timeout is the `script` value of the session's [timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Timeouts#script), which [Set Timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SetTimeouts) changes. It's 30,000 milliseconds (30 seconds) by default. If it's `null`, the command waits until it finishes.

If the script opens a user prompt, such as [`window.alert`](/en-US/docs/Web/API/Window/alert), the command returns `null` at once, and the prompt stays open. You can read its text with [Get Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetAlertText) and close it with [Accept Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/AcceptAlert) or [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert).

## Syntax

| Method                                                | URI template                          |
| ----------------------------------------------------- | ------------------------------------- |
| [`POST`](/en-US/docs/Web/HTTP/Reference/Methods/POST) | `/session/{session id}/execute/async` |

### URL parameters

- `session id`
  - : Identifier of the session.

### Payload

The input is an object with the following fields:

- `script`
  - : A string containing the body of the function to run, such as `"arguments[0](document.title)"`.
- `args`
  - : An array of the values to pass to the function as its arguments, before the callback.
    Specify an empty array to pass only the callback.
    The values can be any JSON values.
    The browser replaces web element, shadow root, window and frame references with what they identify, as described for the [payload](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ExecuteScript#payload) of Execute Script.

### Return value

The value that the script passes to the callback, or the value that a promise passed to the callback is fulfilled with, converted to JSON as described for the [return value](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ExecuteScript#return_value) of Execute Script.
For example, an element becomes a web element reference, and `undefined` becomes `null`.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
- `detached shadow root`
  - : A shadow root passed in `args`, or one passed to the callback, is detached: its host element is no longer in its document, or its document is no longer the one displayed, for example after a reload.
- [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument)
  - : The `script` field is missing or isn't a string, or the `args` field is missing or isn't an array.
    This error is also returned if the value of a reference in `args`, such as a web element reference, isn't a string.
- [`javascript error`](/en-US/docs/Web/WebDriver/Reference/Errors/JavaScriptError)
  - : The script throws an error before it returns and before it calls the callback, or the promise that it passes to the callback is rejected.
    This error is also returned if the result can't be converted to JSON, for example because it contains a reference to itself, or because a property getter throws.
- `no such element`
  - : An element reference in `args` is not known in the current browsing context, for example because the element was found in another frame.
    This error is also returned if the reference identifies a node that isn't an element, such as a shadow root.
- `no such frame`
  - : A frame reference in `args` doesn't identify a frame: no browsing context has that identifier, or the identifier is the handle of a tab or window.
- `no such shadow root`
  - : A shadow root reference in `args` is not known in the current browsing context.
    This error is also returned if the reference identifies a node that isn't a shadow root, such as an element.
- `no such window`
  - : The [`window`](/en-US/docs/Web/API/Window) object has been discarded, indicating that the tab or window has been closed.
    This error is also returned if the current frame has been removed from its document.
    It's also returned if a window reference in `args` isn't the handle of an open tab or window.
- [`script timeout`](/en-US/docs/Web/WebDriver/Reference/Errors/ScriptTimeout)
  - : The command hasn't finished when the session's script timeout ends: the script hasn't called the callback, or the promise passed to it hasn't settled.
- [`stale element reference`](/en-US/docs/Web/WebDriver/Reference/Errors/StaleElementReference)
  - : An element passed in `args`, or one passed to the callback, is no longer in its document, or its document is no longer the one displayed, for example after a reload.
    This error is also returned if the script passes the callback the `Window` object of a tab, window or frame that has been closed or removed.
- `unexpected alert open`
  - : A user prompt, such as [`window.alert`](/en-US/docs/Web/API/Window/alert), is open, and the session's user prompt handler reports it.
    By default, the browser dismisses the prompt and returns this error, except for a `beforeunload` prompt, which it accepts without an error.
    The `unhandledPromptBehavior` [capability](/en-US/docs/Web/WebDriver/Reference/Capabilities) changes how prompts are handled.

## Examples

### Waiting for a fetch request

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/cart` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. Requests to `/api/cart` return the JSON object `{"items":3,"total":"12.50"}`.

To get the object in the page, send a script that calls the callback once the `fetch()` request has completed, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i -H "Content-Type: application/json" \
  -d '{"script": "const done = arguments[arguments.length - 1]; fetch(\"/api/cart\").then((response) => response.json()).then(done)", "args": []}' \
  http://localhost:4444/session/ID/execute/async
```

The server waits for the callback, then responds with the value passed to it:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":{"items":3,"total":"12.50"}}
```

### Timing out

Using the same server, session, and page as in the first example, assume that requests to `/api/slow` return the same object after two seconds. Assume also that you set the script timeout to 1000 milliseconds using [Set Timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SetTimeouts) with the payload `{"script": 1000}`.

Send the following script, which calls the callback once the slower request has completed:

```bash
curl -i -H "Content-Type: application/json" \
  -d '{"script": "const done = arguments[arguments.length - 1]; fetch(\"/api/slow\").then((response) => response.json()).then(done)", "args": []}' \
  http://localhost:4444/session/ID/execute/async
```

The script hasn't called the callback after one second, so the server responds with a `script timeout` error (for brevity, the `stacktrace` field has been omitted):

```http
HTTP/1.1 500 Internal Server Error
content-type: application/json; charset=utf-8

{"value":{"error":"script timeout","message":"Timed out after 1000 ms"}}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Execute Script](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ExecuteScript) command
- [Set Timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SetTimeouts) command
- [Timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Timeouts)
