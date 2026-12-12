---
title: "HTMLImageElement: naturalWidth property"
short-title: naturalWidth
slug: Web/API/HTMLImageElement/naturalWidth
page-type: web-api-instance-property
browser-compat: api.HTMLImageElement.naturalWidth
---

{{APIRef("HTML DOM")}}

The read-only **`naturalWidth`** property of the {{domxref("HTMLImageElement")}} interface returns the intrinsic (natural), density-corrected width of the image in {{Glossary("CSS pixel", "CSS pixels")}}.

This is the width the image is if drawn with nothing constraining its width; if you neither specify a width for the image nor place the image inside a container that limits or expressly specifies the image width, it will be rendered this wide.

> [!NOTE]
> Browsers can modify an image before pushing it to the renderer. For example, Chrome [degrades the resolution of images on low-end devices](https://crbug.com/1187043#c7). In such cases, `naturalWidth` will consider the width of the image modified by such browser interventions as the natural width, and returns this value.

## Value

An integer value indicating the intrinsic width of the image, in CSS pixels. This is the width at which the image is naturally drawn when no constraint or specific value is established for the image. The correction uses the density of the selected image source, not the device pixel ratio directly. For example, an 800-pixel-wide image selected from `srcset` with a `2x` descriptor has a natural width of 400 CSS pixels. Changing the rendered width with CSS does not change `naturalWidth` for the same source. See the [responsive images guide](/en-US/docs/Web/HTML/Guides/Responsive_images#resolution_switching_different_sizes) for how `srcset` width descriptors and `sizes` affect the source density.

If the intrinsic width is not available—either because the image does not specify an intrinsic width or because the image data is not available in order to obtain this information, `naturalWidth` returns 0.

## Examples

See [`HTMLImageElement.naturalHeight`](/en-US/docs/Web/API/HTMLImageElement/naturalHeight#examples) for example code that displays an image in both its natural "density-adjusted" size, and in its rendered size as altered by the page's CSS and other factors.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("HTMLImageElement.width")}}
- {{domxref("HTMLImageElement.naturalHeight")}}
