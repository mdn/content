---
title: "StylePropertyMapReadOnly: size property"
short-title: size
slug: Web/API/StylePropertyMapReadOnly/size
page-type: web-api-instance-property
browser-compat: api.StylePropertyMapReadOnly.size
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`size`** read-only property of the {{domxref("StylePropertyMapReadOnly")}} interface returns the number of CSS properties in the map.

## Value

A non-negative integer.

## Examples

### Getting the number of properties

This example sets the {{cssxref("width")}} and {{cssxref("margin")}} of an element, then logs the size of the map.

```js
const box = document.createElement("div");
box.style.cssText = "width: 100px; margin: 10px";

console.log(box.attributeStyleMap.size); // 5
```

The size is 5 because `margin` is a [shorthand property](/en-US/docs/Web/CSS/Guides/Cascade/Shorthand_properties) that sets four other properties, such as {{cssxref("margin-top")}}.
The map contains those four properties and `width`.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
