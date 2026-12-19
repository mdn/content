---
title: "HTMLAreaElement: hreflang property"
short-title: hreflang
slug: Web/API/HTMLAreaElement/hreflang
page-type: web-api-instance-property
browser-compat: api.HTMLAreaElement.hreflang
---

{{ApiRef("HTML DOM")}}

The **`hreflang`** property of the {{domxref("HTMLAreaElement")}} interface is a string that indicates the natural language of the linked resource, expressed as a {{glossary("BCP 47 language tag")}}.

It reflects the [`hreflang`](/en-US/docs/Web/HTML/Reference/Elements/area#hreflang) attribute of the {{HTMLElement("area")}} element.

This information is a hint for scripts and other tools that provide language information to readers. Browsers do not use it to determine the language of the linked resource.

Only set the `hreflang` attribute if the `<area>` element also has an [`href`](/en-US/docs/Web/HTML/Reference/Elements/area#href) attribute.

## Value

A string containing a language tag, or the empty string (`""`) if the attribute is not specified.

## Example

```html
<map name="example-map">
  <area
    id="example-area"
    href="https://example.com"
    hreflang="en-IN"
    alt="Example link" />
</map>
```

```js
const area = document.getElementById("example-area");

console.log(area.hreflang); // "en-IN"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("HTMLAnchorElement.hreflang")}}
- {{HTMLElement("area")}}
