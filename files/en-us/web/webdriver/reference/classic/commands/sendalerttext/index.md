---
title: Send Alert Text
short-title: Send Alert Text
slug: Web/WebDriver/Reference/Classic/Commands/SendAlertText
page-type: webdriver-command
browser-compat: webdriver.classic.SendAlertText
sidebar: webdriver
---

The _Send Alert Text_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API sets the text in the text field of the user prompt that is open in the current browsing context. This is equivalent to the user replacing the text in the text field of a prompt opened with {{domxref("Window.prompt()")}}.

The specified text replaces the text in the field, such as the default value that the page passed to `prompt()`. The command leaves the prompt open. Once you accept it with [Accept Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/AcceptAlert), `prompt()` returns the specified text. If you dismiss it with [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert) instead, `prompt()` returns `null`.

Only prompts opened with `prompt()` have a text field. For a user prompt opened with {{domxref("Window.alert()")}} or {{domxref("Window.confirm()")}}, the command returns an `element not interactable` error and leaves the prompt open.

To close the prompt, use [Accept Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/AcceptAlert) or [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert). If you send most other commands while a prompt is open, they apply the session's user prompt handler to it: by default, they dismiss an alert, a confirm or a prompt and return an `unexpected alert open` error. The [`unhandledPromptBehavior`](/en-US/docs/Web/WebDriver/Reference/Capabilities/unhandledPromptBehavior) capability changes how they handle prompts.

While the browser's only session is a WebDriver Classic session that doesn't use [WebDriver BiDi](/en-US/docs/Web/WebDriver/Reference/BiDi), it doesn't show prompts for the {{domxref("Window/beforeunload_event", "beforeunload")}} event.

## Syntax

| Method                                                | URI template                       |
| ----------------------------------------------------- | ---------------------------------- |
| [`POST`](/en-US/docs/Web/HTTP/Reference/Methods/POST) | `/session/{session id}/alert/text` |

### URL parameters

- `session id`
  - : Identifier of the session.

### Payload

The input is an object with the following field:

- `text`
  - : A string containing the text to put in the prompt's text field.
    Specify an empty string to clear the field.

### Return value

`null` if successful.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
- `element not interactable`
  - : The open user prompt has no text field, because the page opened it with `alert()` or `confirm()`.
- [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument)
  - : A required parameter is missing or has an invalid type.
- `no such alert`
  - : No user prompt is open in the current browsing context.
- `no such window`
  - : The [`window`](/en-US/docs/Web/API/Window) object has been discarded, indicating that the tab or window has been closed.
- `unsupported operation`
  - : The open user prompt wasn't opened with `alert()`, `confirm()` or `prompt()`.

## Examples

### Entering text in a prompt

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/rename` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page shows the name of a list, "Groceries", and has a **Rename** button whose click handler calls `prompt("New name for the list:", "Groceries")` and, if the prompt is accepted, shows the result as the new name.

Assume also that you clicked the button using the [Element Click](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClick) command, which returned while the prompt was open.

To enter a new name, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i -H "Content-Type: application/json" \
  -d '{"text": "Weekend groceries"}' \
  http://localhost:4444/session/ID/alert/text
```

The server responds with a `null` value to indicate success:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The prompt is still open. To accept it, send the following request:

```bash
curl -i -H "Content-Type: application/json" -d '{}' http://localhost:4444/session/ID/alert/accept
```

The server responds with a `null` value, the `prompt()` call returns `"Weekend groceries"`, and the page shows it as the list's new name.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Accept Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/AcceptAlert) command
- [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert) command
- [Get Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetAlertText) command
- {{domxref("Window.prompt()")}}
