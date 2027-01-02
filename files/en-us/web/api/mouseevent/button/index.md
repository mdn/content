---
title: "MouseEvent: button property"
short-title: button
slug: Web/API/MouseEvent/button
page-type: web-api-instance-property
browser-compat: api.MouseEvent.button
---

{{APIRef("Pointer Events")}}

The **`MouseEvent.button`** read-only property indicates which button was pressed or released on the mouse to trigger the event.

This property only guarantees to indicate which buttons are pressed or released during events caused by pressing or releasing one or multiple buttons.
As such, it is not reliable for events such as {{domxref("Element/mouseenter_event", "mouseenter")}}, {{domxref("Element/mouseleave_event", "mouseleave")}}, {{domxref("Element/mouseover_event", "mouseover")}}, {{domxref("Element/mouseout_event", "mouseout")}}, or {{domxref("Element/mousemove_event", "mousemove")}}.

Users may change the configuration of buttons on their pointing device so that if an event's button property is zero, it may not have been caused by the button that is physically left–most on the pointing device; however, it should behave as if the left button was clicked in the standard button layout.

> [!NOTE]
> Do not confuse this property with the {{domxref("MouseEvent.buttons")}} property, which indicates which buttons are pressed for all mouse events types.

## Value

A number representing a given button:

- `0`: Main button, usually the left button or the un-initialized
  state
- `1`: Auxiliary button, usually the wheel button or the middle
  button (if present)
- `2`: Secondary button, usually the right button
- `3`: Fourth button, typically the _Browser Back_ button
- `4`: Fifth button, typically the _Browser Forward_ button

As noted above, buttons may be configured differently to the standard "left to right" layout.
A mouse configured for left-handed use may have the button actions reversed.
Some pointing devices only have one button and use keyboard or other input mechanisms to indicate main, secondary, auxiliary, etc.
Others may have many buttons mapped to different functions and button values.

The back (`3`) and forward (`4`) buttons typically navigate browsers back to the previous page or forward to the next page on release.
You can call {{domxref("Event.preventDefault()", "preventDefault()")}} in a {{domxref("Element/mouseup_event", "mouseup")}} event handler to stop the navigation (calling it in a {{domxref("Element/mousedown_event", "mousedown")}} or {{domxref("Element/auxclick_event", "auxclick")}} event handler doesn't stop the navigation).

## Examples

This example shows which mouse button was released over a button element.
For the back and forward buttons, it calls `preventDefault()` on the `mouseup` event, so that clicking them doesn't navigate away from the page.

### HTML

```html
<button id="button">Click here with your mouse…</button>
<p id="log"></p>
```

### JavaScript

```js
const button = document.querySelector("#button");
const log = document.querySelector("#log");
button.addEventListener("mouseup", (e) => {
  switch (e.button) {
    case 0:
      log.textContent = "Left button clicked.";
      break;
    case 1:
      log.textContent = "Middle button clicked.";
      break;
    case 2:
      log.textContent = "Right button clicked.";
      break;
    case 3:
      // Stop the browser from going back to the previous page
      e.preventDefault();
      log.textContent = "Back button clicked.";
      break;
    case 4:
      // Stop the browser from going forward to the next page
      e.preventDefault();
      log.textContent = "Forward button clicked.";
      break;
    default:
      log.textContent = `Unknown button code: ${e.button}`;
  }
});
button.addEventListener("contextmenu", (e) => {
  e.preventDefault();
});
```

### Result

{{EmbedLiveSample("Examples")}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("MouseEvent")}}
