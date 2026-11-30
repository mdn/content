---
title: "HTMLAreaElement: type property"
short-title: type
slug: Web/API/HTMLAreaElement/type
page-type: web-api-instance-property
browser-compat: api.HTMLAreaElement.type
---

{{ApiRef("HTML DOM")}}

The **`type`** property of the {{domxref("HTMLAreaElement")}} interface reflects the [`type`](/en-US/docs/Web/HTML/Reference/Elements/area#type) attribute of the {{htmlelement("area")}} element. Its value must be a valid MIME type, such as `text/html`.

This value is only a hint about the linked resource's type. Browsers do not have to rely on it when determining the actual type of the fetched resource.

Do not include this attribute unless the `<area>` element also has an [`href`](/en-US/docs/Web/HTML/Reference/Elements/area#href) attribute.

Value
-----

A string containing the MIME type, or the empty string (`""`) if the attribute is not specified.

Examples
--------

**Reading the `type` property**

```html
<map name="example-map">
  <area
    id="example-area"
    href="https://example.com"
    type="text/html"
    alt="Example link" />
</map>
```

```js
const area = document.getElementById("example-area");

console.log(area.type); // "text/html"
```

Specifications
--------------

{{Specifications}}

Browser compatibility
---------------------

{{Compat}}

See also
--------

- {{domxref("HTMLAnchorElement.type")}}
- {{HTMLElement("area")}}
