---
title: "CSSUnparsedValue: values() method"
short-title: values()
slug: Web/API/CSSUnparsedValue/values
page-type: web-api-instance-method
browser-compat: api.CSSUnparsedValue.values
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`values()`** method of the {{domxref("CSSUnparsedValue")}} interface returns a new _array iterator_ that yields each item in the object.

## Syntax

```js-nolint
values()
```

### Parameters

None.

### Return value

A new [iterable iterator object](/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator).
Each value is either a string or a {{domxref("CSSVariableReferenceValue")}}.

## Examples

### Iterating over values

This example creates a `CSSUnparsedValue` for `10px var(--gap)`, then logs each item.

```js
const value = new CSSUnparsedValue([
  "10px ",
  new CSSVariableReferenceValue("--gap"),
]);

for (const item of value.values()) {
  console.log(item);
}
// "10px "
// CSSVariableReferenceValue {variable: "--gap", fallback: null}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using CSS custom properties (variables)](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
