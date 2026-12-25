---
title: "Touch: pageY property"
short-title: pageY
slug: Web/API/Touch/pageY
page-type: web-api-instance-property
browser-compat: api.Touch.pageY
---

{{ APIRef("Touch Events") }}

The **`Touch.pageY`** read-only property returns the Y
coordinate of the touch point relative to the viewport, including any scroll offset.

## Value

A `double` floating point value representing the Y coordinate of the touch point
relative to the viewport, including any scroll offset.

The value is in CSS pixels, the same units that CSS layout uses.
In Chrome on Android, dragging a finger across an element that is 1 CSS pixel wide changes this value by 1, even after the user has zoomed in with a pinch gesture.
{{domxref("Touch.screenX", "screenX")}} and {{domxref("Touch.screenY", "screenY")}} behave differently: after a pinch zoom, they change by more than 1 over the same distance.
The [Touch Events specification](https://w3c.github.io/touch-events/) does not define how these coordinates respond to pinch zoom, and other mobile browsers have not been confirmed to behave the same way.

## Examples

This example illustrates how to access the {{domxref("Touch")}} object's
{{domxref("Touch.pageX")}} and `Touch.pageY` properties. The
{{domxref("Touch.pageX")}} property is the horizontal coordinate of a touch point
relative to the viewport (in CSS pixels), including any scroll offset. The
`Touch.pageY` property is the vertical coordinate of a touch point relative
to the viewport (in CSS pixels), including any scroll offset.

In following simple code snippet, we assume the user initiates one or more touch
contacts on the `source` element, moves the touch points and then releases
all contacts with the surface. When the {{domxref("Element/touchmove_event", "touchmove")}} event handler is invoked,
each touch point's {{domxref("Touch.pageX")}} and `Touch.pageY` coordinates
are accessed via the event's {{domxref("TouchEvent.changedTouches")}} list.

```js
// Register a touchmove listeners for the 'source' element
const src = document.getElementById("source");

src.addEventListener("touchmove", (e) => {
  // Iterate through the touch points that have moved and log each
  // of the pageX/Y coordinates. The unit of each coordinate is CSS pixels.
  for (let i = 0; i < e.changedTouches.length; i++) {
    console.log(`touchpoint[${i}].pageX = ${e.changedTouches[i].pageX}`);
    console.log(`touchpoint[${i}].pageY = ${e.changedTouches[i].pageY}`);
  }
});
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
