---
title: unhandledPromptBehavior
slug: Web/WebDriver/Reference/Capabilities/unhandledPromptBehavior
page-type: webdriver-capability
spec-urls: https://w3c.github.io/webdriver/#user-prompt-handler
sidebar: webdriver
---

The **`unhandledPromptBehavior` capability** specifies how the browser handles a user prompt that is open when it receives a command. User prompts are the dialogs that a page opens with {{domxref("Window.alert()")}}, {{domxref("Window.confirm()")}} or {{domxref("Window.prompt()")}}, and the prompt that the browser shows for the {{domxref("Window/beforeunload_event", "beforeunload")}} event.

While a prompt is open, the [Accept Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/AcceptAlert), [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert), [Get Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetAlertText) and [Send Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SendAlertText) commands act on it. Most other commands first apply the session's user prompt handler, which this capability specifies: the handler accepts the prompt, dismisses it, or leaves it open, and then either lets the command continue or returns an `unexpected alert open` error.

You specify the capability in the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) request. If you don't, the browser dismisses alerts, confirms and prompts, and returns an `unexpected alert open` error, as with the `"dismiss and notify"` handler. It accepts `beforeunload` prompts with no error.

While the browser's only session is a WebDriver Classic session that doesn't use [WebDriver BiDi](/en-US/docs/Web/WebDriver/Reference/BiDi), it doesn't show prompts for the `beforeunload` event, so the handler for them only matters in sessions that use BiDi.

BiDi's [`session.new`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new#unhandledpromptbehavior) command takes the same capability.

## Value

A string or an object.

- A string
  - : One of the [handlers](#handlers).
    The browser uses it for every type of prompt, except `beforeunload` prompts, which it accepts with no error.
- An object
  - : An object whose keys are [prompt types](#prompt_types) and whose values are [handlers](#handlers).
    A prompt type with no key of its own uses the handler of the `default` key.
    If the object has no `default` key, the browser accepts `beforeunload` prompts with no error, and handles any other type of prompt that has no key of its own as with `"dismiss and notify"`.
    A browser that doesn't support WebDriver BiDi can return an `invalid argument` error for an object.

If the value is `null`, the browser handles prompts as if the capability wasn't specified.

### Handlers

- `"accept"`
  - : Accepts the prompt, as if the user clicked its **OK** button, and lets the command continue.
- `"accept and notify"`
  - : Accepts the prompt and returns an `unexpected alert open` error instead of carrying out the command.
- `"dismiss"`
  - : Dismisses the prompt, as if the user clicked its **Cancel** button, and lets the command continue.
    An alert has no **Cancel** button, so dismissing it is the same as accepting it.
- `"dismiss and notify"`
  - : Dismisses the prompt and returns an `unexpected alert open` error instead of carrying out the command.
    This is the default.
- `"ignore"`
  - : Leaves the prompt open and returns an `unexpected alert open` error instead of carrying out the command.
    To close the prompt, use Accept Alert or Dismiss Alert.

When a prompt is accepted, `confirm()` returns `true`, and `prompt()` returns the text in the prompt's text field, such as its default value. When a prompt is dismissed, `confirm()` returns `false`, and `prompt()` returns `null`.

The `unexpected alert open` error can include a `data` object whose `text` field contains the prompt's message, so you can tell which prompt caused the error.

### Prompt types

- `alert`
  - : A prompt opened with {{domxref("Window.alert()")}}.
- `beforeUnload`
  - : A prompt that the browser shows for the `beforeunload` event.
- `confirm`
  - : A prompt opened with {{domxref("Window.confirm()")}}.
- `default`
  - : Any type of prompt that has no key of its own in the object, including `beforeUnload`.
- `file`
  - : A file picker.
    WebDriver Classic commands don't handle file pickers, so the browser uses this key only in sessions that use WebDriver BiDi.
- `prompt`
  - : A prompt opened with {{domxref("Window.prompt()")}}.

### Invalid values

New Session returns an [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument) error if:

- The value isn't a string, an object or `null`.
- A handler isn't one of the [handlers](#handlers). Handlers must match exactly, so `"Accept"` and `"accept "` are invalid.
- A key in the object isn't one of the [prompt types](#prompt_types). Keys are case-sensitive, so `beforeunload` is invalid.

### In the New Session response

The `capabilities` object in the New Session response has an `unhandledPromptBehavior` field with the handler in effect. If no other session is active, it's the string or the object you specified, or `"dismiss and notify"` if you didn't specify one.

The user prompt handler belongs to the browser rather than to one session, and each New Session request adds the handlers it specifies to it. While another session is active, such as a WebDriver BiDi session, the response can include handlers that the other session specified, and a New Session request that specifies a different handler for the same prompt type fails with a `session not created` error.

## Examples

### Handling a confirmation dialog with the default handler

With a WebDriver server running on `localhost:4444`, assume an active session was created without the `unhandledPromptBehavior` capability, and has navigated to `https://example.org/items` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page has a **Delete** button whose click handler calls `confirm("Delete this item?")` and then shows "Deleted" or "Kept", depending on the result.

Assume also that you clicked the button using the [Element Click](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClick) command, which returned while the confirmation dialog was open.

To get the page's title, send the following [Get Title](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetTitle) request, replacing `ID` with the `sessionId` from the New Session response:

```bash
curl -i http://localhost:4444/session/ID/title
```

The browser dismisses the dialog, and the server responds with an `unexpected alert open` error instead of the title (for brevity, the `stacktrace` field has been omitted):

```http
HTTP/1.1 500 Internal Server Error
content-type: application/json; charset=utf-8

{"value":{"error":"unexpected alert open","message":"Unexpected confirm dialog detected. Performed handler \"dismiss\"","data":{"text":"Delete this item?"}}}
```

The `confirm()` call returns `false` and the page shows "Kept". The dialog is closed, so [Get Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetAlertText) now returns a `no such alert` error.

### Accepting confirmation dialogs and dismissing other prompts

With a WebDriver server running on `localhost:4444`, to create a session that accepts confirmation dialogs and dismisses other prompts with no errors, send the following request:

```bash
curl -i -H "Content-Type: application/json" \
  -d '{"capabilities": {"alwaysMatch": {"unhandledPromptBehavior": {"confirm": "accept", "default": "dismiss"}}}}' \
  http://localhost:4444/session
```

The server responds with the new session, whose `unhandledPromptBehavior` capability is the object you specified (only some of the capabilities are shown):

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":{"sessionId":"27c8437e-5e42-43f9-a26f-2db0fd509ec1","capabilities":{"browserName":"firefox","browserVersion":"163.0a1","platformName":"mac","unhandledPromptBehavior":{"confirm":"accept","default":"dismiss"}}}}
```

Assume that you then navigated to the page from the first example and clicked its **Delete** button, which opened the confirmation dialog.

Send the same Get Title request as in the first example, replacing `ID` with the new `sessionId`:

```bash
curl -i http://localhost:4444/session/ID/title
```

The browser accepts the dialog, and the server responds with the title:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":"Shopping list"}
```

The `confirm()` call returns `true` and the page shows "Deleted".

Alerts and prompts have no key of their own in this session's object, so the browser dismisses them using the `default` handler, and the command continues with no error.

### Leaving a prompt open

Using the same server as in the first example, assume an active session was created with `unhandledPromptBehavior` set to `"ignore"`. As in the first example, the session has navigated to `https://example.org/items`, and you clicked the **Delete** button, which opened the confirmation dialog.

To get the page's title, send the same Get Title request as in the first example. The server responds with an `unexpected alert open` error, and the dialog stays open (for brevity, the `stacktrace` field has been omitted):

```http
HTTP/1.1 500 Internal Server Error
content-type: application/json; charset=utf-8

{"value":{"error":"unexpected alert open","message":"Unexpected confirm dialog detected. Performed handler \"ignore\"","data":{"text":"Delete this item?"}}}
```

[Get Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetAlertText) still returns `"Delete this item?"`. To close the dialog, send the following [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert) request:

```bash
curl -i -H "Content-Type: application/json" -d '{}' http://localhost:4444/session/ID/alert/dismiss
```

The server responds with a `null` value to indicate success:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The `confirm()` call returns `false` and the page shows "Kept".

## Specifications

{{Specifications}}

## See also

- [List of WebDriver capabilities](/en-US/docs/Web/WebDriver/Reference/Capabilities)
- [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) command
- [Accept Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/AcceptAlert) command
- [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert) command
- [Get Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetAlertText) command
- [Send Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SendAlertText) command
