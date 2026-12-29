---
title: "StylePropertyMapReadOnly: forEach() method"
short-title: forEach()
slug: Web/API/StylePropertyMapReadOnly/forEach
page-type: web-api-instance-method
browser-compat: api.StylePropertyMapReadOnly.forEach
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`forEach()`** method of the {{domxref("StylePropertyMapReadOnly")}} interface executes a provided function once for each CSS property in the map.

## Syntax

```js-nolint
forEach(callbackFn)
forEach(callbackFn, thisArg)
```

### Parameters

- `callbackFn`
  - : The function to execute for each property.
    It's called with the following parameters:
    - `values`
      - : An array of {{domxref("CSSStyleValue")}} objects that represent the property's values.
    - `property`
      - : The name of the property.
    - `map`
      - : The `StylePropertyMapReadOnly` that `forEach()` is being called on.
- `thisArg` {{optional_inline}}
  - : Value to use as `this` when executing `callbackFn`.

### Return value

None ({{jsxref("undefined")}}).

## Examples

### Iterating over properties and their values

This example sets two inline styles on an element, then logs the name and values of each property.

```js
const box = document.createElement("div");
box.style.cssText = "width: 100px; transition-duration: 1s, 2s";

box.attributeStyleMap.forEach((values, property) => {
  console.log(`${property}: ${values.join(", ")}`);
});
// "width: 100px"
// "transition-duration: 1s, 2s"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
