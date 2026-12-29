---
title: "StylePropertyMap: delete() method"
short-title: delete()
slug: Web/API/StylePropertyMap/delete
page-type: web-api-instance-method
browser-compat: api.StylePropertyMap.delete
---

{{APIRef("CSS Typed Object Model API")}}

The **`delete()`** method of the {{domxref("StylePropertyMap")}} interface removes a CSS property from the map.
If the property isn't in the map, the method does nothing.

## Syntax

```js-nolint
delete(property)
```

### Parameters

- `property`
  - : A string containing the name of a CSS property, such as `"width"`.
    This can also be the name of a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*), such as `"--main-color"`.
    Names are not case-sensitive, except for the names of custom properties.

### Return value

None ({{jsxref("undefined")}}).

### Exceptions

- {{jsxref("TypeError")}}
  - : The `property` isn't the name of a CSS property.

## Examples

### Removing an inline style

This example uses `delete()` to remove the {{cssxref("width")}} property from an element's [`style`](/en-US/docs/Web/HTML/Reference/Global_attributes/style) attribute.

```js
const box = document.createElement("div");
box.style.cssText = "width: 100px; color: red";

box.attributeStyleMap.delete("width");
console.log(box.style.cssText); // "color: red;"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
