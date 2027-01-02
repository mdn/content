---
title: "Touch: clientY property"
short-title: clientY
slug: Web/API/Touch/clientY
page-type: web-api-instance-property
browser-compat: api.Touch.clientY
---

{{ APIRef("Touch Events") }}

The **`Touch.clientY`** read-only property returns the Y
coordinate of the touch point relative to the browser's viewport, not including any
scroll offset.

## Value

A `double` floating point value representing the Y coordinate of the touch point
relative to the viewport, not including any scroll offset.

The value is in CSS pixels, the same units that CSS layout uses.
In Chrome on Android, dragging a finger across an element that is 1 CSS pixel wide changes this value by 1, even after the user has zoomed in with a pinch gesture.
{{domxref("Touch.screenX", "screenX")}} and {{domxref("Touch.screenY", "screenY")}} behave differently: after a pinch zoom, they change by more than 1 over the same distance.
The [Touch Events specification](https://w3c.github.io/touch-events/) does not define how these coordinates respond to pinch zoom, and other mobile browsers have not been confirmed to behave the same way.

## Examples

This example illustrates using the {{domxref("Touch")}} object's
{{domxref("Touch.clientX")}} and `Touch.clientY` properties. The
{{domxref("Touch.clientX")}} property is the horizontal coordinate of a touch point
relative to the browser's viewport excluding any scroll offset. The
`Touch.clientY` property is the vertical coordinate of the touch point
relative to the browser's viewport excluding any scroll offset.

In this example, we assume the user initiates a touch on an element with an id of
`source`, moves within the element or out of the element and then releases
contact with the surface. When the {{domxref("Element/touchend_event", "touchend")}}
event handler is invoked, the changes in the {{domxref("Touch.clientX")}} and
`Touch.clientY` coordinates, from the starting touch point to the ending
touch point, are calculated.

```js
// Register touchstart and touchend listeners for element 'source'
const src = document.getElementById("source");
let clientX;
let clientY;

src.addEventListener("touchstart", (e) => {
  // Cache the client X/Y coordinates
  clientX = e.touches[0].clientX;
  clientY = e.touches[0].clientY;
});

src.addEventListener("touchend", (e) => {
  let deltaX;
  let deltaY;

  // Compute the change in X and Y coordinates.
  // The first touch point in the changedTouches
  // list is the touch point that was just removed from the surface.
  deltaX = e.changedTouches[0].clientX - clientX;
  deltaY = e.changedTouches[0].clientY - clientY;

  // Process the data…
});
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
