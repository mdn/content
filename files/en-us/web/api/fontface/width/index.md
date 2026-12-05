---
title: "FontFace: width property"
short-title: width
slug: Web/API/FontFace/width
page-type: web-api-instance-property
browser-compat: api.FontFace.width
---

{{APIRef("CSS Font Loading API")}}{{AvailableInWorkers}}

The **`width`** property of the {{domxref("FontFace")}} interface retrieves or sets a width value, which specifies whether the font is using a normal, condensed, or expanded face.

> [!NOTE]
> This property is equivalent to the {{cssxref("@font-face/font-width", "font-width")}} descriptor, which is the modern replacement for the {{cssxref("@font-face/font-stretch", "font-stretch")}} descriptor.

## Value

A string containing a descriptor as it would be defined in a style sheet's `@font-face` rule.

## Examples

### Feature-detecting `width` and falling back to `stretch`

This example reads the width value of a `FontFace` using `width` where it is supported, and falling back to the older `stretch` property otherwise.

#### HTML

We provide a {{htmlelement("p")}} element to log results into:

```html live-sample___feature-detect
<p id="log"></p>
```

#### JavaScript

We use a ternary operator to detect whether `width` is supported, returning the string `"width"` if so, and `"stretch"` otherwise. We using the string as a key, constructing a sample `FontFace` with that key set to a width value, and outputting the key and its value to the `<p>` so you can see what's supported.

```js live-sample___feature-detect
const log = document.querySelector("#log");

const widthKey = "width" in FontFace.prototype ? "width" : "stretch";

const face = new FontFace("MyVariable", "url(my-variable.woff2)", {
  [widthKey]: "75% 125%",
});

log.textContent = `Using FontFace.${widthKey}: ${face[widthKey]}`;
```

#### Result

{{EmbedLiveSample("feature-detect", "100%", "60")}}

In a browser that supports `width`, the output is `Using FontFace.width: 75% 125%`. In a browser that only supports stretch, the output is `Using FontFace.stretch: 75% 125%`.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
