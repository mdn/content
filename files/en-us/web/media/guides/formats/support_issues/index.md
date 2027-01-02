---
title: Handling media support issues in web content
short-title: Handling unsupported media
slug: Web/Media/Guides/Formats/Support_issues
page-type: guide
sidebar: mediasidebar
---

One of the realities of working with audio and video presentation and manipulation on the web is that there are a number of media formats available, of varying degrees of popularity and with a variety of capabilities. The availability of choices is good for the user, in that they can choose the format that suits their needs best. There is a drawback, however: because there are so many to choose from, with so many different kinds of licenses and design principles involved, each web browser developer is left to its own devices when deciding which media file types and codecs to support.

To handle differences in browser support, you can offer several encodings of the same media, check format support before choosing a file in JavaScript, and provide an alternative if playback fails.

## Using poster frames

A **poster frame** is a still image that's representative of the content of a video. This may be the first frame of video; however, in many cases, the first frame is blank, or contains nothing but the logo of a business, or some other image that doesn't give the reader any context for the video's contents.

A good poster frame is one which is either a representative of the video's contents, or is an image which isn't even from the video itself but contains imagery and/or text which gives the reader a useful idea of the video's contents. In the case of an action movie, for example, the poster frame might be an iconic exemplar image from one of the film's best-known scenes.

A similar concept can be applied to still images; if an image you wish to present is very large and may take time to download (especially for slower devices or connections), you can offer a lower-resolution or alternate version that will be displayed until the full-quality version is available to be displayed.

### Poster frames for video

Set the {{HTMLElement("video")}} element's `poster` attribute to the URL of the image you want to show before playback. The poster gives users a preview while the video is loading or waiting to play.

### Progressive images

Images—whether embedded using {{HTMLElement("img")}} or {{HTMLElement("picture")}}—don't support a concept similar to poster frames. However, there are ways to present an image in low quality while it's still loading. This requires creating your images using **progressive** formats, such as progressive {{Glossary("JPEG")}} or interlaced {{Glossary("PNG")}}.

Once your image has been converted to progressive form, you can use it as usual.

```html
<img
  src="/images/staff-photo-huge-progressive.jpg"
  alt="Staff Photo, taken in January of 1972" />
```

When using a progressive image, the data is stored in such a way that the browser is able to render a low-quality representation of the image as soon as possible, then update the image as it loads—or after it's finished loading—to present it in full quality.

> [!NOTE]
> Progressive (or interlaced) images are inherently slightly larger than the non-progressive versions of the same images. Whether the interlacing will benefit your users is up to you to determine.

## Specifying multiple sources

Provide one {{HTMLElement("source")}} element per encoding, in order of preference. Give each source a `type` so the browser can skip formats it already knows it cannot play without requesting the file. If you provide child sources, omit the `src` attribute on the video element itself.

```html
<video controls preload="metadata" poster="workshop-poster.jpg">
  <source src="workshop.webm" type="video/webm" />
  <source src="workshop.mp4" type="video/mp4" />
  Your browser does not support embedded video.
</video>
<p><a href="workshop-transcript.html">Read the workshop transcript</a></p>
```

Place text alternatives outside the video element so they stay available when the browser supports the element but cannot play any of its sources. See the [video codec guide](/en-US/docs/Web/Media/Guides/Formats/Video_codecs) for guidance on choosing encodings.

## Checking compatibility in JavaScript

If your application needs to choose a source before loading it, pass its [MIME type](/en-US/docs/Web/HTTP/Guides/MIME_types) to {{domxref("HTMLMediaElement.canPlayType()")}}. Include a `codecs` parameter when you know the file's codecs. An empty string means the browser cannot play that type. The values `"maybe"` and `"probably"` still leave open the possibility that loading or decoding the actual file will fail.

For applications that use the [Media Source Extensions API](/en-US/docs/Web/API/Media_Source_Extensions_API) to append media segments, use {{domxref("MediaSource.isTypeSupported_static", "MediaSource.isTypeSupported()")}} to check support for the type you intend to pass to `addSourceBuffer()`.

## Detecting playback errors

If your application assigns a single URL to the video element's `src`, listen for the {{domxref("HTMLMediaElement.error_event", "error")}} event on the video element. Its {{domxref("HTMLMediaElement.error", "error")}} property can help you distinguish format or decoding errors from network errors. Give users an alternative instead of assuming every error means the format is unsupported.

```html
<video id="workshop-video" controls preload="metadata"></video>
<p id="workshop-status" role="status"></p>
<p><a href="workshop-transcript.html">Read the workshop transcript</a></p>
```

```js
const video = document.querySelector("#workshop-video");
const status = document.querySelector("#workshop-status");

video.addEventListener("error", () => {
  status.textContent =
    "The video could not be loaded. You can read the transcript below.";
});

video.src = "workshop.mp4";
```

When you use child `<source>` elements, listen on the individual source elements to diagnose failed candidates. One failed candidate does not mean the video is unavailable, because the browser can try the next source.
