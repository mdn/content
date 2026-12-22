---
title: "CSSUnparsedValue: forEach() method"
short-title: forEach()
slug: Web/API/CSSUnparsedValue/forEach
page-type: web-api-instance-method
browser-compat: api.CSSUnparsedValue.forEach
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`forEach()`** method of the {{domxref("CSSUnparsedValue")}} interface executes a provided function once for each item in the object.

## Syntax

```js-nolint
forEach(callbackFn)
forEach(callbackFn, thisArg)
```

### Parameters

- `callbackFn`
  - : The function to execute for each item. It's called with the following arguments:
    - `currentValue`
      - : The item being processed, which is either a string or a {{domxref("CSSVariableReferenceValue")}}.
    - `index`
      - : The index of the item being processed.
    - `array`
      - : The `CSSUnparsedValue` that `forEach()` is being called on.
- `thisArg` {{optional_inline}}
  - : Value to use as `this` when executing `callbackFn`.

### Return value

None ({{jsxref("undefined")}}).

## Examples

### Iterating with forEach()

This example creates a `CSSUnparsedValue` for `10px var(--gap)`, then logs the index and value of each item.

```js
const value = new CSSUnparsedValue([
  "10px ",
  new CSSVariableReferenceValue("--gap"),
]);

value.forEach((item, index) => {
  console.log(index, item);
});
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
