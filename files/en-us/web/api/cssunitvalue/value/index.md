---
title: "CSSUnitValue: value property"
short-title: value
slug: Web/API/CSSUnitValue/value
page-type: web-api-instance-property
browser-compat: api.CSSUnitValue.value
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`value`** property of the {{domxref("CSSUnitValue")}} interface represents the number part of the CSS value.
For example, this is `42` for `42px`.

## Value

A number.

### Exceptions

- {{jsxref("TypeError")}}
  - : The property is set to a value that isn't a finite number.

## Examples

### Changing the number

This example uses a `CSSUnitValue` to set the {{cssxref("width")}} of an element and then changes the object's `value`.

```js
const box = document.createElement("div");
const width = CSS.px(100);
box.attributeStyleMap.set("width", width);
console.log(width.value); // 100

width.value = 150;
console.log(width.toString()); // "150px"
console.log(box.style.width); // "100px"

box.attributeStyleMap.set("width", width);
console.log(box.style.width); // "150px"
```

Changing `value` updates the object but not the element.
To change the element's width, the code has to call {{domxref("StylePropertyMap.set()", "set()")}} again.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Numeric data types](/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
