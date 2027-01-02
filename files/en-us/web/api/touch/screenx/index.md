---
title: "Touch: screenX property"
short-title: screenX
slug: Web/API/Touch/screenX
page-type: web-api-instance-property
browser-compat: api.Touch.screenX
---

{{ APIRef("Touch Events") }}

The **`screenX`** read-only property of the {{domxref("Touch")}} interface returns the X coordinate of the touch point relative to the screen, not including any scroll offset.

The value is in pixels measured relative to the screen.
In Chrome on Android, one of these screen pixels matches one CSS pixel while the page is not zoomed, but after the user zooms in with a pinch gesture, the screen pixels are smaller than CSS pixels.
Dragging a finger across an element that is 1 CSS pixel wide then changes this value by more than 1, while {{domxref("Touch.clientX", "clientX")}}/{{domxref("Touch.clientY", "clientY")}} and {{domxref("Touch.pageX", "pageX")}}/{{domxref("Touch.pageY", "pageY")}} still change by 1.
The [Touch Events specification](https://w3c.github.io/touch-events/) does not define how this property responds to pinch zoom, and other mobile browsers have not been confirmed to behave the same way.

## Value

A number.

## Examples

This example illustrates how to access the {{domxref("Touch")}} object's `Touch.screenX` and {{domxref("Touch.screenY")}} properties. The `Touch.screenX` property is the horizontal (x) coordinate of a touch point relative to the screen in CSS pixels. The {{domxref("Touch.screenY")}} property is the vertical coordinate of a touch point relative to the screen in CSS pixels.

In following simple code snippet, we assume the user initiates multiple touch contacts on an element with an id of `source` and then releases contacts with the surface. When the {{domxref("Element/touchstart_event", "touchstart")}} event handler is invoked, each touch point's `Touch.screenX` and {{domxref("Touch.screenY")}} coordinates are accessed.

```js
// Register a touchstart listeners for the 'source' element
const src = document.getElementById("source");

src.addEventListener("touchstart", (e) => {
  // Iterate through the touch points and log each screenX/Y coordinate.
  // The unit of each coordinate is CSS pixels.
  for (let i = 0; i < e.touches.length; i++) {
    console.log(`touchpoint[${i}].screenX = ${e.touches[i].screenX}`);
    console.log(`touchpoint[${i}].screenY = ${e.touches[i].screenY}`);
  }
});
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
