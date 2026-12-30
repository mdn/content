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

The **`hreflang`** property of the {{domxref("HTMLAreaElement")}} interface gets and sets the language of the linked resource. It reflects the `hreflang` attribute of the {{htmlelement("area")}} element.

Web browsers and search engines may use this information to understand the language of the linked content better, but they are not required to follow it. The value provided for the `hreflang` attribute adheres to the {{glossary("BCP 47 language tag")}} format. If not, it is ignored.

## Value

A string containing a {{glossary("BCP 47 language tag")}}, or the empty string (`""`) if there is no `hreflang` attribute.

## Examples

### Accessing the hreflang value via JavaScript

This examples shows how to retrieve the `hreflang` value from an `<area>` element using JavaScript.

```html
<map name="example-map">
  <area
    id="example-area"
    shape="rect"
    coords="0,0,100,100"
    href="https://example.com"
    hreflang="en-IN"
    alt="Example area" />
</map>
```

```js
const areaElement = document.getElementById("example-area");
console.log(areaElement.hreflang); // en-IN
```

### Setting the hreflang value via JavaScript

You can also set the hreflang attribute to a new value:

```js
areaElement.hreflang = "fr";
console.log(areaElement.hreflang); // fr
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("HTMLAnchorElement.hreflang")}} property
- {{domxref("HTMLLinkElement.hreflang")}} property
- {{HTMLElement("area")}}

