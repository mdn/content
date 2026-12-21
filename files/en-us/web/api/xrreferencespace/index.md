---
title: XRReferenceSpace
slug: Web/API/XRReferenceSpace
page-type: web-api-interface
browser-compat: api.XRReferenceSpace
---

{{APIRef("WebXR Device API")}}{{secureContext_header}}

The WebXR Device API's **`XRReferenceSpace`** interface describes the coordinate system for a specific tracked entity or object within the virtual world using a specified tracking behavior. The tracking behavior is defined by the selected [reference space type](#reference_space_types).

{{InheritanceDiagram}}

## Instance properties

_`XRReferenceSpace` inherits the properties of {{domxref("EventTarget")}} but defines no additional properties._

## Instance methods

_`XRReferenceSpace` also inherits methods from {{domxref("EventTarget")}} in addition to the following methods._

- {{domxref("XRReferenceSpace.getOffsetReferenceSpace", "getOffsetReferenceSpace()")}}
  - : Creates and returns a new reference space object as the same type as the one on which you call the method (so, either `XRReferenceSpace` or {{domxref("XRBoundedReferenceSpace")}}). The new reference space can be used to transform a coordinate from the reference space of the object on which the method is called into a different coordinate space. This is useful for positioning objects while rendering, and to perform the needed transforms when changing the viewer's position and/or orientation in 3D space.

## Events

- {{domxref("XRReferenceSpace.reset_event", "reset")}}
  - : The `reset` event is sent to an `XRReferenceSpace` object when the browser detects a discontinuity between the tracked object's origin and the user's environment or location. This can happen, for example, after the user recalibrates their XR device, or if the device automatically adjusts its origin after losing and regaining tracking.

## Description

`XRReferenceSpace` expands upon the base class, {{domxref("XRSpace")}}, by adding support for several different tracking behaviors as well as to request a new reference space which describes the offset transform between the tracked object and another location in the world.

All reference spaces—with the sole exception being bounded reference spaces—are described using the `XRReferenceSpace` type. Bounded spaces are implemented as {{domxref("XRBoundedReferenceSpace")}} objects. These are special spaces which let you establish a perimeter within which it's "safe" for the viewer to move. For XR systems that allow the user to physically move around, such as those that track movement with a real-world camera, this boundary establishes the edges of the area the user is able to move around in, whether due to physical obstacles or due to limitations of the XR hardware. See the article [Using bounded reference spaces to protect the viewer](/en-US/docs/Web/API/WebXR_Device_API/Bounded_reference_spaces) for more on using boundaries to keep the user from colliding with obstacles both physical and virtual.

### Reference space types

The types of reference space are listed below, with brief information about their use cases and which interface is used to implement them.

- `bounded-floor`
  - : An {{domxref("XRBoundedReferenceSpace")}} for room-scale experiences where the user walks around within a set area, such as a painting app or a dance game. The origin is a point on the floor, usually near the center of the area, and the y coordinate is 0 at floor level. The {{domxref("XRBoundedReferenceSpace.boundsGeometry", "boundsGeometry")}} property describes the edge of the area, so you can keep content the user needs to reach inside it.
- `local`
  - : An `XRReferenceSpace` for seated experiences where the user stays in one spot and may turn or lean, but doesn't walk around, such as viewing an immersive video or a racing simulator. The origin is near the viewer's position when the session starts, and its exact position and orientation depend on the device and platform. You can't assume that y = 0 is at any particular height, but it is typically near the viewer's eye level when the session starts. If the user recenters their view, the origin usually moves to the viewer's current position, including its height (so if the user crouches and then recenters, virtual content moves down with them).
- `local-floor`
  - : An `XRReferenceSpace` for standing experiences where the user stays in one spot and may turn, lean or duck, but doesn't walk around. The origin is a point on the floor where the user can stand, such as directly below the viewer's starting position, and the y coordinate is 0 at floor level. If the user recenters their view, the origin can move to a different point on the floor and face a different direction, but it stays at floor level (so virtual content stays at the same height above the real floor). A standing game in which the user ducks in place can use this type. If the floor level is unknown, the {{Glossary("user agent")}} estimates it and rounds a non-default estimate to reduce [fingerprinting](/en-US/docs/Glossary/Fingerprinting).
- `unbounded`
  - : An `XRReferenceSpace` for experiences where the user walks freely around their environment, possibly a long way from where they started, such as a campus tour or a preview of a home renovation. The origin is near the viewer's position when the session starts. There is no floor level, because the user may walk up or down stairs or hills. Tracking is optimized for stability around the user's current position, so the origin may drift away from its starting point in the real world over time. Content positioned in this space can therefore shift slightly relative to the real world, and no {{domxref("XRReferenceSpace.reset_event", "reset")}} event is fired when this happens. To keep content fixed to a real-world location, attach it to an {{domxref("XRAnchor")}}.
- `viewer`
  - : An `XRReferenceSpace` tracking space whose native origin tracks the viewer's position and orientation. This is used for environments in which the user can physically move around, and is supported by all instances of {{domxref("XRSession")}}, both immersive and inline, though it's most useful for inline sessions. It's particularly useful when determining the distance between the viewer and an input, or when working with offset spaces. Otherwise, typically, one of the other reference space types will be used more often.

### Creating an XRReferenceSpace

There are two situations in which you need to obtain an `XRReferenceSpace`. The first is when you set up your scene and need to obtain a reference space to represent the user's viewpoint on the world for the duration of the {{domxref("XRSession")}}. To do that, call the {{domxref("XRSession")}} method {{domxref("XRSession.requestReferenceSpace", "requestReferenceSpace()")}}, specifying the reference space type you wish to obtain.

```js
xrSession.requestReferenceSpace("local").then((refSpace) => {
  xrReferenceSpace = refSpace;
  // …
});
```

The other situation in which you may need to acquire a new reference space is if you need to move the origin to a new position; this is commonly done, for example, when your project allows the user to move through the environment using input devices such as the keyboard, mouse, touchpad, or game controls that are not connected through the XR device. Since the origin will typically be the user's location in the space, you need to change the origin to reflect their movement and any orientation changes they make.

To move or rotate the user's view of the world, you need to change the `XRReferenceSpace` used to represent that viewpoint. However, `XRReferenceSpace` is immutable, so you need to instead create a new reference space representing the changed viewpoint. This is easily done using the {{domxref("XRReferenceSpace.getOffsetReferenceSpace", "getOffsetReferenceSpace()")}} method.

```js
let offsetTransform = new XRRigidTransform(
  { x: 2, y: 0, z: 1 },
  { x: 0, y: 0, z: 0, w: 1 },
);
xrReferenceSpace = xrReferenceSpace.getOffsetReferenceSpace(offsetTransform);
```

This replaces the `XRReferenceSpace` with a new one whose origin and orientation are adjusted to place the new origin at (2, 0, 1) relative to the current origin and rotated given a unit {{Glossary("quaternion")}} that orients the space to put the viewer facing straight up relative to the previous world orientation.

### Geometry

The native origin of any `XRReferenceSpace` is always configured so that +X is considered to be to the right, +Y is upward, and +Z is "backward" or toward the user.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Fundamentals of WebXR](/en-US/docs/Web/API/WebXR_Device_API/Fundamentals)
- [Geometry and reference spaces in WebXR](/en-US/docs/Web/API/WebXR_Device_API/Geometry)
- [Viewpoints and viewers: Simulating cameras in WebXR](/en-US/docs/Web/API/WebXR_Device_API/Cameras)
- [Matrix math for the web](/en-US/docs/Web/API/WebGL_API/Matrix_math_for_the_web)
- [Movement, orientation, and motion](/en-US/docs/Web/API/WebXR_Device_API/Movement_and_motion)
- [Using bounded reference spaces to protect the user](/en-US/docs/Web/API/WebXR_Device_API/Bounded_reference_spaces)
