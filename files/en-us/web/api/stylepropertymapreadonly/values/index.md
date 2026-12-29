---
title: "StylePropertyMapReadOnly: values() method"
short-title: values()
slug: Web/API/StylePropertyMapReadOnly/values
page-type: web-api-instance-method
browser-compat: api.StylePropertyMapReadOnly.values
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`values()`** method of the {{domxref("StylePropertyMapReadOnly")}} interface returns a new iterator that yields an array of values for each CSS property in the map.

## Syntax

```js-nolint
values()
```

### Parameters

None.

### Return value

A new [iterable iterator object](/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator).
Each array contains {{domxref("CSSStyleValue")}} objects.

## Examples

### Iterating over values

This example sets two inline styles on an element, then logs the values of each property.

```js
const box = document.createElement("div");
box.style.cssText = "width: 100px; transition-duration: 1s, 2s";

for (const values of box.attributeStyleMap.values()) {
  console.log(values.join(", "));
}
// "100px"
// "1s, 2s"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
