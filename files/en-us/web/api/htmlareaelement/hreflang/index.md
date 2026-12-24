---
title: "HTMLAreaElement: hreflang property"
short-title: hreflang
slug: Web/API/HTMLAreaElement/hreflang
page-type: web-api-instance-property
browser-compat: api.HTMLAreaElement.hreflang
---

{{ApiRef("HTML DOM")}}

The **`hreflang`** property of the {{domxref("HTMLAreaElement")}} interface is a string that indicates the language of the linked resource, expressed as a {{glossary("BCP 47 language tag")}}.

It reflects the [`hreflang`](/en-US/docs/Web/HTML/Reference/Elements/area#hreflang) attribute of the {{HTMLElement("area")}} element.

The value is only a hint, and browsers don't act on it. Scripts and other tools can read it to tell readers what language the linked resource is in.

Only set the `hreflang` attribute if the `<area>` element also has an [`href`](/en-US/docs/Web/HTML/Reference/Elements/area#href) attribute.

## Value

A string containing a language tag, or the empty string (`""`) if the attribute is not specified.

## Examples

### Reading the language of an area's link

This example reads the `hreflang` property of an `<area>` element that links to a page in Indian English.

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
