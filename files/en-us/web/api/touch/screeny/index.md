---
title: "Touch: screenY property"
short-title: screenY
slug: Web/API/Touch/screenY
page-type: web-api-instance-property
browser-compat: api.Touch.screenY
---

{{ APIRef("Touch Events") }}

The **`screenY`** read-only property of the {{domxref("Touch")}} interface returns the Y coordinate of the touch point relative to the screen, not including any scroll offset.

The value is in pixels measured relative to the screen.
In Chrome on Android, one of these screen pixels matches one CSS pixel while the page is not zoomed, but after the user zooms in with a pinch gesture, the screen pixels are smaller than CSS pixels.
Dragging a finger across an element that is 1 CSS pixel wide then changes this value by more than 1, while {{domxref("Touch.clientX", "clientX")}}/{{domxref("Touch.clientY", "clientY")}} and {{domxref("Touch.pageX", "pageX")}}/{{domxref("Touch.pageY", "pageY")}} still change by 1.
The [Touch Events specification](https://w3c.github.io/touch-events/) does not define how this property responds to pinch zoom, and other mobile browsers have not been confirmed to behave the same way.

## Value

A number.

## Examples

The [Touch.screenX example](/en-US/docs/Web/API/Touch/screenX#examples) includes an example of this property's usage.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
