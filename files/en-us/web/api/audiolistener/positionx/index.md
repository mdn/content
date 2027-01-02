---
title: "AudioListener: positionX property"
short-title: positionX
slug: Web/API/AudioListener/positionX
page-type: web-api-instance-property
browser-compat: api.AudioListener.positionX
---

{{ APIRef("Web Audio API") }}

The `positionX` read-only property of the {{ domxref("AudioListener") }} interface is an {{domxref("AudioParam")}} representing the x position of the listener in 3D cartesian space.

> [!NOTE]
> The parameter is [_a-rate_](/en-US/docs/Web/API/AudioParam#a-rate) when used with a {{domxref("PannerNode")}} whose {{domxref("PannerNode.panningModel", "PannerNode")}} is set to equalpower, or [_k-rate_](/en-US/docs/Web/API/AudioParam#k-rate) otherwise.

## Value

An {{domxref("AudioParam")}}. Its default value is 0, and it can range between positive and negative infinity.

## Examples

`positionX` returns an {{domxref("AudioParam")}}, not a number. Set the parameter's `value` to move the listener along the x-axis without changing its other coordinates.

```js
const context = new AudioContext();
const { listener } = context;

const x = listener.positionX;
x.value = 2;
console.log(x.value); // 2
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`BaseAudioContext.createPanner()` example](/en-US/docs/Web/API/BaseAudioContext/createPanner#examples)
- [Using the Web Audio API](/en-US/docs/Web/API/Web_Audio_API/Using_Web_Audio_API)
