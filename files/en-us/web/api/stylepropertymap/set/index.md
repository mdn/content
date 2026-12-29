---
title: "StylePropertyMap: set() method"
short-title: set()
slug: Web/API/StylePropertyMap/set
page-type: web-api-instance-method
browser-compat: api.StylePropertyMap.set
---

{{APIRef("CSS Typed Object Model API")}}

The **`set()`** method of the {{domxref("StylePropertyMap")}} interface sets the value of a CSS property.
If the property is already in the map, the new value replaces the old one.

## Syntax

```js-nolint
set(property, value1)
set(property, value1, value2)
set(property, value1, value2, /* …, */ valueN)
```

### Parameters

- `property`
  - : A string containing the name of a CSS property, such as `"width"`.
    This can also be the name of a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*), such as `"--main-color"`.
    Names are not case-sensitive, except for the names of custom properties.
- `value1`, …, `valueN`
  - : The value or values to set.
    Each one is a {{domxref("CSSStyleValue")}} (or derived) object or a string that is valid for the property.
    You can pass more than one value if the property accepts a comma-separated list, such as {{cssxref("transition-duration")}}.
    [Shorthand properties](/en-US/docs/Web/CSS/Guides/Cascade/Shorthand_properties) and custom properties only accept one value, which can contain the whole list.

### Return value

None ({{jsxref("undefined")}}).

### Exceptions

- {{jsxref("TypeError")}}
  - : Any of the following is true:
    - The `property` isn't the name of a CSS property.
    - A value isn't valid for the property.
    - A value is a `CSSStyleValue` (not a derived object) that was read from or parsed for a different property.
    - You passed more than one value for a property that only accepts one.
    - You passed more than one value, and one of them contains a {{cssxref("var", "var()")}} function or is a {{domxref("CSSUnparsedValue")}}.

## Description

Some properties only accept numbers in a certain range.
For example, {{cssxref("width")}} can't be negative.

If you pass an object with a number outside the range, the method doesn't throw an exception.
Instead, it puts the number inside a {{cssxref("calc()")}} function, and the browser uses the nearest allowed value.
For example, `CSS.px(-10)` sets `width` to `calc(-10px)`, which has a computed value of `0px`.
If you pass the string `"-10px"`, the method throws a {{jsxref("TypeError")}}.

## Examples

### Setting inline styles

This example uses `set()` to set properties in an element's [`style`](/en-US/docs/Web/HTML/Reference/Global_attributes/style) attribute.
It passes an object for the first property, a string for the second, and two values for the third.

```js
const box = document.createElement("div");
const styleMap = box.attributeStyleMap;

styleMap.set("padding-top", CSS.px(10));
styleMap.set("display", "inline-block");
styleMap.set("transition-duration", CSS.s(1), CSS.s(2));

console.log(box.style.paddingTop); // "10px"
console.log(box.style.display); // "inline-block"
console.log(box.style.transitionDuration); // "1s, 2s"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
