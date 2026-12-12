---
title: Get Alert Text
short-title: Get Alert Text
slug: Web/WebDriver/Reference/Classic/Commands/GetAlertText
page-type: webdriver-command
browser-compat: webdriver.classic.GetAlertText
sidebar: webdriver
---

The _Get Alert Text_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API returns the message of the user prompt that is open in the current browsing context.

Despite its name, the command reads any user prompt that a page opens with {{domxref("Window.alert()")}}, {{domxref("Window.confirm()")}} or {{domxref("Window.prompt()")}}. The message is the text that the page passed to that method. For a prompt, it isn't the text in the prompt's text field, such as its default value or the text you set with [Send Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SendAlertText).

The command leaves the prompt open. To close it, use [Accept Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/AcceptAlert) or [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert). If you send most other commands while a prompt is open, they apply the session's user prompt handler to it: by default, they dismiss an alert, a confirm or a prompt and return an `unexpected alert open` error. The [`unhandledPromptBehavior`](/en-US/docs/Web/WebDriver/Reference/Capabilities/unhandledPromptBehavior) capability changes how they handle prompts.

While the browser's only session is a WebDriver Classic session that doesn't use [WebDriver BiDi](/en-US/docs/Web/WebDriver/Reference/BiDi), it doesn't show prompts for the {{domxref("Window/beforeunload_event", "beforeunload")}} event.

## Syntax

| Method                                              | URI template                       |
| --------------------------------------------------- | ---------------------------------- |
| [`GET`](/en-US/docs/Web/HTTP/Reference/Methods/GET) | `/session/{session id}/alert/text` |

### URL parameters

- `session id`
  - : Identifier of the session.

### Return value

A string containing the prompt's message.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
- `no such alert`
  - : No user prompt is open in the current browsing context.
- `no such window`
  - : The [`window`](/en-US/docs/Web/API/Window) object has been discarded, indicating that the tab or window has been closed.

## Examples

### Reading the message of a confirmation dialog

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/items` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page has a **Delete** button whose click handler calls `confirm("Delete this item?")`.

Assume also that you clicked the button using the [Element Click](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClick) command, which returned while the confirmation dialog was open.

To get the dialog's message, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i http://localhost:4444/session/ID/alert/text
```

The server responds with the message:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":"Delete this item?"}
```

The dialog is still open, so you can accept it with [Accept Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/AcceptAlert) or dismiss it with [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert).

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Accept Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/AcceptAlert) command
- [Dismiss Alert](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/DismissAlert) command
- [Send Alert Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SendAlertText) command
- {{domxref("Window.alert()")}}
- {{domxref("Window.confirm()")}}
- {{domxref("Window.prompt()")}}
