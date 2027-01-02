---
title: "StylePropertyMap: clear() method"
short-title: clear()
slug: Web/API/StylePropertyMap/clear
page-type: web-api-instance-method
browser-compat: api.StylePropertyMap.clear
---

{{APIRef("CSS Typed Object Model API")}}

The **`clear()`** method of the {{domxref("StylePropertyMap")}} interface removes all properties from the map.

## Syntax

```js-nolint
clear()
```

### Parameters

None.

### Return value

None ({{jsxref("undefined")}}).

## Examples

### Removing all inline styles

This example uses `clear()` to remove all of the styles in an element's [`style`](/en-US/docs/Web/HTML/Reference/Global_attributes/style) attribute.

```js
const box = document.createElement("div");
box.style.cssText = "width: 100px; color: red";
console.log(box.attributeStyleMap.size); // 2

box.attributeStyleMap.clear();
console.log(box.attributeStyleMap.size); // 0
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
