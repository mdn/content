---
title: "CSSUnitValue: CSSUnitValue() constructor"
short-title: CSSUnitValue()
slug: Web/API/CSSUnitValue/CSSUnitValue
page-type: web-api-constructor
browser-compat: api.CSSUnitValue.CSSUnitValue
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`CSSUnitValue()`** constructor creates a new {{domxref("CSSUnitValue")}} object, which represents a numeric CSS value that has a single unit, such as `42px`.
It can also represent a percentage, such as `50%`, or a number without a unit, such as `1.5`.

## Syntax

```js-nolint
new CSSUnitValue(value, unit)
```

### Parameters

- `value`
  - : A number, such as `42`, that is the number part of the CSS value.
- `unit`
  - : A string that represents the unit part of the CSS value.
    This can be the name of any [CSS unit](/en-US/docs/Web/CSS/Guides/Values_and_units#units), such as `"px"`, or one of the following:
    - `"number"`
      - : The value is a number without a unit, such as `1.5`.
    - `"percent"`
      - : The value is a percentage, such as `50%`.

### Return value

A new {{domxref("CSSUnitValue")}} object.

### Exceptions

- {{jsxref("TypeError")}}
  - : The `value` isn't a finite number, or the `unit` isn't `"number"`, `"percent"`, or the name of a CSS unit.

## Examples

### Creating values with different units

This example creates a length, a percentage, and a number without a unit, then logs their string forms.

```js
const length = new CSSUnitValue(42, "px");
console.log(length.toString()); // "42px"

const percentage = new CSSUnitValue(50, "percent");
console.log(percentage.toString()); // "50%"

const number = new CSSUnitValue(1.5, "number");
console.log(number.toString()); // "1.5"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [CSS numeric factory functions](/en-US/docs/Web/API/CSS/factory_functions_static)
- [Numeric data types](/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
