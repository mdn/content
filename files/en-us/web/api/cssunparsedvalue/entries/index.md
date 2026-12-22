---
title: "CSSUnparsedValue: entries() method"
short-title: entries()
slug: Web/API/CSSUnparsedValue/entries
page-type: web-api-instance-method
browser-compat: api.CSSUnparsedValue.entries
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`entries()`** method of the {{domxref("CSSUnparsedValue")}} interface returns a new _array iterator_ that yields an `[index, value]` pair for each item in the object.

## Syntax

```js-nolint
entries()
```

### Parameters

None.

### Return value

A new [iterable iterator object](/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator).
The `value` in each pair is either a string or a {{domxref("CSSVariableReferenceValue")}}.

## Examples

### Iterating over index/value pairs

This example creates a `CSSUnparsedValue` for `10px var(--gap)`, then logs the index and value of each item.

```js
const value = new CSSUnparsedValue([
  "10px ",
  new CSSVariableReferenceValue("--gap"),
]);

for (const [index, item] of value.entries()) {
  console.log(index, item);
}
// 0 "10px "
// 1 CSSVariableReferenceValue {variable: "--gap", fallback: null}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using CSS custom properties (variables)](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
