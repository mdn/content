---
title: Element Send Keys
short-title: Element Send Keys
slug: Web/WebDriver/Reference/Classic/Commands/ElementSendKeys
page-type: webdriver-command
browser-compat: webdriver.classic.ElementSendKeys
sidebar: webdriver
---

The _Element Send Keys_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API types text into an element, such as a text field, as if a user typed it on a keyboard. For a file input (`<input type="file">`), it selects files instead.

Before typing, the browser scrolls the element into view. The element must be keyboard-interactable: an element that can receive focus, such as a form control or a link, the document's body, or the document element. An element covered by another element is keyboard-interactable, while an element hidden with [`display: none`](/en-US/docs/Web/CSS/Reference/Properties/display) or a disabled form control isn't. If the element isn't keyboard-interactable, the command waits for it to become keyboard-interactable, until the session's implicit wait timeout ends. If the element still isn't keyboard-interactable then, the command returns an `element not interactable` error. The timeout is the `implicit` value of the session's [timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Timeouts#implicit), which [Set Timeouts](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SetTimeouts) changes. It's `0` by default, so the command returns the error at once. If it's `null`, the command waits until the element becomes keyboard-interactable.

If the element doesn't have focus, the browser focuses it. In a field that supports text selection, such as a text field or a {{HTMLElement("textarea")}} element, or in an element with the [`contenteditable`](/en-US/docs/Web/HTML/Reference/Global_attributes/contenteditable) attribute, it then puts the text insertion caret at the end of the content, so the text is added after the existing value. If the element already has focus, the text is inserted where the caret is.

The browser types each character that a key on a US keyboard produces with its own key presses, so the focused element receives the same events as for a user's typing, such as {{domxref("Element/keydown_event", "keydown")}}, {{domxref("Element/input_event", "input")}} and {{domxref("Element/keyup_event", "keyup")}}. A character typed with the <kbd>Shift</kbd> key on a US keyboard, such as an uppercase letter or `!`, is typed with <kbd>Shift</kbd> pressed. A key that moves the focus, such as <kbd>Tab</kbd>, sends the rest of the text to the newly focused element. The text can also include characters that no key on a US keyboard types, such as an emoji. A field with the [`readonly`](/en-US/docs/Web/HTML/Reference/Attributes/readonly) attribute receives the key presses without an error, but its value doesn't change.

For a form control that isn't typed into with a keyboard, such as a color picker (`<input type="color">`), the browser sets the control's value to the text instead of typing it.

The command returns once the keys have been typed. Unlike [Element Click](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClick), it doesn't wait for a navigation that the keys start, such as a form submitted with the <kbd>Enter</kbd> key.

Some characters of the Unicode Private Use Area, between U+E000 and U+E05D, represent special keys, such as <kbd>Enter</kbd>, the arrow keys or the numeric keypad keys. In the JSON payload, you can write them as escape sequences, such as `"\uE007"` for <kbd>Enter</kbd>. Commonly used ones include:

| Code point | Key                                                     |
| ---------- | ------------------------------------------------------- |
| `\uE000`   | Null: releases the modifier keys                        |
| `\uE003`   | <kbd>Backspace</kbd>                                    |
| `\uE004`   | <kbd>Tab</kbd>                                          |
| `\uE006`   | <kbd>Return</kbd> (the main <kbd>Enter</kbd> key)       |
| `\uE007`   | <kbd>Enter</kbd> (the numeric keypad's)                 |
| `\uE008`   | <kbd>Shift</kbd>                                        |
| `\uE009`   | <kbd>Control</kbd>                                      |
| `\uE00A`   | <kbd>Alt</kbd>                                          |
| `\uE00C`   | <kbd>Escape</kbd>                                       |
| `\uE00D`   | <kbd>Space</kbd>                                        |
| `\uE012`   | <kbd>ArrowLeft</kbd>                                    |
| `\uE013`   | <kbd>ArrowUp</kbd>                                      |
| `\uE014`   | <kbd>ArrowRight</kbd>                                   |
| `\uE015`   | <kbd>ArrowDown</kbd>                                    |
| `\uE017`   | <kbd>Delete</kbd>                                       |
| `\uE03D`   | <kbd>Meta</kbd> (<kbd>Command</kbd> on macOS keyboards) |

A modifier key (<kbd>Shift</kbd>, <kbd>Control</kbd>, <kbd>Alt</kbd> or <kbd>Meta</kbd>) stays pressed for the characters that follow it, until the null key or the end of the text, where the browser releases it. For example, the text `"a\uE008bc\uE000d"` types `aBCd`.

For a file input, the text is the absolute path of a file on the computer that runs the browser, such as `"/home/user/photo.png"`. To select several files, separate their paths with line feed characters (`\n`): this works only if the input has the [`multiple`](/en-US/docs/Web/HTML/Reference/Attributes/multiple) attribute.

Without the `multiple` attribute, the file replaces the selected one. With it, the files are added to those already selected. The input then receives an {{domxref("Element/input_event", "input")}} event and a {{domxref("HTMLElement/change_event", "change")}} event. To remove the selected files, use [Element Clear](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClear).

By default, the browser doesn't scroll a file input into view, focus it or check that it's keyboard-interactable, so the command also works for a file input hidden with `display: none`, which pages often replace with a button of their own. If the session's `strictFileInteractability` [capability](/en-US/docs/Web/WebDriver/Reference/Capabilities) is `true`, file inputs are checked like other elements.

## Syntax

| Method                                                | URI template                                       |
| ----------------------------------------------------- | -------------------------------------------------- |
| [`POST`](/en-US/docs/Web/HTTP/Reference/Methods/POST) | `/session/{session id}/element/{element id}/value` |

### URL parameters

- `session id`
  - : Identifier of the session.
- `element id`
  - : Identifier of the element that receives the text: the value of the `element-6066-11e4-a52e-4f735466cecf` field of a web element reference, such as one returned by [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement).

### Payload

The input is an object with the following field:

- `text`
  - : A string containing the text to type, which can include special keys, such as `\uE007` for <kbd>Enter</kbd>.
    For a file input, it contains the paths of the files to select, separated by line feed characters (`\n`).

### Return value

`null` if successful.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
- `element not interactable`
  - : The element isn't keyboard-interactable, for example because it's hidden with `display: none` or is a disabled form control, and the implicit wait timeout has ended.
    This error is also returned for a form control that isn't typed into with a keyboard and can't be changed.
- [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument)
  - : Thrown in any of the following cases:
    - The `text` field is missing or isn't a string.
      This is checked before the element identified by `element id`, and before any user prompt is handled.
    - The element is a file input, and `text` is an empty string, contains more than one path for an input without the `multiple` attribute, or contains the path of a file that doesn't exist.
    - The element is a form control that isn't typed into with a keyboard, and the browser can't convert the text into a value for it.
- `no such element`
  - : The element identified by `element id` is not known in the current browsing context, for example because it was found in another frame.
    This error is also returned if the reference identifies a node that isn't an element, such as a shadow root.
- `no such window`
  - : The [`window`](/en-US/docs/Web/API/Window) object has been discarded, indicating that the tab or window has been closed.
    This error is also returned if the current frame has been removed from its document.
- [`stale element reference`](/en-US/docs/Web/WebDriver/Reference/Errors/StaleElementReference)
  - : The element identified by `element id` is no longer in its document, or its document is no longer the one displayed, for example after a reload.
- `unexpected alert open`
  - : A user prompt, such as [`window.alert`](/en-US/docs/Web/API/Window/alert), is open, and the session's user prompt handler reports it.
    By default, the browser dismisses the prompt and returns this error, except for a `beforeunload` prompt, which it accepts without an error.
    The `unhandledPromptBehavior` [capability](/en-US/docs/Web/WebDriver/Reference/Capabilities) changes how prompts are handled.
    The prompt is handled before the element identified by `element id` is checked.

## Examples

### Typing into a search field

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/checkout` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page has the following search form, with an empty search field:

```html
<form id="search-form" action="/search">
  <input type="search" id="search" name="q" />
</form>
```

Assume also that you found the search field using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#search`, which returned its web element reference.

To type text into the field, send the text in the request payload, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i -H "Content-Type: application/json" \
  -d '{"text": "running shoes"}' \
  http://localhost:4444/session/ID/element/3be28343-afd3-4dea-a2b6-a863fbbb80e1/value
```

The server responds with `null`:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The field now has focus, and [Get Element Property](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementProperty) with the `value` property returns `"running shoes"`.

### Submitting a form with the Enter key

Using the same server and session as in the first example, assume the session has navigated to `https://example.org/checkout` again, so the search field is empty. You found the field using Find Element with the CSS selector `#search`.

Send the following request to type text into the field and then press <kbd>Enter</kbd>, written as `\uE007`:

```bash
curl -i -H "Content-Type: application/json" \
  -d '{"text": "running shoes\uE007"}' \
  http://localhost:4444/session/ID/element/f5a28998-91ba-47c6-a022-d409cad945a5/value
```

The server responds with `null`:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

Pressing <kbd>Enter</kbd> submits the search form. Once the new page has loaded, [Get Current URL](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetCurrentURL) returns `https://example.org/search?q=running+shoes`.

### Selecting files in a file input

Using the same server and session as in the first example, assume the session has navigated to `https://example.org/checkout` again. The page also has the following file input, which accepts several files:

```html
<input type="file" id="attachments" name="attachments" multiple />
```

You found the input using Find Element with the CSS selector `#attachments`. Send the following request to select two files, with their paths separated by `\n`:

```bash
curl -i -H "Content-Type: application/json" \
  -d '{"text": "/home/user/receipt.pdf\n/home/user/invoice.pdf"}' \
  http://localhost:4444/session/ID/element/3aa8f199-1935-4b1c-a317-c1e05ed9ef45/value
```

The server responds with `null`:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The input's {{domxref("HTMLInputElement.files", "files")}} property now lists `receipt.pdf` and `invoice.pdf`. Sending another request with the path `/home/user/photo.png` adds that file to the selection, so the input then has three files.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) command
- [Element Clear](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClear) command
- [Element Click](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClick) command
- [Perform Actions](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/PerformActions) command
