---
title: "SourceBuffer: mode property"
short-title: mode
slug: Web/API/SourceBuffer/mode
page-type: web-api-instance-property
browser-compat: api.SourceBuffer.mode
---

{{APIRef("Media Source Extensions")}}{{AvailableInWorkers("window_and_dedicated")}}

The **`mode`** property of the {{domxref("SourceBuffer")}}
interface controls whether media segments can be appended to the
`SourceBuffer` in any order, or in a strict sequence.

The two available values are:

- `segments`: The media segment timestamps determine the order in which the
  segments are played. The segments can be appended to the `SourceBuffer` in
  any order.
- `sequence`: The order in which the segments are appended to the
  `SourceBuffer` determines the order in which they are played. Segment
  timestamps are generated automatically for the segments that observe this order.

The mode value is initially set when the `SourceBuffer` is created using {{domxref("MediaSource.addSourceBuffer()")}}.
It depends on the [byte stream format](/en-US/docs/Web/API/Media_Source_Extensions_API#byte_stream_formats) of the media: it is `sequence` for formats in which the browser generates the timestamps (`audio/mpeg` and `audio/aac`), and `segments` for all other formats.

For formats in which the browser generates the timestamps, the value can't be changed to `segments`.
You can, however, change the value from `segments` to `sequence`.
Segments appended after the change play in the order in which they are appended, and new timestamps are generated to reflect this order.

This property cannot be changed during while the `SourceBuffer` is
processing either an {{domxref("SourceBuffer.appendBuffer","appendBuffer()")}} or
{{domxref("SourceBuffer.remove","remove()")}} call.

## Value

A string.

### Exceptions

The following exceptions may be thrown when setting a new value for this property:

- `InvalidStateError` {{domxref("DOMException")}}
  - : Thrown if the {{domxref("SourceBuffer")}} object is being updated (i.e.,
    its {{domxref("SourceBuffer.updating")}} property is
    currently `true`), the last media segment appended to this
    `SourceBuffer` is incomplete, or this
    `SourceBuffer` has been removed from the
    {{domxref("MediaSource")}}.
- {{jsxref("TypeError")}}
  - : Thrown if an attempt was made to set the value to `segments` for a [byte stream format](/en-US/docs/Web/API/Media_Source_Extensions_API#byte_stream_formats) in which the browser generates the timestamps, such as `audio/mpeg` or `audio/aac`.

## Examples

This snippet sets the `sourceBuffer` mode to `'sequence'` if it
is currently set to `'segments'`, thus setting the play order to the sequence
in which media segments are appended.

```js
const curMode = sourceBuffer.mode;
if (curMode === "segments") {
  sourceBuffer.mode = "sequence";
}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("MediaSource")}}
- {{domxref("SourceBufferList")}}
