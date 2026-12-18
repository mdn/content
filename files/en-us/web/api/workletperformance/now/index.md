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
You can compare or subtract them directly, without first adjusting them for different starting points.

The timestamps come from a monotonic clock, which means that the time never goes backward, and changes to the computer's system clock don't affect it.

### Reduced precision

The browser coarsens (rounds) the timestamps in the same way as `performance.now()` in the window.
This protects users against [fingerprinting](/en-US/docs/Glossary/Fingerprinting) and [timing attacks](https://en.wikipedia.org/wiki/Timing_attack).

The resolution depends on whether the window that created the worklet is [cross-origin isolated](/en-US/docs/Web/API/Window/crossOriginIsolated).
If it isn't, the timestamps are rounded to at least 100 microseconds, which is too coarse to measure very short operations.
If it is, they can be as precise as 5 microseconds.
To make a page cross-origin isolated, serve it with the {{HTTPHeader("Cross-Origin-Opener-Policy")}} and {{HTTPHeader("Cross-Origin-Embedder-Policy")}} headers.
The {{HTTPHeader("Permissions-Policy/cross-origin-isolated", "cross-origin-isolated")}} permissions policy must also allow it.
The audio worklet global scope has no `crossOriginIsolated` property, so check {{domxref("Window.crossOriginIsolated")}} in the window instead.

For more details, see the [Reduced precision](/en-US/docs/Web/API/Performance_API/High_precision_timing#reduced_precision) section in the _High precision timing_ guide.

## Examples

### Measuring when audio processing starts

This example measures the time between creating an {{domxref("AudioWorkletNode")}} in the main thread and the first call to the {{domxref("AudioWorkletProcessor.process", "process()")}} method of its {{domxref("AudioWorkletProcessor")}}.
It works because the worklet and the window share the same time origin.

The processor sends the time of its first `process()` call to the main thread, using its {{domxref("AudioWorkletProcessor.port", "port")}}.

```js
// start-time-processor.js
class StartTimeProcessor extends AudioWorkletProcessor {
  process(inputs, outputs, parameters) {
    // Send the time of the first call, then stop processing
    this.port.postMessage(performance.now());
    return false;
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

Browsers usually don't let an {{domxref("AudioContext")}} start until the user interacts with the page (see the [Autoplay guide](/en-US/docs/Web/Media/Guides/Autoplay)).
So in practice, you'd run this code from an event handler, such as a handler for a button's {{domxref("Element/click_event", "click")}} event.
If the context starts in the `suspended` state instead, no message arrives until code calls {{domxref("AudioContext.resume()", "resume()")}}, and the delay then includes the time until it was resumed.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("AudioWorkletGlobalScope.performance")}}
- {{domxref("Performance.now()")}}
- [High precision timing](/en-US/docs/Web/API/Performance_API/High_precision_timing)
