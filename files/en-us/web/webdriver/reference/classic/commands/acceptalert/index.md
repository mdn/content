---
title: Accept Alert
short-title: Accept Alert
slug: Web/WebDriver/Reference/Classic/Commands/AcceptAlert
page-type: webdriver-command
browser-compat: webdriver.classic.AcceptAlert
sidebar: webdriver
---

The _Accept Alert_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API accepts the user prompt that is open in the current browsing context. This is equivalent to the user clicking the prompt's **OK** button.

Despite its name, the command accepts any user prompt that a page opens with {{domxref("Window.alert()")}}, {{domxref("Window.confirm()")}} or {{domxref("Window.prompt()")}}. Once the prompt is accepted, `confirm()` returns `true`, and `prompt()` returns the text in the prompt's text field: its default value, or the text you set with [Send Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SendAlertText).

To close the prompt, use this command or [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert). If you send most other commands while a prompt is open, they apply the session's user prompt handler to it: by default, they dismiss an alert, a confirm or a prompt and return an `unexpected alert open` error. The [`unhandledPromptBehavior`](/en-US/docs/Web/WebDriver/Reference/Capabilities/unhandledPromptBehavior) capability changes how they handle prompts.

While the browser's only session is a WebDriver Classic session that doesn't use [WebDriver BiDi](/en-US/docs/Web/WebDriver/Reference/BiDi), it doesn't show prompts for the {{domxref("Window/beforeunload_event", "beforeunload")}} event.

## Syntax

| Method                                                | URI template                         |
| ----------------------------------------------------- | ------------------------------------ |
| [`POST`](/en-US/docs/Web/HTTP/Reference/Methods/POST) | `/session/{session id}/alert/accept` |

### URL parameters

- `session id`
  - : Identifier of the session.

### Return value

`null` if successful.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
- `no such alert`
  - : No user prompt is open in the current browsing context.
- `no such window`
  - : The [`window`](/en-US/docs/Web/API/Window) object has been discarded, indicating that the tab or window has been closed.

## Examples

### Accepting a confirmation dialog

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/items` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page has a **Delete** button whose click handler calls `confirm("Delete this item?")` and then shows "Deleted" or "Kept", depending on the result.

Assume also that you clicked the button using the [Element Click](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClick) command, which returned while the confirmation dialog was open.

To accept the dialog, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i -H "Content-Type: application/json" -d '{}' http://localhost:4444/session/ID/alert/accept
```

The server responds with a `null` value to indicate success:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The `confirm()` call returns `true` and the page shows "Deleted". The dialog is closed, so sending the same request again returns a `no such alert` error.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert) command
- [Get Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetAlertText) command
- [Send Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SendAlertText) command
- {{domxref("Window.alert()")}}
- {{domxref("Window.confirm()")}}
- {{domxref("Window.prompt()")}}
