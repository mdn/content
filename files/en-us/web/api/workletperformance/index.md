---
title: WorkletPerformance
slug: Web/API/WorkletPerformance
page-type: web-api-interface
browser-compat: api.WorkletPerformance
---

{{APIRef("Performance API")}}

The **`WorkletPerformance`** interface of the [Performance API](/en-US/docs/Web/API/Performance_API) provides high resolution timestamps to code that runs in an audio worklet.

## Instance methods

- {{domxref("WorkletPerformance.now()")}} {{Experimental_Inline}}
  - : Returns a {{domxref("DOMHighResTimeStamp")}} that represents the number of milliseconds since the time origin of the window that created the worklet.

## Description

Audio worklet code gets its `WorkletPerformance` object from the {{domxref("AudioWorkletGlobalScope.performance")}} property.
Because this property belongs to the worklet's global scope, code can call the method as `performance.now()`.

## Examples

For examples, see {{domxref("AudioWorkletGlobalScope.performance")}} and {{domxref("WorkletPerformance.now()")}}.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("AudioWorkletGlobalScope.performance")}}
- {{domxref("Performance")}}
- [High precision timing](/en-US/docs/Web/API/Performance_API/High_precision_timing)
- [Background audio processing using AudioWorklet](/en-US/docs/Web/API/Web_Audio_API/Using_AudioWorklet)
