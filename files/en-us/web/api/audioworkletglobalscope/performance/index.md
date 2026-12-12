---
title: "AudioWorkletGlobalScope: performance property"
short-title: performance
slug: Web/API/AudioWorkletGlobalScope/performance
page-type: web-api-instance-property
browser-compat: api.AudioWorkletGlobalScope.performance
---

{{APIRef("Performance API")}}

The **`performance`** read-only property of the {{domxref("AudioWorkletGlobalScope")}} interface returns a {{domxref("WorkletPerformance")}} object, which audio worklet code can use to get high resolution timestamps.

## Value

A {{domxref("WorkletPerformance")}} object.

## Description

Code in an audio worklet runs on the audio rendering thread, separately from the window's main thread.
The `performance` property gives this code a {{domxref("WorkletPerformance")}} object, with a single method {{domxref("WorkletPerformance.now()", "now()")}} that returns a high resolution timestamp in milliseconds.

The timestamps are measured from the same starting point as {{domxref("Performance.now()", "performance.now()")}} in the window that created the worklet.
This means that you can compare timestamps from the worklet directly with those from the window.

This property can be used to measure how long an {{domxref("AudioWorkletProcessor")}} takes to process audio.
If the listener hears clicks or gaps, you can use it to check whether processing is taking longer than expected.

To protect users' privacy and security, the browser rounds the timestamps.
In a page that isn't [cross-origin isolated](/en-US/docs/Web/API/Window/crossOriginIsolated), they're too coarse to measure very short operations.
For details, including how to get more precise timestamps, see the [Reduced precision](/en-US/docs/Web/API/WorkletPerformance/now#reduced_precision) section of the {{domxref("WorkletPerformance.now()")}} page.

## Examples

### Measuring how long `process()` takes

This example measures how long each call to the {{domxref("AudioWorkletProcessor.process", "process()")}} method of an audio processor takes.
Once per second of audio, it sends the longest time to the main thread.

The processor copies its input to its output and uses `performance.now()` to time the copy.
It uses the {{domxref("AudioWorkletGlobalScope.currentFrame", "currentFrame")}} and {{domxref("AudioWorkletGlobalScope.sampleRate", "sampleRate")}} properties of the global scope to work out when a second of audio has passed.
It then sends the result to the main thread using its {{domxref("AudioWorkletProcessor.port", "port")}}.

```js
// timing-processor.js
class TimingProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.longest = 0;
    this.nextReportFrame = currentFrame + sampleRate;
  }

  process(inputs, outputs, parameters) {
    const start = performance.now();

    // Copy each input channel to the matching output channel
    const input = inputs[0];
    const output = outputs[0];
    for (let channel = 0; channel < input.length; channel++) {
      output[channel].set(input[channel]);
    }

    const duration = performance.now() - start;
    this.longest = Math.max(this.longest, duration);

    // Report the longest call about once per second of audio
    if (currentFrame >= this.nextReportFrame) {
      this.port.postMessage(this.longest);
      this.longest = 0;
      this.nextReportFrame = currentFrame + sampleRate;
    }

    // Keep running only while the input is active
    return false;
  }
}

registerProcessor("timing-processor", TimingProcessor);
```

The main script loads the processor and creates an {{domxref("AudioWorkletNode")}} that uses it.
It logs each message that it receives on the node's {{domxref("AudioWorkletNode.port", "port")}} and then plays a tone from an {{domxref("OscillatorNode")}} through the node for five seconds.

```js
const audioContext = new AudioContext();
await audioContext.audioWorklet.addModule("timing-processor.js");
const timingNode = new AudioWorkletNode(audioContext, "timing-processor");

timingNode.port.onmessage = (event) => {
  console.log(`Longest process() call: ${event.data.toFixed(3)} ms`);
};

const oscillator = new OscillatorNode(audioContext);
oscillator.connect(timingNode).connect(audioContext.destination);
oscillator.start();
oscillator.stop(audioContext.currentTime + 5);
```

Browsers usually don't let an {{domxref("AudioContext")}} start until the user interacts with the page (see the [Autoplay guide](/en-US/docs/Web/Media/Guides/Autoplay)).
So in practice, you'd run this code from an event handler, such as a handler for a button's {{domxref("Element/click_event", "click")}} event.

A copy this small takes less time than the resolution of the timestamps, so the longest time is usually reported as `0`, or as the smallest time step that the timestamps can show.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("WorkletPerformance")}}
- {{domxref("Window.performance")}}
- {{domxref("WorkerGlobalScope.performance")}}
- [Background audio processing using AudioWorklet](/en-US/docs/Web/API/Web_Audio_API/Using_AudioWorklet)
