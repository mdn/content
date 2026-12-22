---
title: "HTMLAreaElement: hreflang property"
short-title: hreflang
slug: Web/API/HTMLAreaElement/hreflang
page-type: web-api-instance-property
status:
  - experimental
browser-compat: api.HTMLAreaElement.hreflang
---

{{APIRef("HTML DOM")}}{{SeeCompatTable}}

The **`hreflang`** property of the {{domxref("HTMLAreaElement")}} interface is a string representing the language of the linked resource. It reflects the [`hreflang`](/en-US/docs/Web/HTML/Reference/Elements/area#hreflang) attribute of the {{HTMLElement("area")}} element, and returns an empty string (`""`) if the attribute is not set.

The value should be a valid {{Glossary("BCP 47 language tag")}}. It is purely advisory: browsers and search engines may use it as a hint, and browsers determine the fetched resource's language from information associated with the resource itself (such as HTTP headers) rather than this attribute.

## Value

A string containing a BCP 47 language tag, or `""` if the `hreflang` attribute is absent.

## Examples

```html
<map name="example-map">
  <area
    id="exampleArea"
    shape="rect"
    coords="0,0,100,100"
    href="https://example.com"
    hreflang="en-US"
    alt="Example area" />
</map>
```

```js
const area = document.getElementById("exampleArea");
console.log(area.hreflang); // "en-US"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("HTMLAnchorElement.hreflang")}}
- {{domxref("HTMLLinkElement.hreflang")}}
