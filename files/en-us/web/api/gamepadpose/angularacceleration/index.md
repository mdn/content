---
title: "GamepadPose: angularAcceleration property"
short-title: angularAcceleration
slug: Web/API/GamepadPose/angularAcceleration
page-type: web-api-instance-property
status:
  - deprecated
  - non-standard
browser-compat: api.GamepadPose.angularAcceleration
---

{{APIRef("WebVR API")}}{{non-standard_header}}

The **`angularAcceleration`** read-only property of the {{domxref("GamepadPose")}} interface returns an array representing the angular acceleration vector of the {{domxref("Gamepad")}}, in meters per second per second.

In other words, the current acceleration of the sensor's rotation around the `x`, `y`, and `z` axes.

## Value

A {{jsxref("Float32Array")}}, or `null` if the gamepad is not able to provide angular acceleration information.

## Examples

### Reading the angular acceleration

```js
window.addEventListener("gamepadconnected", (event) => {
  const pose = event.gamepad.pose;
  if (!pose || !pose.angularAcceleration) {
    return;
  }

  console.log(pose.angularAcceleration); // e.g., [0, 0, 0]
});
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [WebVR API](/en-US/docs/Web/API/WebVR_API)
- [Gamepad API](/en-US/docs/Web/API/Gamepad_API)
