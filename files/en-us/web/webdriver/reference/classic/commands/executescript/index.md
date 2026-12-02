---
title: Execute Script
short-title: Execute Script
slug: Web/WebDriver/Reference/Classic/Commands/ExecuteScript
page-type: webdriver-command
browser-compat: webdriver.classic.ExecuteScript
sidebar: webdriver
---

The _Execute Script_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API runs JavaScript in the current browsing context and returns the result.

The browser runs the script as the body of a function, in the current browsing context: the top-level document, or the frame selected with [Switch To Frame](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SwitchToFrame). It calls the function with the values in the `args` array of the payload as its arguments, which the script reads from the [`arguments`](/en-US/docs/Web/JavaScript/Reference/Functions/arguments) object.

The script returns its result with a `return` statement. A script without a `return` statement returns `null`.

The script can read and change the page's DOM, and its changes stay after the command returns.

If the script returns a {{jsxref("Promise")}}, the command waits for the promise to settle. It returns the value that the promise is fulfilled with, or a `javascript error` if the promise is rejected. If the script throws an error, the command also returns a `javascript error`.

The command waits for the script, and for the promise it returns, until the session's script timeout ends. If the script hasn't finished then, the command returns a `script timeout` error. The timeout is the `script` value of the session's [timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Timeouts#script), which [Set Timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SetTimeouts) changes. It's 30,000 milliseconds (30 seconds) by default. If it's `null`, the command waits until the script finishes.

If the script opens a user prompt, such as [`window.alert`](/en-US/docs/Web/API/Window/alert), the command returns `null` at once, and the prompt stays open. You can read its text with [Get Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetAlertText) and close it with [Accept Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/AcceptAlert) or [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert).

To run a script that finishes when it calls a callback, use [Execute Async Script](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ExecuteAsyncScript).

## Syntax

| Method                                                | URI template                         |
| ----------------------------------------------------- | ------------------------------------ |
| [`POST`](/en-US/docs/Web/HTTP/Reference/Methods/POST) | `/session/{session id}/execute/sync` |

### URL parameters

- `session id`
  - : Identifier of the session.

### Payload

The input is an object with the following fields:

- `script`
  - : A string containing the body of the function to run, such as `"return document.title"`.
- `args`
  - : An array of the values to pass to the function as its arguments.
    Specify an empty array to pass no arguments.
    The values can be any JSON values.
    The browser replaces each of the following objects in the array, including those inside nested arrays and objects, with what it identifies:
    - A web element reference, an object with an `element-6066-11e4-a52e-4f735466cecf` field, such as one returned by [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement): the element
    - A shadow root reference, an object with a `shadow-6066-11e4-a52e-4f735466cecf` field: the shadow root
    - A window reference, an object with a `window-fcc6-11e5-b4f8-330a88ab9d7f` field whose value is the handle of a tab or window: that context's {{domxref("Window")}} object
    - A frame reference, an object with a `frame-075b-4da1-b6ba-e579c2d3230a` field whose value identifies a frame, such as a frame reference that this command returns: the frame's `Window` object

### Return value

The value that the script returns, or that its promise is fulfilled with, converted to JSON as follows:

- `undefined` and `null` become `null`.
- Booleans, numbers, and strings are returned as they are.
- An element becomes a web element reference: an object with a single field, `element-6066-11e4-a52e-4f735466cecf`, whose value is a string identifying the element.
  Element commands take this string in their URL as the `element id` parameter, as described for the references that [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement#return_value) returns.
- A shadow root becomes a shadow root reference: an object with a single field, `shadow-6066-11e4-a52e-4f735466cecf`, whose value is a string identifying the shadow root.
- The {{domxref("Window")}} object of a tab or window becomes a window reference: an object with a single field, `window-fcc6-11e5-b4f8-330a88ab9d7f`, whose value is the window handle that [Get Window Handle](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetWindowHandle) returns for that context.
- The `Window` object of a frame becomes a frame reference: an object with a single field, `frame-075b-4da1-b6ba-e579c2d3230a`, whose value is a string identifying the frame.
- An object with its own `toJSON()` method becomes the value that the method returns.
- An array, or a collection such as a {{domxref("NodeList")}} or an {{domxref("HTMLCollection")}}, becomes an array, with each item converted in the same way.
- Any other object becomes an object with the object's enumerable properties, each converted in the same way.
  For example, a function or a {{jsxref("Map")}} becomes an empty object.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
- `detached shadow root`
  - : A shadow root passed in `args`, or one the script returns, is detached: its host element is no longer in its document, or its document is no longer the one displayed, for example after a reload.
- [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument)
  - : The `script` field is missing or isn't a string, or the `args` field is missing or isn't an array.
    This error is also returned if the value of a reference in `args`, such as a web element reference, isn't a string.
- [`javascript error`](/en-US/docs/Web/WebDriver/Reference/Errors/JavaScriptError)
  - : The script throws an error, or the promise it returns is rejected.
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
  - : The script, or the promise it returns, hasn't finished when the session's script timeout ends.
- [`stale element reference`](/en-US/docs/Web/WebDriver/Reference/Errors/StaleElementReference)
  - : An element passed in `args`, or one the script returns, is no longer in its document, or its document is no longer the one displayed, for example after a reload.
    This error is also returned if the script returns the `Window` object of a tab, window or frame that has been closed or removed.
- `unexpected alert open`
  - : A user prompt, such as [`window.alert`](/en-US/docs/Web/API/Window/alert), is open, and the session's user prompt handler reports it.
    By default, the browser dismisses the prompt and returns this error, except for a `beforeunload` prompt, which it accepts without an error.
    The `unhandledPromptBehavior` [capability](/en-US/docs/Web/WebDriver/Reference/Capabilities) changes how prompts are handled.

## Examples

### Returning a value

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/cart` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page has the title "Shopping cart" and the following list:

```html
<ul id="cart">
  <li>Apples</li>
  <li>Bread</li>
  <li>Milk</li>
</ul>
```

To get the document's title, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i -H "Content-Type: application/json" \
  -d '{"script": "return document.title", "args": []}' \
  http://localhost:4444/session/ID/execute/sync
```

The server responds with the value that the script returns:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":"Shopping cart"}
```

### Returning elements

Using the same server, session, and page as in the first example, send the following request to get the items of the list:

```bash
curl -i -H "Content-Type: application/json" \
  -d '{"script": "return document.querySelectorAll(\"#cart li\")", "args": []}' \
  http://localhost:4444/session/ID/execute/sync
```

The script returns a `NodeList`, which the server converts to an array of web element references, one for each item:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":[{"element-6066-11e4-a52e-4f735466cecf":"f5a28998-91ba-47c6-a022-d409cad945a5"},{"element-6066-11e4-a52e-4f735466cecf":"3aa8f199-1935-4b1c-a317-c1e05ed9ef45"},{"element-6066-11e4-a52e-4f735466cecf":"01a572df-d0f5-465d-9fed-06b702bcbb25"}]}
```

You can pass these references to element commands, such as [Get Element Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementText).

### Passing an element as an argument

Using the same server, session, and page as in the first example, assume that you found the list using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#cart`, which returned its web element reference.

To get the text of the list's items, pass the reference in `args`:

```bash
curl -i -H "Content-Type: application/json" \
  -d '{"script": "return Array.from(arguments[0].querySelectorAll(\"li\"), (li) => li.textContent)", "args": [{"element-6066-11e4-a52e-4f735466cecf": "3be28343-afd3-4dea-a2b6-a863fbbb80e1"}]}' \
  http://localhost:4444/session/ID/execute/sync
```

In the script, `arguments[0]` is the list element. The server responds with the array of strings that the script returns:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":["Apples","Bread","Milk"]}
```

### Waiting for a promise

Using the same server, session, and page as in the first example, assume that requests to `/api/cart` return the JSON object `{"items":3,"total":"12.50"}`.

To get the object in the page, send a script that returns the promise of a {{domxref("Window/fetch", "fetch()")}} call:

```bash
curl -i -H "Content-Type: application/json" \
  -d '{"script": "return fetch(\"/api/cart\").then((response) => response.json())", "args": []}' \
  http://localhost:4444/session/ID/execute/sync
```

The server waits for the promise to be fulfilled, then responds with its value:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":{"items":3,"total":"12.50"}}
```

### Handling an error thrown by the script

Using the same server, session, and page as in the first example, send a script that throws an error:

```bash
curl -i -H "Content-Type: application/json" \
  -d '{"script": "throw new Error(\"Cart is empty\")", "args": []}' \
  http://localhost:4444/session/ID/execute/sync
```

The server responds with a `javascript error` (for brevity, the `stacktrace` field has been omitted):

```http
HTTP/1.1 500 Internal Server Error
content-type: application/json; charset=utf-8

{"value":{"error":"javascript error","message":"Error: Cart is empty"}}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Execute Async Script](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ExecuteAsyncScript) command
- [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) command
- [Set Timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SetTimeouts) command
- [Timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Timeouts)
