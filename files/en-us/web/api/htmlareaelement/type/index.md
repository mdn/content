---
title: "HTMLAreaElement: type property"
short-title: type
slug: Web/API/HTMLAreaElement/type
page-type: web-api-instance-property
browser-compat: api.HTMLAreaElement.type
---

{{ApiRef("HTML DOM")}}

The **`type`** property of the {{domxref("HTMLAreaElement")}} interface is a string that indicates the MIME type of the linked resource.

It reflects the [`type`](/en-US/docs/Web/HTML/Reference/Elements/area#type) attribute of the {{HTMLElement("area")}} element.

This information is a hint for scripts and other tools. Browsers do not use it to determine the actual type of the linked resource.

Only set the `type` attribute if the `<area>` element also has an [`href`](/en-US/docs/Web/HTML/Reference/Elements/area#href) attribute.

## Value

A string containing the MIME type, or the empty string (`""`) if the attribute is not specified.

## Example

```html
<map name="example-map">
  <area
    id="example-area"
    href="https://example.com"
    type="application/pdf"
    alt="Example PDF link" />
</map>
```

```js
const area = document.getElementById("example-area");

console.log(area.type); // "application/pdf"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("HTMLAnchorElement.type")}}
- {{HTMLElement("area")}}
