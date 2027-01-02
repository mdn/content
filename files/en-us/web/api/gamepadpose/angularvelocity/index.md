---
title: "GamepadPose: angularVelocity property"
short-title: angularVelocity
slug: Web/API/GamepadPose/angularVelocity
page-type: web-api-instance-property
status:
  - deprecated
  - non-standard
browser-compat: api.GamepadPose.angularVelocity
---

{{APIRef("WebVR API")}}{{non-standard_header}}

The **`angularVelocity`** read-only property of the {{domxref("GamepadPose")}} interface returns an array representing the angular velocity vector of the {{domxref("Gamepad")}}, in radians per second.

In other words, the current velocity at which the sensor is rotating around the `x`, `y`, and `z` axes.

## Value

A {{jsxref("Float32Array")}}, or `null` if the gamepad is not able to provide angular velocity information.

## Examples

### Reading the angular velocity

```js
window.addEventListener("gamepadconnected", (event) => {
  const pose = event.gamepad.pose;
  if (!pose || !pose.angularVelocity) {
    return;
  }

  console.log(pose.angularVelocity); // e.g., [0, 0, 0]
});
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [WebVR API](/en-US/docs/Web/API/WebVR_API)
- [Gamepad API](/en-US/docs/Web/API/Gamepad_API)
