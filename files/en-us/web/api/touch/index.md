---
title: Touch
slug: Web/API/Touch
page-type: web-api-interface
browser-compat: api.Touch
---

{{APIRef("Touch Events")}}

The **`Touch`** interface represents a single contact point on a touch-sensitive device. The contact point is commonly a finger or stylus and the device may be a touchscreen or trackpad.

The {{ domxref("Touch.radiusX") }}, {{ domxref("Touch.radiusY") }}, and {{ domxref("Touch.rotationAngle") }} describe the area of contact between the user and the screen, the _touch area_. This can be helpful when dealing with imprecise pointing devices such as fingers. These values are set to describe an ellipse that as closely as possible matches the entire area of contact (such as the user's fingertip).

> [!NOTE]
> Many of the properties' values are hardware-dependent; for example, if the device doesn't have a way to detect the amount of pressure placed on the surface, the `force` value will always be 0. This may also be the case for `radiusX` and `radiusY`; if the hardware reports only a single point, these values will be 1.

## Constructor

- {{domxref("Touch.Touch", "Touch()")}}
  - : Creates a Touch object.

## Instance properties

_This interface has no parent, and doesn't inherit or implement other properties._

### Basic properties

- {{domxref("Touch.identifier")}} {{ReadOnlyInline}}
  - : Returns a unique identifier for this `Touch` object. A given touch point (say, by a finger) will have the same identifier for the duration of its movement around the surface. This lets you ensure that you're tracking the same touch all the time.
- {{domxref("Touch.screenX")}} {{ReadOnlyInline}}
  - : Returns the X coordinate of the touch point relative to the left edge of the screen.
- {{domxref("Touch.screenY")}} {{ReadOnlyInline}}
  - : Returns the Y coordinate of the touch point relative to the top edge of the screen.
- {{domxref("Touch.clientX")}} {{ReadOnlyInline}}
  - : Returns the X coordinate of the touch point relative to the left edge of the browser viewport, not including any scroll offset.
- {{domxref("Touch.clientY")}} {{ReadOnlyInline}}
  - : Returns the Y coordinate of the touch point relative to the top edge of the browser viewport, not including any scroll offset.
- {{domxref("Touch.pageX")}} {{ReadOnlyInline}}
  - : Returns the X coordinate of the touch point relative to the left edge of the document. Unlike `clientX`, this value includes the horizontal scroll offset, if any.
- {{domxref("Touch.pageY")}} {{ReadOnlyInline}}
  - : Returns the Y coordinate of the touch point relative to the top of the document. Unlike `clientY`, this value includes the vertical scroll offset, if any.

> [!NOTE]
> These six properties differ in more than where their coordinate origin is.
> {{domxref("Touch.clientX", "clientX")}}/{{domxref("Touch.clientY", "clientY")}} and {{domxref("Touch.pageX", "pageX")}}/{{domxref("Touch.pageY", "pageY")}} are measured in CSS pixels, the same units that CSS layout uses.
> {{domxref("Touch.screenX", "screenX")}}/{{domxref("Touch.screenY", "screenY")}} are measured relative to the screen instead.
> When the page is not zoomed, one screen pixel matches one CSS pixel.
> After the user zooms in with a pinch gesture, though, screen pixels are smaller than CSS pixels: dragging a finger across an element that is 1 CSS pixel wide still changes `clientX`/`clientY` and `pageX`/`pageY` by 1, but changes `screenX`/`screenY` by more than 1.
> This behavior has been observed in Chrome on Android.
> The [Touch Events specification](https://w3c.github.io/touch-events/) does not define how these coordinates respond to pinch zoom, and other mobile browsers have not been confirmed to behave the same way.
> See [Coordinate systems](/en-US/docs/Web/API/CSSOM_view_API/Coordinate_systems) for an overview of the coordinate systems involved.

- {{domxref("Touch.target")}} {{ReadOnlyInline}}
  - : Returns the {{ domxref("Element")}} on which the touch point started when it was first placed on the surface, even if the touch point has since moved outside the interactive area of that element or even been removed from the document.

### Touch area

- {{domxref("Touch.radiusX")}} {{ReadOnlyInline}}
  - : Returns the X radius of the ellipse that most closely circumscribes the area of contact with the screen. The value is in pixels of the same scale as `screenX`.
- {{domxref("Touch.radiusY")}} {{ReadOnlyInline}}
  - : Returns the Y radius of the ellipse that most closely circumscribes the area of contact with the screen. The value is in pixels of the same scale as `screenY`.
- {{domxref("Touch.rotationAngle")}} {{ReadOnlyInline}}
  - : Returns the angle (in degrees) that the ellipse described by radiusX and radiusY must be rotated, clockwise, to most accurately cover the area of contact between the user and the surface.
- {{domxref("Touch.force")}} {{ReadOnlyInline}}
  - : Returns the amount of pressure being applied to the surface by the user, as a `float` between `0.0` (no pressure) and `1.0` (maximum pressure).

### Touch type and angle

- {{domxref("Touch.altitudeAngle")}} {{ReadOnlyInline}}
  - : Returns the angle (in radians) between the transducer (pointer or stylus) axis and the X-Y plane of the device, in the range `0` (parallel to the surface) to `π/2` (perpendicular to the surface). Defaults to `0` for hardware that does not report tilt or angle.
- {{domxref("Touch.azimuthAngle")}} {{ReadOnlyInline}}
  - : Returns the azimuth angle (in radians) of the transducer (pointer or stylus), in the range `0` to `2π`. `0` represents a transducer whose cap is pointing in the direction of increasing X values on the X-Y plane, and values increase clockwise.
- {{domxref("Touch.touchType")}} {{ReadOnlyInline}}
  - : Returns the type of device that triggered the touch, such as `"direct"` for a finger or `"stylus"` for a pen device.

## Instance methods

_This interface has no methods and no parent, and doesn't inherit or implement any methods._

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Touch events](/en-US/docs/Web/API/Touch_events)
- {{ domxref("Document.createTouch()") }}
