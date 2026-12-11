---
title: WorkletPerformance
slug: Web/API/WorkletPerformance
page-type: web-api-interface
browser-compat: api.WorkletPerformance
---

{{APIRef("Performance API")}}

The **`WorkletPerformance`** interface provides high resolution timestamps to code that runs in an audio worklet.

## Instance methods

- {{domxref("WorkletPerformance.now()")}}
  - : Returns a {{domxref("DOMHighResTimeStamp")}} that represents the number of milliseconds since the time origin of the window that created the worklet.

## Description

Audio worklet code gets its `WorkletPerformance` object from the {{domxref("AudioWorkletGlobalScope.performance")}} property, usually by writing `performance`.
The object's only member is the {{domxref("WorkletPerformance.now()", "now()")}} method, which returns the time in milliseconds since the time origin of the window that created the worklet.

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
- [Using AudioWorklet](/en-US/docs/Web/API/Web_Audio_API/Using_AudioWorklet)
