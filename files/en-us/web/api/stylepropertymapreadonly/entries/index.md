---
title: "StylePropertyMapReadOnly: entries() method"
short-title: entries()
slug: Web/API/StylePropertyMapReadOnly/entries
page-type: web-api-instance-method
browser-compat: api.StylePropertyMapReadOnly.entries
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`entries()`** method of the {{domxref("StylePropertyMapReadOnly")}} interface returns a new iterator that yields a `[property, values]` pair for each CSS property in the map.

## Syntax

```js-nolint
entries()
```

### Parameters

None.

### Return value

A new [iterable iterator object](/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator).
In each pair, `property` is the name of the property, and `values` is an array of {{domxref("CSSStyleValue")}} objects.

## Examples

### Iterating over properties and their values

This example sets two inline styles on an element, then logs the name and values of each property.

```js
const box = document.createElement("div");
box.style.cssText = "width: 100px; transition-duration: 1s, 2s";

for (const [property, values] of box.attributeStyleMap.entries()) {
  console.log(`${property}: ${values.join(", ")}`);
}
// "width: 100px"
// "transition-duration: 1s, 2s"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
