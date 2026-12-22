---
title: XRReferenceSpace
slug: Web/API/XRReferenceSpace
page-type: web-api-interface
browser-compat: api.XRReferenceSpace
---

{{APIRef("WebXR Device API")}}{{secureContext_header}}

The WebXR Device API's **`XRReferenceSpace`** interface describes the coordinate system for a specific tracked entity or object within the virtual world using a specified tracking behavior. The tracking behavior is defined by the [reference space type](#reference_space_types) passed to {{domxref("XRSession.requestReferenceSpace()")}} when the reference space is created.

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

`XRReferenceSpace` extends {{domxref("XRSpace")}}, adding support for several different tracking behaviors, and a {{domxref("XRReferenceSpace.getOffsetReferenceSpace", "getOffsetReferenceSpace()")}} method that creates a new reference space with its origin moved or rotated relative to this one.

Bounded reference spaces (type `bounded-floor`) are represented by {{domxref("XRBoundedReferenceSpace")}}, which inherits from `XRReferenceSpace` and adds the boundary of the area the user can move in. See [Using bounded reference spaces](/en-US/docs/Web/API/WebXR_Device_API/Bounded_reference_spaces) for more information.

The origin of any `XRReferenceSpace` is always configured so that +X is to the right, +Y is upward, and +Z is backward, toward the user.

### Reference space types

The following list describes each reference space type, its use cases, and the interface that implements it.

- `bounded-floor`
  - : An {{domxref("XRBoundedReferenceSpace")}} for room-scale experiences, such as a painting app or a dance game, in which the user can walk around within a set area. The origin is a point on the floor, usually near the center of the area, and the y coordinate is 0 at floor level. The {{domxref("XRBoundedReferenceSpace.boundsGeometry", "boundsGeometry")}} property describes the edge of the area, so you can keep content the user needs to reach inside it.
- `local`
  - : An `XRReferenceSpace` for seated experiences, such as an immersive video player or a racing simulator, in which the user must stay in one spot, but may turn or lean. The origin is near the viewer's position when the reference space is created, and its exact position and orientation depend on the device and platform. You can't assume that y = 0 is at any particular height, but the origin is typically near the viewer's eye level. If the user recenters their view, the origin usually moves to the viewer's current position, including its height (so if the user crouches and then recenters, virtual content moves down with them). A {{domxref("XRReferenceSpace.reset_event", "reset")}} event is fired when this happens.
- `local-floor`
  - : An `XRReferenceSpace` for standing experiences, such as an action game in which the user must stay in one spot, but may turn, lean, duck, or dodge. The origin is a point on the floor where the user can stand, such as directly below the viewer's starting position, and the y coordinate is 0 at floor level. If the user recenters their view, the origin can move to a different point on the floor and face a different direction, but it remains at floor level (so virtual content stays at the same height above the real floor). A {{domxref("XRReferenceSpace.reset_event", "reset")}} event is fired when this happens. If the floor level is unknown, the {{Glossary("user agent")}} estimates it. If the estimate isn't a fixed default value, it is rounded to reduce [fingerprinting](/en-US/docs/Glossary/Fingerprinting).
- `unbounded`
  - : An `XRReferenceSpace` for experiences, such as a campus tour or a preview of a home renovation, in which the user can walk freely around their environment. The origin is near the viewer's position when the reference space is created. There is no floor level, because the user may walk up or down stairs or hills. Tracking is optimized for stability around the user's current position, so the origin may drift away from its starting point in the real world over time. Content positioned in this space can therefore shift slightly relative to the real world, and no {{domxref("XRReferenceSpace.reset_event", "reset")}} event is fired when this happens. To keep content fixed to a real-world location, attach it to an {{domxref("XRAnchor")}}.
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

The type must be enabled for the session, or `requestReferenceSpace()` rejects with a `NotSupportedError`. The `viewer` type is always enabled, and `local` is enabled for immersive sessions. To use any other type, or `local` in an inline session, list it in the `requiredFeatures` or `optionalFeatures` options when you create the session with {{domxref("XRSystem.requestSession()")}}. The device must also support the type, and `bounded-floor` and `unbounded` are only available in immersive sessions.

The other situation in which you may need to acquire a new reference space is if you need to move the origin to a new position; this is commonly done, for example, when your project allows the user to move through the environment using input devices such as the keyboard, mouse, touchpad, or game controls that are not connected through the XR device. Movement made with these controls isn't tracked by the XR device, so you need to move the origin yourself to match it, along with any orientation changes the user makes.

To move or rotate the user's view of the world, you need to change the `XRReferenceSpace` used to represent that viewpoint. However, `XRReferenceSpace` is immutable, so you need to instead create a new reference space representing the changed viewpoint. This is easily done using the {{domxref("XRReferenceSpace.getOffsetReferenceSpace", "getOffsetReferenceSpace()")}} method.

```js
let offsetTransform = new XRRigidTransform(
  { x: 2, y: 0, z: 1 },
  { x: 0, y: 0, z: 0, w: 1 },
);
xrReferenceSpace = xrReferenceSpace.getOffsetReferenceSpace(offsetTransform);
```

This replaces the `XRReferenceSpace` with a new one whose origin is at (2, 0, 1) relative to the current origin. The orientation is given by a unit {{Glossary("quaternion")}}; `{ x: 0, y: 0, z: 0, w: 1 }` means no rotation, so the new space faces the same direction as the old one.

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
- [Using bounded reference spaces](/en-US/docs/Web/API/WebXR_Device_API/Bounded_reference_spaces)
