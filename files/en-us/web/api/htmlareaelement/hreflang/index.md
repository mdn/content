---
title: "HTMLAreaElement: hreflang property"
short-title: hreflang
slug: Web/API/HTMLAreaElement/hreflang
page-type: web-api-instance-property
browser-compat: api.HTMLAreaElement.hreflang
---

{{ApiRef("HTML DOM")}}

The **`hreflang`** property of the {{domxref("HTMLAreaElement")}} interface reflects the [`hreflang`](/en-US/docs/Web/HTML/Reference/Elements/area#hreflang) attribute of the {{htmlelement("area")}} element. Its value must be a valid {{glossary("BCP 47 language tag")}}, such as `en` or `en-IN`.

This value is only a hint about the language of the linked resource. Browsers do not have to rely on it and can use information associated with the resource itself, such as HTTP headers, to determine its language.

Do not include this attribute unless the `<area>` element also has an [`href`](/en-US/docs/Web/HTML/Reference/Elements/area#href) attribute.

Value
-----

A string containing a language tag, or the empty string (`""`) if the attribute is not specified.

Examples
--------

**Reading the `hreflang` property**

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

Specifications
--------------

{{Specifications}}

Browser compatibility
---------------------

{{Compat}}

See also
--------

- {{domxref("HTMLAnchorElement.hreflang")}}
- {{HTMLElement("area")}}
