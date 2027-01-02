---
title: "CSSUnitValue: unit property"
short-title: unit
slug: Web/API/CSSUnitValue/unit
page-type: web-api-instance-property
browser-compat: api.CSSUnitValue.unit
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`unit`** read-only property of the {{domxref("CSSUnitValue")}} interface returns the unit part of the CSS value.
For example, this is `"px"` for `42px`.

## Value

A string that contains the name of a [CSS unit](/en-US/docs/Web/CSS/Guides/Values_and_units#units), such as `"px"` or `"em"`, or one of the following:

- `"number"`
  - : The value is a number without a unit, such as `1.5`.
- `"percent"`
  - : The value is a percentage, such as `50%`.

## Description

You can't change the unit of an existing object.
To convert a value to a different unit, use {{domxref("CSSNumericValue.to()")}}, which returns a new `CSSUnitValue`.
This conversion only works for units that have a fixed relationship to each other, such as inches and pixels.

## Examples

### Reading the unit

This example logs the `unit` of a length, a percentage, and a number without a unit.

```js
console.log(CSS.px(42).unit); // "px"
console.log(CSS.percent(50).unit); // "percent"
console.log(CSS.number(1.5).unit); // "number"
```

### Converting to a different unit

This example converts a length from inches to pixels, then shows that the original object hasn't changed.

```js
const inches = CSS.in(1);
const pixels = inches.to("px");

console.log(pixels.value); // 96
console.log(pixels.unit); // "px"
console.log(inches.unit); // "in"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Numeric data types](/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
