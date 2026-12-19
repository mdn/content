---
title: Perform Actions
short-title: Perform Actions
slug: Web/WebDriver/Reference/Classic/Commands/PerformActions
page-type: webdriver-command
browser-compat: webdriver.classic.PerformActions
sidebar: webdriver
---

The _Perform Actions_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API performs a sequence of low-level input actions, such as key presses, pointer moves, button presses and wheel scrolls, in the current browsing context.

The actions simulate input from virtual devices, called input sources: a keyboard (a key input source), a pointing device such as a mouse, a pen or a finger on a touchscreen (a pointer input source), a mouse wheel (a wheel input source), or a device that only waits (a null input source). The payload gives each input source an ID that you choose and a list of actions to perform. The browser dispatches the same events as for a user's input, such as {{domxref("Element/keydown_event", "keydown")}}, {{domxref("Element/pointerdown_event", "pointerdown")}}, {{domxref("Element/click_event", "click")}} and {{domxref("Element/wheel_event", "wheel")}}, with {{domxref("Event.isTrusted", "isTrusted")}} set to `true`, and their default actions happen as for a user's input, such as typing a character into a focused field or scrolling the page. Key actions go to the element that has focus, as for a user's typing.

The browser performs the actions in steps called ticks. In the first tick, it performs the first action of every input source, then the second action of every input source in the second tick, and so on. Actions at the same position in their lists happen in the same tick, one after another in the order of the input sources in the payload, which lets you combine input sources, for example by holding <kbd>Shift</kbd> on the keyboard while clicking with the mouse. An input source with a `"pause"` action, or with no action left, does nothing in that tick. A tick ends once the browser has processed the events of its actions and the longest `duration` among them has passed. The command returns once every tick has been performed.

While a modifier key (<kbd>Shift</kbd>, <kbd>Control</kbd>, <kbd>Alt</kbd> or <kbd>Meta</kbd>) is pressed by a key input source, the pointer and wheel events have the corresponding property set to `true`, such as {{domxref("MouseEvent.shiftKey", "shiftKey")}}.

Pointer and wheel positions are given in {{glossary("CSS pixel", "CSS pixels")}}, relative to the top-left corner of the viewport or to the center of an element, and pointer positions also to the pointer's current position. The center of an element is the center of the part of the element's first box with a non-zero width and height, as returned by {{domxref("Element.getClientRects()")}}, that is inside the viewport. The browser doesn't scroll to reach a position: a position outside the viewport, including the center of an element that is outside it, returns a `move target out of bounds` error.

The browser keeps the state of the input sources between Perform Actions commands, for each tab or window. Keys and buttons that the actions press and don't release stay pressed, and each pointer stays where it last moved, so a later command can continue from that state: a <kbd>Shift</kbd> key pressed in one command is still pressed for a click in the next. A pointer input source used for the first time starts at the top-left corner of the viewport. To release the keys and buttons that are still pressed and reset the state, use [Release Actions](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ReleaseActions).

The browser checks the whole payload before it performs any action: if any part of it is invalid, the command returns an `invalid argument` error and performs no action. An error that happens while the actions are performed, such as `move target out of bounds`, is returned after the earlier ticks have been performed, and the keys and buttons that they pressed stay pressed until you release them.

The command doesn't wait for a navigation that an action starts. If the page navigates while the actions are performed, the remaining actions are performed in the new page.

## Syntax

| Method                                                | URI template                    |
| ----------------------------------------------------- | ------------------------------- |
| [`POST`](/en-US/docs/Web/HTTP/Reference/Methods/POST) | `/session/{session id}/actions` |

### URL parameters

- `session id`
  - : Identifier of the session.

### Payload

The input is an object with the following field:

- `actions`
  - : An array of objects, each describing an input source and the actions it performs.
    Each object contains the following fields:
    - `type`
      - : A string that specifies the type of input source:
        - `"key"`: A keyboard.
        - `"none"`: A device that only waits, for adding pauses.
        - `"pointer"`: A pointing device: a mouse, a pen or a finger on a touchscreen.
        - `"wheel"`: A mouse wheel.
    - `id`
      - : A string that identifies the input source, such as `"keyboard"` or `"mouse"`.
        A later command that specifies the same ID uses the same input source and its state.
        Until Release Actions resets the state, an ID can't be used for an input source of another type, or for a pointer with another `pointerType`.
    - `parameters` {{optional_inline}}
      - : An object that specifies the type of pointing device, for a `"pointer"` input source.
        It contains the following field:
        - `pointerType` {{optional_inline}}
          - : A string: `"mouse"`, `"pen"` or `"touch"`.
            Defaults to `"mouse"`.
    - `actions`
      - : An array of objects, each describing an action that the input source performs, one per tick, in order.
        Each object has a `type` field, which specifies the action, and the fields that the action takes, described below.

The actions that each type of input source can perform are the following:

| Input source `type` | Action `type` values                                       |
| ------------------- | ---------------------------------------------------------- |
| `"key"`             | `"keyDown"`, `"keyUp"`, `"pause"`                          |
| `"none"`            | `"pause"`                                                  |
| `"pointer"`         | `"pointerDown"`, `"pointerMove"`, `"pointerUp"`, `"pause"` |
| `"wheel"`           | `"scroll"`, `"pause"`                                      |

Each action object contains the `type` field and the fields of its type:

- `"pause"`
  - : Does nothing in this tick.
    It takes the following field:
    - `duration` {{optional_inline}}
      - : A non-negative integer that specifies the minimum length of the tick, in milliseconds.
        Without it, the tick lasts as long as the other actions in it need.
- `"keyDown"`
  - : Presses a key.
    It takes the following field:
    - `value`
      - : A string that contains the key: a single character, such as `"a"`, or a code point that represents a special key, such as `"\uE008"` for <kbd>Shift</kbd> (see the table below).
- `"keyUp"`
  - : Releases a key.
    Releasing a key that isn't pressed does nothing.
    It takes the following field:
    - `value`
      - : A string that contains the key, as for `"keyDown"`.
- `"pointerDown"`
  - : Presses a button of the pointer, at the pointer's current position.
    For a pen or a touch pointer, this puts it in contact with the surface.
    It takes the following field, and the optional fields described in [Pointer properties](#pointer_properties):
    - `button`
      - : A non-negative integer that identifies the button, as in {{domxref("MouseEvent.button")}}: `0` for the main button (usually the left button of a mouse), `1` for the auxiliary button (usually the middle button), `2` for the secondary button (usually the right button).
- `"pointerMove"`
  - : Moves the pointer to a position.
    It takes the following fields, and the optional fields described in [Pointer properties](#pointer_properties):
    - `x`
      - : A number that specifies the horizontal position, in CSS pixels, relative to the `origin`.
    - `y`
      - : A number that specifies the vertical position, in CSS pixels, relative to the `origin`.
    - `origin` {{optional_inline}}
      - : What `x` and `y` are relative to:
        - `"viewport"`: The top-left corner of the viewport. This is the default.
        - `"pointer"`: The pointer's current position.
        - A web element reference: An object with an `element-6066-11e4-a52e-4f735466cecf` field, such as one returned by [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement). The position is relative to the center of the element, as described above.
    - `duration` {{optional_inline}}
      - : A non-negative integer that specifies how long the move takes, in milliseconds.
        The browser can move the pointer in small steps over this time, at a rate that depends on the browser.
        Without it, the move takes as long as the longest `duration` of the other actions in the same tick, or no time if there's none.
- `"pointerUp"`
  - : Releases a button of the pointer, at the pointer's current position.
    Releasing a button that isn't pressed does nothing.
    It takes the following field:
    - `button`
      - : A non-negative integer that identifies the button, as for `"pointerDown"`.
- `"scroll"`
  - : Scrolls with the mouse wheel at a position.
    It takes the following fields:
    - `x`
      - : An integer that specifies the horizontal position of the scroll, in CSS pixels, relative to the `origin`.
    - `y`
      - : An integer that specifies the vertical position of the scroll, in CSS pixels, relative to the `origin`.
    - `deltaX`
      - : An integer that specifies the horizontal scroll amount, in CSS pixels.
        A positive value scrolls to the right.
    - `deltaY`
      - : An integer that specifies the vertical scroll amount, in CSS pixels.
        A positive value scrolls down.
    - `origin` {{optional_inline}}
      - : What `x` and `y` are relative to: `"viewport"` (the default) or a web element reference, as for `"pointerMove"`.
    - `duration` {{optional_inline}}
      - : A non-negative integer that specifies how long the scroll takes, in milliseconds.
        The browser can divide the scroll into smaller ones over this time.
        Without it, the scroll takes as long as the longest `duration` of the other actions in the same tick, or no time if there's none.

#### Special keys

Some characters of the Unicode Private Use Area, between U+E000 and U+E05D, represent special keys. In the JSON payload, you can write them as escape sequences, such as `"\uE008"` for <kbd>Shift</kbd>. Commonly used ones include the following, with the {{domxref("KeyboardEvent.key", "key")}} and {{domxref("KeyboardEvent.code", "code")}} values of their keyboard events:

| Code point | Key                                     | `key` value    | `code` value     |
| ---------- | --------------------------------------- | -------------- | ---------------- |
| `\uE003`   | <kbd>Backspace</kbd>                    | `"Backspace"`  | `"Backspace"`    |
| `\uE004`   | <kbd>Tab</kbd>                          | `"Tab"`        | `"Tab"`          |
| `\uE007`   | <kbd>Enter</kbd> (the numeric keypad's) | `"Enter"`      | `"NumpadEnter"`  |
| `\uE008`   | <kbd>Shift</kbd> (left)                 | `"Shift"`      | `"ShiftLeft"`    |
| `\uE009`   | <kbd>Control</kbd> (left)               | `"Control"`    | `"ControlLeft"`  |
| `\uE00A`   | <kbd>Alt</kbd> (left)                   | `"Alt"`        | `"AltLeft"`      |
| `\uE00C`   | <kbd>Escape</kbd>                       | `"Escape"`     | `"Escape"`       |
| `\uE00D`   | <kbd>Space</kbd>                        | `" "`          | `"Space"`        |
| `\uE012`   | <kbd>ArrowLeft</kbd>                    | `"ArrowLeft"`  | `"ArrowLeft"`    |
| `\uE013`   | <kbd>ArrowUp</kbd>                      | `"ArrowUp"`    | `"ArrowUp"`      |
| `\uE014`   | <kbd>ArrowRight</kbd>                   | `"ArrowRight"` | `"ArrowRight"`   |
| `\uE015`   | <kbd>ArrowDown</kbd>                    | `"ArrowDown"`  | `"ArrowDown"`    |
| `\uE017`   | <kbd>Delete</kbd>                       | `"Delete"`     | `"Delete"`       |
| `\uE03D`   | <kbd>Meta</kbd> (left)                  | `"Meta"`       | `"MetaLeft"`     |
| `\uE050`   | <kbd>Shift</kbd> (right)                | `"Shift"`      | `"ShiftRight"`   |
| `\uE051`   | <kbd>Control</kbd> (right)              | `"Control"`    | `"ControlRight"` |
| `\uE052`   | <kbd>Alt</kbd> (right)                  | `"Alt"`        | `"AltRight"`     |
| `\uE053`   | <kbd>Meta</kbd> (right)                 | `"Meta"`       | `"MetaRight"`    |

The <kbd>Meta</kbd> key is the <kbd>Command</kbd> key on macOS keyboards.

#### Pointer properties

The `"pointerDown"` and `"pointerMove"` actions can also take the following fields, which describe the contact of the pointer, such as a pen or a finger, with the surface. A `"pointerUp"` action accepts them too, and checks their ranges, but they don't change its events:

- `width` {{optional_inline}}
  - : A non-negative number that specifies the width of the contact area, in CSS pixels.
    See {{domxref("PointerEvent.width")}}.
- `height` {{optional_inline}}
  - : A non-negative number that specifies the height of the contact area, in CSS pixels.
    See {{domxref("PointerEvent.height")}}.
- `pressure` {{optional_inline}}
  - : A number between `0` and `1` that specifies the normalized pressure of the pointer.
    See {{domxref("PointerEvent.pressure")}}.
- `tangentialPressure` {{optional_inline}}
  - : A number between `-1` and `1` that specifies the normalized tangential pressure of the pointer, such as the position of a pen's barrel control.
    See {{domxref("PointerEvent.tangentialPressure")}}.
- `tiltX` {{optional_inline}}
  - : An integer between `-90` and `90` that specifies the angle, in degrees, between the Y-Z plane and the plane that contains the pointer's axis and the Y axis.
    See {{domxref("PointerEvent.tiltX")}}.
- `tiltY` {{optional_inline}}
  - : An integer between `-90` and `90` that specifies the angle, in degrees, between the X-Z plane and the plane that contains the pointer's axis and the X axis.
    See {{domxref("PointerEvent.tiltY")}}.
- `twist` {{optional_inline}}
  - : An integer between `0` and `359` that specifies the clockwise rotation of the pointer around its own axis, in degrees.
    See {{domxref("PointerEvent.twist")}}.
- `altitudeAngle` {{optional_inline}}
  - : A number between `0` and π/2 that specifies the altitude angle of the pointer, in radians.
    See {{domxref("PointerEvent.altitudeAngle")}}.
- `azimuthAngle` {{optional_inline}}
  - : A number between `0` and 2π that specifies the azimuth angle of the pointer, in radians.
    See {{domxref("PointerEvent.azimuthAngle")}}.

### Return value

`null` if successful.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
- [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument)
  - : Thrown in any of the following cases:
    - A required field is missing, or a field has an invalid type.
    - The `type` of an input source isn't `"key"`, `"none"`, `"pointer"` or `"wheel"`.
    - The `pointerType` isn't `"mouse"`, `"pen"` or `"touch"`.
    - The `type` of an action isn't one that its input source performs.
    - The `value` of a key action isn't a single character.
    - A field has a value outside its range, such as a negative `duration` or a `pressure` greater than `1`.
    - An `origin` isn't `"viewport"`, `"pointer"` or a web element reference.
    - The `origin` of a `"scroll"` action is `"pointer"`.
    - An `id` was used in this tab or window for an input source of another type, and the state hasn't been reset since.
    - An `id` was used in this tab or window for a pointer with another `pointerType`, and the state hasn't been reset since.
- `move target out of bounds`
  - : A `"pointerMove"` or `"scroll"` action targets a position outside the viewport, for example because its `origin` is an element outside the viewport.
- `no such element`
  - : An element used as an `origin` is not known in the current browsing context, for example because it was found in another frame.
    This error is also returned if the reference identifies a node that isn't an element, such as a shadow root.
- `no such window`
  - : The [`window`](/en-US/docs/Web/API/Window) object has been discarded, indicating that the tab or window has been closed.
    This error is also returned if the current frame has been removed from its document.
- [`stale element reference`](/en-US/docs/Web/WebDriver/Reference/Errors/StaleElementReference)
  - : An element used as an `origin` is no longer in its document, or its document is no longer the one displayed, for example after a reload.
- `unexpected alert open`
  - : A user prompt, such as [`window.alert`](/en-US/docs/Web/API/Window/alert), is open, and the session's user prompt handler reports it.
    By default, the browser dismisses the prompt and returns this error, except for a `beforeunload` prompt, which it accepts without an error.
    The `unhandledPromptBehavior` [capability](/en-US/docs/Web/WebDriver/Reference/Capabilities) changes how prompts are handled.

## Examples

### Pressing a keyboard shortcut

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/comment` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page has a comment box that posts the comment when the user presses <kbd>Control</kbd>+<kbd>Enter</kbd>:

```html
<label for="comment">Comment</label>
<textarea id="comment"></textarea>
<p id="status">No comments yet</p>
```

```js
const box = document.getElementById("comment");
box.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.ctrlKey) {
    e.preventDefault();
    document.getElementById("status").textContent =
      `Comment posted: ${box.value}`;
    box.value = "";
  }
});
```

Assume also that you clicked the comment box using [Element Click](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClick), which focused it, and typed `Looks good to me` into it using [Element Send Keys](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementSendKeys).

To press <kbd>Control</kbd>+<kbd>Enter</kbd>, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response. A single key input source presses <kbd>Control</kbd> (`\uE009`), presses and releases <kbd>Enter</kbd> (`\uE007`), then releases <kbd>Control</kbd>, one action per tick:

```bash
curl -i -H "Content-Type: application/json" -d '{
  "actions": [
    {
      "type": "key",
      "id": "keyboard",
      "actions": [
        {"type": "keyDown", "value": "\uE009"},
        {"type": "keyDown", "value": "\uE007"},
        {"type": "keyUp", "value": "\uE007"},
        {"type": "keyUp", "value": "\uE009"}
      ]
    }
  ]
}' http://localhost:4444/session/ID/actions
```

The server responds with `null` once the actions have been performed:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The comment box received a `keydown` event for <kbd>Enter</kbd> with `ctrlKey` set to `true`, so the comment has been posted: [Get Element Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementText) now returns `"Comment posted: Looks good to me"` for the `#status` paragraph.

### Holding Shift while clicking

Using the same server and session as in the first example, assume the session has navigated to `https://example.org/files`. The page lists six files, one per row. Clicking a row selects it, and clicking another row while <kbd>Shift</kbd> is pressed selects every row between the two, as in many file managers. A script updates the `#status` paragraph with the number of selected rows:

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

You found the second and the fifth rows using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selectors `#file2` and `#file5`, which returned their web element references.

To click the second row, send the following request. A mouse moves to the center of the row, then presses and releases its main button:

```bash
curl -i -H "Content-Type: application/json" -d '{
  "actions": [
    {
      "type": "pointer",
      "id": "mouse",
      "parameters": {"pointerType": "mouse"},
      "actions": [
        {
          "type": "pointerMove",
          "x": 0,
          "y": 0,
          "origin": {"element-6066-11e4-a52e-4f735466cecf": "3be28343-afd3-4dea-a2b6-a863fbbb80e1"}
        },
        {"type": "pointerDown", "button": 0},
        {"type": "pointerUp", "button": 0}
      ]
    }
  ]
}' http://localhost:4444/session/ID/actions
```

The server responds with `null`, and the second row has received a `click` event. To click the fifth row while <kbd>Shift</kbd> is pressed, send the following request with two input sources, a keyboard and the same mouse, whose actions are performed in four ticks:

1. The keyboard presses <kbd>Shift</kbd> (`\uE008`) while the mouse moves to the center of the fifth row.
2. The keyboard pauses while the mouse presses its main button.
3. The keyboard pauses while the mouse releases its button, which clicks the row.
4. The keyboard releases <kbd>Shift</kbd>. The mouse has no action left.

```bash
curl -i -H "Content-Type: application/json" -d '{
  "actions": [
    {
      "type": "key",
      "id": "keyboard",
      "actions": [
        {"type": "keyDown", "value": "\uE008"},
        {"type": "pause"},
        {"type": "pause"},
        {"type": "keyUp", "value": "\uE008"}
      ]
    },
    {
      "type": "pointer",
      "id": "mouse",
      "parameters": {"pointerType": "mouse"},
      "actions": [
        {
          "type": "pointerMove",
          "x": 0,
          "y": 0,
          "origin": {"element-6066-11e4-a52e-4f735466cecf": "f5a28998-91ba-47c6-a022-d409cad945a5"}
        },
        {"type": "pointerDown", "button": 0},
        {"type": "pointerUp", "button": 0}
      ]
    }
  ]
}' http://localhost:4444/session/ID/actions
```

The server responds with `null`:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The fifth row received a `click` event with `shiftKey` set to `true`, so the page has selected the second to the fifth rows: Get Element Text now returns `"4 files selected"` for the `#status` paragraph.

### Scrolling the page with the mouse wheel

Using the same server and session as in the first example, assume the session has navigated to `https://example.org/article`, a page with a long article, scrolled to the top.

To scroll down by 600 CSS pixels, send the following request. A wheel input source scrolls at the position (400, 300) of the viewport, over the article:

```bash
curl -i -H "Content-Type: application/json" -d '{
  "actions": [
    {
      "type": "wheel",
      "id": "wheel",
      "actions": [
        {"type": "scroll", "x": 400, "y": 300, "deltaX": 0, "deltaY": 600}
      ]
    }
  ]
}' http://localhost:4444/session/ID/actions
```

The server responds with `null`:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The article received a `wheel` event with `deltaY` set to `600`, and the page has scrolled: a second later, [Execute Script](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ExecuteScript) with the script `return window.scrollY` returns `600`.

### Dragging a slider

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

You found the slider using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#volume`, which returned its web element reference.

To drag the thumb 100 CSS pixels to the right, send the following request. A mouse moves onto the thumb, presses its main button, moves 100 CSS pixels to the right of its current position over 500 milliseconds, then releases the button:

```bash
curl -i -H "Content-Type: application/json" -d '{
  "actions": [
    {
      "type": "pointer",
      "id": "mouse",
      "actions": [
        {"type": "pointerMove", "x": 56, "y": 110},
        {"type": "pointerDown", "button": 0},
        {"type": "pointerMove", "x": 100, "y": 0, "origin": "pointer", "duration": 500},
        {"type": "pointerUp", "button": 0}
      ]
    }
  ]
}' http://localhost:4444/session/ID/actions
```

The server responds with `null` once the move has ended, about half a second later:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The slider received one or more `input` events while the thumb moved, and a `change` event once the button was released. [Get Element Property](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementProperty) with the property name `value` now returns `"53"` for the slider.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Release Actions](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ReleaseActions) command
- [Element Click](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClick) command
- [Element Send Keys](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementSendKeys) command
- [`input.performActions`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/input/performActions) command in WebDriver BiDi
- [Pointer events](/en-US/docs/Web/API/Pointer_events)
