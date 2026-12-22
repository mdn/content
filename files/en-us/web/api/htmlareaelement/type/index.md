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

The **`type`** property of the {{domxref("HTMLAreaElement")}} interface is a string representing the {{Glossary("MIME type")}} of the linked resource. It reflects the [`type`](/en-US/docs/Web/HTML/Reference/Elements/area#type) attribute of the {{HTMLElement("area")}} element.

The value is purely advisory. Browsers determine the fetched resource's type from the resource itself (for example, its HTTP {{HTTPHeader("Content-Type")}} header) rather than this attribute.

## Value

A string containing a MIME type, or `""` if the `type` attribute is absent.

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
const area = document.getElementById("exampleArea");
console.log(area.type); // "text/html"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("HTMLAnchorElement.type")}}
- {{domxref("HTMLLinkElement.type")}}
- {{domxref("HTMLSourceElement.type")}}
- {{domxref("HTMLEmbedElement.type")}}
