---
title: "CSSVariableReferenceValue: CSSVariableReferenceValue() constructor"
short-title: CSSVariableReferenceValue()
slug: Web/API/CSSVariableReferenceValue/CSSVariableReferenceValue
page-type: web-api-constructor
browser-compat: api.CSSVariableReferenceValue.CSSVariableReferenceValue
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`CSSVariableReferenceValue()`** constructor creates a new {{domxref("CSSVariableReferenceValue")}} object, which represents a {{cssxref("var", "var()")}} function in a CSS property value.

## Syntax

```js-nolint
new CSSVariableReferenceValue(variable)
new CSSVariableReferenceValue(variable, fallback)
```

### Parameters

- `variable`
  - : A string containing the name of a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*), including the two dashes (`--`) at the start.
- `fallback` {{optional_inline}}
  - : A {{domxref("CSSUnparsedValue")}} containing the value to use if the custom property isn't available.
    The default is `null`, which means there's no fallback.

### Return value

A new {{domxref("CSSVariableReferenceValue")}} object.

### Exceptions

- {{jsxref("TypeError")}}
  - : The value passed for `variable` doesn't start with two dashes (`--`), or the value passed for `fallback` isn't a {{domxref("CSSUnparsedValue")}} or `null`.

## Examples

### Creating a variable reference without a fallback

This example creates a `CSSVariableReferenceValue` from just the name of a custom property, then logs its properties.

```js
const variableRef = new CSSVariableReferenceValue("--main-color");

console.log(variableRef.variable); // "--main-color"
console.log(variableRef.fallback); // null
```

The new object represents `var(--main-color)`.

### Creating a variable reference with a fallback

This example creates a `CSSVariableReferenceValue` with a fallback of `blue`, then logs its properties.

```js
const fallback = new CSSUnparsedValue(["blue"]);
const variableRef = new CSSVariableReferenceValue("--main-color", fallback);

console.log(variableRef.variable); // "--main-color"
console.log(variableRef.fallback[0]); // "blue"
```

The new object represents `var(--main-color, blue)`.
The fallback is a {{domxref("CSSUnparsedValue")}}, so its text is passed as an item in an array.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using CSS custom properties (variables)](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
