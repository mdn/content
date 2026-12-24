---
title: "CSSVariableReferenceValue: variable property"
short-title: variable
slug: Web/API/CSSVariableReferenceValue/variable
page-type: web-api-instance-property
browser-compat: api.CSSVariableReferenceValue.variable
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`variable`** property of the {{domxref("CSSVariableReferenceValue")}} interface represents the name of the [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*) that a {{cssxref("var", "var()")}} function refers to.

## Value

A string that starts with two dashes (`--`), such as `"--main-color"`.

### Exceptions

- {{jsxref("TypeError")}}
  - : The property is set to a string that doesn't start with two dashes (`--`).

## Examples

### Reading and setting the custom property name

This example creates a `CSSVariableReferenceValue`, logs the name of its custom property, and then changes it.

```js
const variableRef = new CSSVariableReferenceValue("--main-color");

console.log(variableRef.variable); // "--main-color"

variableRef.variable = "--other-color";

console.log(variableRef.variable); // "--other-color"
```

The object now represents `var(--other-color)` instead of `var(--main-color)`.
If you've already used the object to set a CSS property, that property doesn't change until you set it again.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using CSS custom properties (variables)](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
