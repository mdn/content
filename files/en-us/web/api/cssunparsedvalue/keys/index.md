---
title: "CSSUnparsedValue: keys() method"
short-title: keys()
slug: Web/API/CSSUnparsedValue/keys
page-type: web-api-instance-method
browser-compat: api.CSSUnparsedValue.keys
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`keys()`** method of the {{domxref("CSSUnparsedValue")}} interface returns a new _array iterator_ that yields the index of each item in the object.

## Syntax

```js-nolint
keys()
```

### Parameters

None.

### Return value

A new [iterable iterator object](/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator).

## Examples

### Iterating over indexes

This example creates a `CSSUnparsedValue` for `10px var(--gap)`, then logs the index of each item.

```js
const value = new CSSUnparsedValue([
  "10px ",
  new CSSVariableReferenceValue("--gap"),
]);

for (const index of value.keys()) {
  console.log(index);
}
// 0
// 1
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using CSS custom properties (variables)](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
