---
title: "StylePropertyMapReadOnly: has() method"
short-title: has()
slug: Web/API/StylePropertyMapReadOnly/has
page-type: web-api-instance-method
browser-compat: api.StylePropertyMapReadOnly.has
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`has()`** method of the {{domxref("StylePropertyMapReadOnly")}} interface indicates whether a CSS property is in the map.

## Syntax

```js-nolint
has(property)
```

### Parameters

- `property`
  - : A string containing the name of a CSS property, such as `"width"`.
    This can also be the name of a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*), such as `"--main-color"`.
    Names are not case-sensitive, except for the names of custom properties.

### Return value

`true` if the property is in the map, and `false` otherwise.

### Exceptions

- {{jsxref("TypeError")}}
  - : The `property` isn't the name of a CSS property.

## Examples

### Checking for an inline style

This example sets the {{cssxref("width")}} property in an element's [`style`](/en-US/docs/Web/HTML/Reference/Global_attributes/style) attribute, then checks for two properties.

```js
const box = document.createElement("div");
box.style.width = "100px";

console.log(box.attributeStyleMap.has("width")); // true
console.log(box.attributeStyleMap.has("height")); // false
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
