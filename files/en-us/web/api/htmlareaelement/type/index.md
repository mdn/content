---
title: "HTMLAreaElement: type property"
short-title: type
slug: Web/API/HTMLAreaElement/type
page-type: web-api-instance-property
status:
  - experimental
browser-compat: api.HTMLAreaElement.type
---

{{APIRef("HTML DOM")}}{{SeeCompatTable}}

The **`type`** property of the {{domxref("HTMLAreaElement")}} interface is a string that indicates the {{glossary("MIME type")}} of the linked resource.

It reflects the `type` attribute of the {{htmlelement("area")}} element.

## Value

A string.

## Examples

```html
<map name="example-map">
  <area
    id="exampleArea"
    shape="rect"
    coords="0,0,100,100"
    href="https://example.com"
    type="text/html"
    alt="Example area" />
</map>
```

```js
const areaElement = document.getElementById("exampleArea");
console.log(areaElement.type); // Output: "text/html"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("HTMLAnchorElement.type")}} property
- {{domxref("HTMLLinkElement.type")}} property
