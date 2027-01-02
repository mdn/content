---
title: Release Actions
short-title: Release Actions
slug: Web/WebDriver/Reference/Classic/Commands/ReleaseActions
page-type: webdriver-command
browser-compat: webdriver.classic.ReleaseActions
sidebar: webdriver
---

The _Release Actions_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API releases the keys and pointer buttons that [Perform Actions](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/PerformActions) commands left pressed, and resets the state of their input sources.

Between Perform Actions commands, the browser keeps the state of their input sources for each tab or window: the keys and buttons that are pressed, and the position of each pointer. Release Actions applies to the state of the tab or window that contains the current browsing context.

The browser releases the keys and buttons that are still pressed in the reverse order of their presses. It dispatches the same events as when a user releases them, such as {{domxref("Element/keyup_event", "keyup")}}, {{domxref("Element/pointerup_event", "pointerup")}} and {{domxref("Element/mouseup_event", "mouseup")}}, and the events that follow from them, as for a user's input: releasing a mouse button over the element where it was pressed also fires a {{domxref("Element/click_event", "click")}} event. If no key or button is pressed, the browser dispatches no events.

Once the keys and buttons are released, the browser resets the state: the next Perform Actions command starts with no key or button pressed and with each pointer at the top-left corner of the viewport, and an ID can be used again for an input source of another type, or for a pointer with another `pointerType`.

Use this command after Perform Actions commands that leave keys or buttons pressed, for example at the end of a test, or after a Perform Actions command that returned an error partway through its actions.

## Syntax

| Method                                                    | URI template                    |
| --------------------------------------------------------- | ------------------------------- |
| [`DELETE`](/en-US/docs/Web/HTTP/Reference/Methods/DELETE) | `/session/{session id}/actions` |

### URL parameters

- `session id`
  - : Identifier of the session.

### Return value

`null` if successful.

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

### Releasing a key held across commands

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/files` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page lists six files, one per row. Clicking a row selects it, and clicking another row while <kbd>Shift</kbd> is pressed selects every row between the two:

```html
<ul id="files">
  <li id="file1">report-1.pdf</li>
  <li id="file2">report-2.pdf</li>
  <li id="file3">report-3.pdf</li>
  <li id="file4">report-4.pdf</li>
  <li id="file5">report-5.pdf</li>
  <li id="file6">report-6.pdf</li>
</ul>
<p id="status">0 files selected</p>
```

Assume also that you clicked the first row using [Perform Actions](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/PerformActions) with a mouse input source whose ID is `"mouse"`. To press <kbd>Shift</kbd> (`\uE008`) without releasing it, you then sent the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i -H "Content-Type: application/json" -d '{
  "actions": [
    {
      "type": "key",
      "id": "keyboard",
      "actions": [{"type": "keyDown", "value": "\uE008"}]
    }
  ]
}' http://localhost:4444/session/ID/actions
```

With <kbd>Shift</kbd> still pressed, you clicked the fourth row using Perform Actions with the same mouse input source, so the page selected the first four rows: [Get Element Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementText) returns `"4 files selected"` for the `#status` paragraph.

To release <kbd>Shift</kbd>, send the following request:

```bash
curl -i -X DELETE http://localhost:4444/session/ID/actions
```

The server responds with `null`:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The page received a `keyup` event for <kbd>Shift</kbd>. If you now click the sixth row using Perform Actions, the click has `shiftKey` set to `false`, so the page selects only that row: Get Element Text returns `"1 file selected"` for the `#status` paragraph.

### Finishing a drag

Using the same server and session as in the first example, assume the session has navigated to `https://example.org/slider`. The page has a volume slider, 200 CSS pixels wide, whose top-left corner is at (50, 100) in the viewport. Its value is `0`, so its thumb is at its left end:

```html
<input type="range" id="volume" min="0" max="100" value="0" />
```

```css
#volume {
  position: absolute;
  left: 50px;
  top: 100px;
  width: 200px;
  margin: 0;
}
```

Assume also that you sent a [Perform Actions](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/PerformActions) command whose mouse input source moved onto the thumb at (56, 110) and pressed its main button. It then moved to (150, 110), the middle of the slider, without releasing the button. You found the slider using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#volume`: [Get Element Property](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementProperty) with the property name `value` returns `"50"` for it.

To release the button and end the drag, send the following request:

```bash
curl -i -X DELETE http://localhost:4444/session/ID/actions
```

The server responds with `null`:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The slider received `pointerup` and `mouseup` events, then a `change` event, as when a user ends a drag. Get Element Property still returns `"50"` for it.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Perform Actions](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/PerformActions) command
- [`input.releaseActions`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/input/releaseActions) command in WebDriver BiDi
