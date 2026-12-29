---
title: "CSSUnparsedValue: length property"
short-title: length
slug: Web/API/CSSUnparsedValue/length
page-type: web-api-instance-property
browser-compat: api.CSSUnparsedValue.length
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`length`** read-only property of the {{domxref("CSSUnparsedValue")}} interface returns the number of items in the object.

## Value

A non-negative integer.

## Examples

### Getting the number of items

This example creates a `CSSUnparsedValue` for `10px var(--gap)`, then logs its length.

```js
const value = new CSSUnparsedValue([
  "10px ",
  new CSSVariableReferenceValue("--gap"),
]);

console.log(value.length); // 2
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using CSS custom properties (variables)](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
