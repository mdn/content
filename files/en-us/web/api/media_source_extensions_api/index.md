---
title: Media Source API
slug: Web/API/Media_Source_Extensions_API
page-type: web-api-overview
spec-urls:
  - https://w3c.github.io/media-source/
  - https://w3c.github.io/media-playback-quality/
---

{{DefaultAPISidebar("Media Source Extensions")}}{{AvailableInWorkers("window_and_dedicated")}}

The **Media Source API**, formally known as **Media Source Extensions** (**MSE**), provides functionality enabling plugin-free web-based streaming media. Using MSE, media streams can be created via JavaScript, and played using {{htmlelement("audio")}} and {{htmlelement("video")}} elements.

## Concepts and usage

Playing video and audio has been available in web applications without plugins for a few years now, but the basic features offered have really only been useful for playing single whole tracks. We can't, for example, combine/split arraybuffers. Streaming media has up until recently been the domain of Flash, with technologies like Flash Media Server serving video streams using the RTMP protocol.

### The MSE standard

With Media Source Extensions (MSE), this is changing. MSE allows us to replace the usual single progressive `src` URI fed to media elements with a reference to a `MediaSource` object, which is a container for information like the ready state of the media for being played, and references to multiple `SourceBuffer` objects that represent the different chunks of media that make up the entire stream. MSE gives us finer-grained control over how much and how often content is fetched, and some control over memory usage details, such as when buffers are evicted. It lays the groundwork for adaptive bitrate streaming clients (such as those using DASH or HLS) to be built on its extensible API.

Creating assets that work with MSE in modern browsers is a laborious process, taking significant time, computing power, and energy. The usage of external utilities to massage the content into a suitable format is required. While browser support for the various media containers with MSE is spotty, usage of the H.264 video codec, AAC audio codec, and MP4 container format is a common baseline. MSE also provides an API for runtime detection of container and codec support.

If you do not require explicit control of video quality over time, the rate at which content is fetched, or the rate at which memory is evicted, then the {{htmlelement("video")}} and {{htmlelement("source")}} tags may well be a simple and adequate solution.

### Byte stream formats and MIME types

The MSE specification itself does not mandate support for specific media containers or codecs. Instead, the [Media Source Extensions Byte Stream Format Registry](https://w3c.github.io/mse-byte-stream-format-registry/) maps MIME types to byte stream format specifications:

| MIME type(s)               | Byte stream format                                                                                                | `codecs` parameter                                                                          |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `video/mp4`, `audio/mp4`   | [ISO BMFF (fragmented MP4)](https://w3c.github.io/mse-byte-stream-format-isobmff/)                                | Optional; typically specified (for example, `'video/mp4; codecs="avc1.42E01E, mp4a.40.2"'`) |
| `video/webm`, `audio/webm` | [WebM](https://w3c.github.io/mse-byte-stream-format-webm/)                                                        | Optional; typically specified (for example, `'video/webm; codecs="vp9, opus"'`)             |
| `audio/aac`                | [MPEG Audio (ADTS AAC frames)](https://w3c.github.io/mse-byte-stream-format-mpeg-audio/)                          | **Must not** be specified                                                                   |
| `audio/mpeg`               | [MPEG Audio (MPEG-1/2/2.5 Layer I/II/III, such as MP3)](https://w3c.github.io/mse-byte-stream-format-mpeg-audio/) | **Must not** be specified                                                                   |
| `video/mp2t`               | [MPEG-2 Transport Streams](https://w3c.github.io/mse-byte-stream-format-mp2t/)                                    | Optional (limited browser support)                                                          |

Because browser support varies across byte stream formats and codecs, test support at runtime using {{domxref("MediaSource.isTypeSupported_static", "MediaSource.isTypeSupported()")}} or {{domxref("MediaCapabilities.decodingInfo()")}} (with `type: "media-source"`) before calling {{domxref("MediaSource.addSourceBuffer()")}}.

### DASH

Dynamic Adaptive Streaming over HTTP (DASH) is a protocol for specifying how adaptive content should be fetched. It is effectively a layer built on top of MSE for building adaptive bitrate streaming clients. While there are other protocols available (such as HTTP Live Streaming (HLS)), DASH has the most platform support.

DASH moves lots of logic out of the network protocol and into the client-side application logic, using the simpler HTTP protocol to fetch files. Indeed, one can support DASH with a simple static file server, which is also great for CDNs. This is in direct contrast with previous streaming solutions that required expensive licenses for proprietary non-standard client/server protocol implementations.

The two most common use cases for DASH involve watching content "on demand" or "live." On demand allows a developer to take their time transcoding the assets into multiple resolutions of various quality.

Live profile content can introduce latency due to its transcoding and broadcasting, so DASH is not suitable for real-time communication like [WebRTC](/en-US/docs/Web/API/WebRTC_API) is. It can however support significantly more client connections than WebRTC.

There are numerous available free and open-source tools for transcoding content and preparing it for use with DASH, DASH file servers, and DASH client libraries written in JavaScript. The [DASH Adaptive Streaming for HTML video](/en-US/docs/Web/API/Media_Source_Extensions_API/DASH_Adaptive_Streaming) article provides an example of how to use DASH with MSE.

### Availability in workers

Starting with Chrome 108, MSE features are available in dedicated {{domxref("Web Workers API", "web workers", "", "nocode")}}, which allows for improved performance when manipulating {{domxref("MediaSource")}}s and {{domxref("SourceBuffer")}}s. To play back the media, the {{domxref("MediaSource.handle")}} property is used to get a reference to a {{domxref("MediaSourceHandle")}} object, a proxy for the `MediaSource` that can be transferred back to the main thread and attached to a media element via its {{domxref("HTMLMediaElement.srcObject")}} property.

See [MSE-in-Workers Demo by Matt Wolenetz](https://wolenetz.github.io/mse-in-workers-demo/mse-in-workers-demo.html) for a live example.

## Interfaces

- {{domxref("MediaSource")}}
  - : Represents a media source to be played via an {{domxref("HTMLMediaElement")}} object.
- {{domxref("MediaSourceHandle")}}
  - : A proxy for a {{domxref("MediaSource")}} that can be transferred from a dedicated worker back to the main thread and attached to a media element via its {{domxref("HTMLMediaElement.srcObject")}} property.
- {{domxref("SourceBuffer")}}
  - : Represents a chunk of media to be passed into an {{domxref("HTMLMediaElement")}} via a `MediaSource` object.
- {{domxref("SourceBufferList")}}
  - : A simple container list for multiple `SourceBuffer` objects.
- {{domxref("ManagedMediaSource")}}
  - : A {{domxref("MediaSource")}} that actively manages its memory content. Unlike a regular `MediaSource`, a `ManagedMediaSource` can evict content from its source buffers at any time for reasons such as memory or hardware limitations.
- {{domxref("ManagedSourceBuffer")}}
  - : A {{domxref("SourceBuffer")}} created by a `ManagedMediaSource`. Fires {{domxref("ManagedSourceBuffer.bufferedchange_event", "bufferedchange")}} events to notify the application when buffered ranges are modified, including when the user agent evicts content.
- {{domxref("BufferedChangeEvent")}}
  - : The event object for the {{domxref("ManagedSourceBuffer.bufferedchange_event", "bufferedchange")}} event, which contains {{domxref("TimeRanges")}} representing the added and removed buffered ranges.
- {{domxref("VideoPlaybackQuality")}}
  - : Contains information about the quality of video being played by a {{htmlelement("video")}} element, such as number of dropped or corrupted frames. Returned by the {{domxref("HTMLVideoElement.getVideoPlaybackQuality()")}} method.

### Extensions to other interfaces

- {{domxref("HTMLMediaElement.buffered")}}
  - : Returns a {{domxref("TimeRanges")}} object that indicates the ranges of the media source that the browser has buffered (if any) at the moment the `buffered` property is accessed.
- {{domxref("HTMLMediaElement.seekable")}}
  - : Returns a {{domxref('TimeRanges')}} object that contains the time ranges that the user is able to seek to, if any.
- {{domxref("HTMLMediaElement.srcObject")}}
  - : A media provider object representing the media resource to play or that has played in the current `HTMLMediaElement`, or `null` if not assigned.
- {{domxref("HTMLVideoElement.getVideoPlaybackQuality()")}}
  - : Returns a {{domxref("VideoPlaybackQuality")}} object for the currently played video.
- {{domxref("AudioTrack.sourceBuffer")}}, {{domxref("VideoTrack.sourceBuffer")}}, {{domxref("TextTrack.sourceBuffer")}}
  - : Returns the {{domxref("SourceBuffer")}} that created the track in question.

## Specifications

{{Specifications}}

## See also

- [Transcoding assets for Media Source Extensions](/en-US/docs/Web/API/Media_Source_Extensions_API/Transcoding_assets_for_MSE)
- Using MSE to create a basic streaming service (TBD)
- Using MPEG DASH to create a streaming application (TBD)
- The {{htmlelement("audio")}} and {{htmlelement("video")}} elements.
- {{domxref("HTMLMediaElement")}}, {{domxref("HTMLVideoElement")}}, {{domxref("HTMLAudioElement")}}.
