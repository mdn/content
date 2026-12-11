---
title: "WorkletPerformance: now() method"
short-title: now()
slug: Web/API/WorkletPerformance/now
page-type: web-api-instance-method
browser-compat: api.WorkletPerformance.now
---

{{APIRef("Performance API")}}

The **`now()`** method of the {{domxref("WorkletPerformance")}} interface returns a high resolution timestamp, which is the number of milliseconds since the time origin of the window that created the audio worklet.

## Syntax

```js-nolint
now()
```

### Parameters

None.

### Return value

A {{domxref("DOMHighResTimeStamp")}}, in milliseconds.

## Description

Audio worklet code calls this method as `performance.now()`, because the {{domxref("AudioWorkletGlobalScope.performance")}} property returns the worklet's `WorkletPerformance` object.

### Time origin

The time origin of an audio worklet is the same as the {{domxref("Performance.timeOrigin", "timeOrigin")}} of the window that created it.
So a timestamp from `now()` in the worklet and a timestamp from {{domxref("Performance.now()", "performance.now()")}} in the window are measured from the same starting point.
You can compare or subtract them directly, without converting them first.

The timestamps come from a monotonic clock, which means that the time never goes backward, and changes to the computer's system clock don't affect it.

### Reduced precision

To protect against timing attacks (where a site measures how long operations take, to learn information it shouldn't have) and [fingerprinting](/en-US/docs/Glossary/Fingerprinting), the browser coarsens (rounds) the timestamps in the same way as `performance.now()` in the window.
The resolution depends on whether the window that created the worklet is [cross-origin isolated](/en-US/docs/Web/API/Window/crossOriginIsolated).
If it isn't, the timestamps are rounded to at least 100 microseconds, which is too coarse to measure very short operations.
If it is, they can be as precise as 5 microseconds.
To make a page cross-origin isolated, serve it with the {{HTTPHeader("Cross-Origin-Opener-Policy")}} and {{HTTPHeader("Cross-Origin-Embedder-Policy")}} headers.
For more details, see [Reduced precision](/en-US/docs/Web/API/Performance_API/High_precision_timing#reduced_precision) in the High precision timing guide.

The audio worklet global scope has no `crossOriginIsolated` property, so check {{domxref("Window.crossOriginIsolated")}} in the window instead.

## Examples

### Measuring when audio processing starts

This example measures the time between creating an {{domxref("AudioWorkletNode")}} in the main thread and the first call to the `process()` method of its {{domxref("AudioWorkletProcessor")}}.
It works because the worklet and the window share the same time origin.

The processor sends the time of its first {{domxref("AudioWorkletProcessor.process", "process()")}} call to the main thread, using its {{domxref("AudioWorkletProcessor.port", "port")}}.

```js
// start-time-processor.js
class StartTimeProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.reported = false;
  }

  process(inputs, outputs, parameters) {
    if (!this.reported) {
      this.port.postMessage(performance.now());
      this.reported = true;
    }
    return true;
  }
}

registerProcessor("start-time-processor", StartTimeProcessor);
```

The main script records the time just before it creates the node.
When the message arrives, it subtracts that time from the time that the processor sent.

```js
const audioContext = new AudioContext();
await audioContext.audioWorklet.addModule("start-time-processor.js");

const createdAt = performance.now();
const startTimeNode = new AudioWorkletNode(
  audioContext,
  "start-time-processor",
);

startTimeNode.port.onmessage = (event) => {
  const delay = event.data - createdAt;
  console.log(`Processing started ${delay.toFixed(1)} ms after node creation`);
};

startTimeNode.connect(audioContext.destination);
```

If the audio context starts in the `suspended` state, for example because the user hasn't interacted with the page yet, the delay includes the time until the context resumes.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("AudioWorkletGlobalScope.performance")}}
- {{domxref("Performance.now()")}}
- [High precision timing](/en-US/docs/Web/API/Performance_API/High_precision_timing)
