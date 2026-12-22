---
title: "CSSVariableReferenceValue: fallback property"
short-title: fallback
slug: Web/API/CSSVariableReferenceValue/fallback
page-type: web-api-instance-property
browser-compat: api.CSSVariableReferenceValue.fallback
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`fallback`** read-only property of the {{domxref("CSSVariableReferenceValue")}} interface returns the fallback value of a {{cssxref("var", "var()")}} function.
This is the value to use if the [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*) isn't available, usually because it hasn't been set.

## Value

A {{domxref("CSSUnparsedValue")}}, or `null` if the `var()` function has no fallback.

## Examples

### Reading a fallback that contains another variable reference

This example creates a `CSSVariableReferenceValue` whose fallback is another `CSSVariableReferenceValue`, then logs the details of the fallback.

```js
const innerRef = new CSSVariableReferenceValue("--other-color");
const fallback = new CSSUnparsedValue([innerRef]);
const variableRef = new CSSVariableReferenceValue("--main-color", fallback);

console.log(variableRef.fallback.length); // 1
console.log(variableRef.fallback[0].variable); // "--other-color"
console.log(variableRef.fallback[0].fallback); // null
```

The outer object represents `var(--main-color, var(--other-color))`.
The inner `var()` function has no fallback, so the last line logs `null`.
Check for `null` before you read the items of a fallback, because trying to read an item of `null` throws an error.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using CSS custom properties (variables)](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
