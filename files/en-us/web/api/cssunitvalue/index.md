---
title: CSSUnitValue
slug: Web/API/CSSUnitValue
page-type: web-api-interface
browser-compat: api.CSSUnitValue
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`CSSUnitValue`** interface of the [CSS Typed Object Model API](/en-US/docs/Web/API/CSS_Typed_OM_API) represents a numeric CSS value that has a single [unit](/en-US/docs/Web/CSS/Guides/Values_and_units#units), such as `42px`.
It also represents percentages, such as `50%`, and numbers without a unit, such as `1.5`.

{{InheritanceDiagram}}

## Constructor

- {{domxref("CSSUnitValue.CSSUnitValue", "CSSUnitValue()")}}
  - : Creates a new `CSSUnitValue` object.

## Instance properties

- {{domxref("CSSUnitValue.value")}}
  - : Represents the number part of the CSS value.
    For example, this is `42` for `42px`.
- {{domxref("CSSUnitValue.unit")}} {{ReadOnlyInline}}
  - : Returns the unit part of the CSS value.
    For example, this is `"px"` for `42px`.

## Static methods

_Also inherits methods from its parent interface, {{DOMxRef("CSSNumericValue")}}._

## Instance methods

_Also inherits methods from its parent interface, {{DOMxRef("CSSNumericValue")}}._

## Description

A `CSSUnitValue` holds the two parts of a numeric value: a number and a unit.
Percentages and numbers without a unit are also represented in this way, with a special name in place of the unit:

- `42px` has a `value` of `42` and a `unit` of `"px"`.
- `50%` has a `value` of `50` and a `unit` of `"percent"`.
- `1.5` has a `value` of `1.5` and a `unit` of `"number"`.

You can get a `CSSUnitValue` in the following ways:

- Call a [CSS numeric factory function](/en-US/docs/Web/API/CSS/factory_functions_static), such as `CSS.px(42)`.
- Use the {{domxref("CSSUnitValue.CSSUnitValue", "CSSUnitValue()")}} constructor, which is useful if the unit is stored in a variable.
- Parse a string, such as `"42px"`, with {{domxref("CSSNumericValue/parse_static", "CSSNumericValue.parse()")}}.
- Read a property that has a value such as `42px` from an element's {{domxref("HTMLElement.attributeStyleMap", "attributeStyleMap")}} or from the map returned by {{domxref("Element.computedStyleMap", "computedStyleMap()")}}.

To set a CSS property using a `CSSUnitValue`, pass it to {{domxref("StylePropertyMap.set()")}}.
If you change the object later, the CSS property doesn't change until you call `set()` again.

`CSSUnitValue` inherits methods for doing calculations, such as {{domxref("CSSNumericValue.add()", "add()")}}, from {{domxref("CSSNumericValue")}}.
Depending on the method and the values, the result is either another `CSSUnitValue` or a type of {{domxref("CSSMathValue")}}, such as {{domxref("CSSMathSum")}}, which represents a calculation.

## Examples

### Changing a value

This example creates a `CSSUnitValue`, logs its properties, and then changes its number.

```js
const width = new CSSUnitValue(42, "px");

console.log(width.value); // 42
console.log(width.unit); // "px"

width.value = 50;
console.log(width.toString()); // "50px"
```

### Setting an element's style

This example uses a `CSSUnitValue` to set the {{cssxref("width")}} of an element and then doubles the width.

```js
const box = document.createElement("div");
box.attributeStyleMap.set("width", new CSSUnitValue(100, "px"));

const width = box.attributeStyleMap.get("width");
width.value *= 2;
box.attributeStyleMap.set("width", width);

console.log(box.style.width); // "200px"
```

The value that's read from the element is already split into a number and a unit, so the code can double the number without parsing a string.

### Adding values

This example shows how the type of the result depends on the units of the values that you add.

First, we add `5px` and `3px`.
The units are the same, so the browser can add the numbers, and the result is another `CSSUnitValue`.

```js
const sameUnit = CSS.px(5).add(CSS.px(3));

console.log(sameUnit.constructor.name); // "CSSUnitValue"
console.log(sameUnit.toString()); // "8px"
```

Next, we add `5px` and `3em`.
The units are different, and `add()` doesn't convert units, so it can't add the numbers.
Instead, the result is a {{domxref("CSSMathSum")}}, which keeps both values.

```js
const differentUnits = CSS.px(5).add(CSS.em(3));

console.log(differentUnits.constructor.name); // "CSSMathSum"
console.log(differentUnits.toString()); // "calc(5px + 3em)"
console.log(differentUnits.values[0].toString()); // "5px"
console.log(differentUnits.values[1].toString()); // "3em"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Numeric data types](/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
