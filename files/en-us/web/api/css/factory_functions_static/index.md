---
title: CSS numeric factory functions
slug: Web/API/CSS/factory_functions_static
page-type: web-api-static-method
browser-compat: api.CSS
spec-urls: https://drafts.css-houdini.org/css-typed-om/#numeric-factory
---

{{APIRef("CSSOM")}}

The **CSS numeric factory functions** are static methods of the {{domxref("CSS")}} interface that return a {{domxref("CSSUnitValue")}}.

The method that you call sets the unit, and the number that you pass sets the value.
For example, `CSS.em(3)` returns a `CSSUnitValue` that represents `3em`.
This is the same as using the {{domxref("CSSUnitValue.CSSUnitValue", "CSSUnitValue()")}} constructor: `new CSSUnitValue(3, "em")`.

## Syntax

```js-nolint
CSS.number(number)
CSS.percent(number)

// <length>, relative to the element's font
CSS.cap(number)
CSS.ch(number)
CSS.em(number)
CSS.ex(number)
CSS.ic(number)
CSS.lh(number)

// <length>, relative to the root element's font
CSS.rcap(number)
CSS.rch(number)
CSS.rem(number)
CSS.rex(number)
CSS.ric(number)
CSS.rlh(number)

// <length>, relative to the viewport
CSS.vw(number)
CSS.vh(number)
CSS.vi(number)
CSS.vb(number)
CSS.vmin(number)
CSS.vmax(number)

// <length>, relative to the small viewport
CSS.svw(number)
CSS.svh(number)
CSS.svi(number)
CSS.svb(number)
CSS.svmin(number)
CSS.svmax(number)

// <length>, relative to the large viewport
CSS.lvw(number)
CSS.lvh(number)
CSS.lvi(number)
CSS.lvb(number)
CSS.lvmin(number)
CSS.lvmax(number)

// <length>, relative to the dynamic viewport
CSS.dvw(number)
CSS.dvh(number)
CSS.dvi(number)
CSS.dvb(number)
CSS.dvmin(number)
CSS.dvmax(number)

// <length>, relative to a query container
CSS.cqw(number)
CSS.cqh(number)
CSS.cqi(number)
CSS.cqb(number)
CSS.cqmin(number)
CSS.cqmax(number)

// <length>, absolute
CSS.cm(number)
CSS.mm(number)
CSS.Q(number)
CSS.in(number)
CSS.pt(number)
CSS.pc(number)
CSS.px(number)

// <angle>
CSS.deg(number)
CSS.grad(number)
CSS.rad(number)
CSS.turn(number)

// <time>
CSS.s(number)
CSS.ms(number)

// <frequency>
CSS.Hz(number)
CSS.kHz(number)

// <resolution>
CSS.dpi(number)
CSS.dpcm(number)
CSS.dppx(number)

// <flex>
CSS.fr(number)
```

### Parameters

- `number`
  - : The number part of the CSS value, such as the `42` in `42px`.

### Return value

A {{domxref("CSSUnitValue")}} object.
Its {{domxref("CSSUnitValue.unit", "unit")}} is the name of the method in lowercase.
For example, the unit is `"khz"` for `CSS.kHz()`, and `"percent"` for `CSS.percent()`.

### Exceptions

- {{jsxref("TypeError")}}
  - : The `number` isn't a finite number.

## Examples

### Creating a length relative to the viewport

This example creates a length with `CSS.vmax()`, then logs its number and unit.

```js
const height = CSS.vmax(50);

console.log(height); // CSSUnitValue {value: 50, unit: "vmax"}
console.log(height.value); // 50
console.log(height.unit); // "vmax"
```

### Setting the top margin of an element

This example uses `CSS.px()` to set the top margin of an element, then reads the margin back.

```js
const box = document.createElement("div");
box.attributeStyleMap.set("margin-top", CSS.px(40));

const topMargin = box.attributeStyleMap.get("margin-top");
console.log(topMargin.value); // 40
console.log(topMargin.unit); // "px"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Numeric data types](/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
