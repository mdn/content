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

Each call to `process()` has to finish before the next block of audio is needed, or the listener hears clicks and gaps.
With 128-frame blocks at a sample rate of 48000 Hz, this is about 2.7 milliseconds.

To give `performance.now()` something to measure, the processor does a deliberately slow calculation for every sample.
It sets each output sample to the average of the last `SAMPLES_TO_AVERAGE` input samples, recalculating the whole average each time (this smooths the sound, like a simple low-pass filter).
The times that are logged depend on the device and the browser.
If you increase `SAMPLES_TO_AVERAGE`, the times increase, and you can hear what happens when they get close to the limit.

The processor uses the {{domxref("AudioWorkletGlobalScope.currentFrame", "currentFrame")}} and {{domxref("AudioWorkletGlobalScope.sampleRate", "sampleRate")}} properties of the global scope to work out when a second of audio has passed.
It then sends the result to the main thread using its {{domxref("AudioWorkletProcessor.port", "port")}}.

```js
// timing-processor.js
const SAMPLES_TO_AVERAGE = 2048;

class TimingProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.history = new Float32Array(SAMPLES_TO_AVERAGE); // Recent input samples
    this.position = 0;
    this.longest = 0;
    this.nextReportFrame = currentFrame + sampleRate;
  }

  process(inputs, outputs, parameters) {
    const start = performance.now();

    // Filter the first channel of the first input
    const input = inputs[0][0];
    const output = outputs[0][0];
    if (input) {
      for (let i = 0; i < input.length; i++) {
        // Replace the oldest sample in the history with the new one
        this.history[this.position] = input[i];
        this.position = (this.position + 1) % SAMPLES_TO_AVERAGE;

        // Average the recent samples
        let sum = 0;
        for (let j = 0; j < SAMPLES_TO_AVERAGE; j++) {
          sum += this.history[j];
        }
        output[i] = sum / SAMPLES_TO_AVERAGE;
      }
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

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("WorkletPerformance")}}
- {{domxref("Window.performance")}}
- {{domxref("WorkerGlobalScope.performance")}}
- [Background audio processing using AudioWorklet](/en-US/docs/Web/API/Web_Audio_API/Using_AudioWorklet)
