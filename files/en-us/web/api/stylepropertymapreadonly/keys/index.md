---
title: "StylePropertyMapReadOnly: keys() method"
short-title: keys()
slug: Web/API/StylePropertyMapReadOnly/keys
page-type: web-api-instance-method
browser-compat: api.StylePropertyMapReadOnly.keys
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`keys()`** method of the {{domxref("StylePropertyMapReadOnly")}} interface returns a new iterator that yields the name of each CSS property in the map.

## Syntax

```js-nolint
keys()
```

### Parameters

None.

### Return value

A new [iterable iterator object](/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator).

## Examples

### Iterating over property names

This example sets two inline styles on an element, then logs the name of each property.

```js
const box = document.createElement("div");
box.style.cssText = "width: 100px; transition-duration: 1s, 2s";

for (const property of box.attributeStyleMap.keys()) {
  console.log(property);
}
// "width"
// "transition-duration"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
