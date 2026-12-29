---
title: "StylePropertyMap: append() method"
short-title: append()
slug: Web/API/StylePropertyMap/append
page-type: web-api-instance-method
browser-compat: api.StylePropertyMap.append
---

{{APIRef("CSS Typed Object Model API")}}

The **`append()`** method of the {{domxref("StylePropertyMap")}} interface adds one or more values to the end of a CSS property's list of values.
If the property isn't in the map, the method adds it with the given values.

## Syntax

```js-nolint
append(property, value1)
append(property, value1, value2)
append(property, value1, value2, /* …, */ valueN)
```

### Parameters

- `property`
  - : A string containing the name of a CSS property that can be appended to, such as `"background-image"`.
    The property must accept a comma-separated list of values.
    It can't be a [shorthand property](/en-US/docs/Web/CSS/Guides/Cascade/Shorthand_properties), such as {{cssxref("animation")}}, or a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*).
    Names are not case-sensitive.
- `value1`, …, `valueN`
  - : The values to add, in order.
    Each one is a {{domxref("CSSStyleValue")}} (or derived) object or a string that is valid for the property.

### Return value

None ({{jsxref("undefined")}}).

### Exceptions

- {{jsxref("TypeError")}}
  - : Any of the following is true:
    - The `property` isn't the name of a CSS property that can be appended to.
    - A value isn't valid for the property.
    - A value is a `CSSStyleValue` (not a derived object) that was read from or parsed for a different property.
    - A value contains a {{cssxref("var", "var()")}} function or is a {{domxref("CSSUnparsedValue")}}.
    - The property's current value contains a `var()` function.
    - The property's current value is a [CSS-wide keyword](/en-US/docs/Web/CSS/Reference/Values/Data_types#css-wide_keywords), such as `inherit`.

## Examples

### Adding values to a list

This example sets one value for the {{cssxref("transition-duration")}} property on an element, then uses `append()` to add two more.

```js
const box = document.createElement("div");
box.attributeStyleMap.set("transition-duration", CSS.s(1));

box.attributeStyleMap.append("transition-duration", CSS.s(2), "3s");
console.log(box.style.transitionDuration); // "1s, 2s, 3s"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
