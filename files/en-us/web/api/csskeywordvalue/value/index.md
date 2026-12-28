---
title: "CSSKeywordValue: value property"
short-title: value
slug: Web/API/CSSKeywordValue/value
page-type: web-api-instance-property
browser-compat: api.CSSKeywordValue.value
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`value`** property of the {{domxref("CSSKeywordValue")}} interface represents the keyword or other identifier as a string.

## Value

A string.

### Exceptions

- {{jsxref("TypeError")}}
  - : The property is set to an empty string.

## Examples

### Changing a keyword

This example uses a `CSSKeywordValue` to set the {{cssxref("display")}} property of an element and then changes the object's `value`.

```js
const box = document.createElement("div");
const display = new CSSKeywordValue("flex");
box.attributeStyleMap.set("display", display);
console.log(display.value); // "flex"

display.value = "grid";
console.log(box.style.display); // "flex"

box.attributeStyleMap.set("display", display);
console.log(box.style.display); // "grid"
```

Changing `value` updates the object but not the element.
To change the element's style, the code has to call {{domxref("StylePropertyMap.set()", "set()")}} again.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
