---
title: "CSSStyleValue: parse() static method"
short-title: parse()
slug: Web/API/CSSStyleValue/parse_static
page-type: web-api-static-method
browser-compat: api.CSSStyleValue.parse_static
---

{{APIRef("CSS Typed Object Model API")}}

The **`parse()`** static method of the {{domxref("CSSStyleValue")}} interface parses a string using the syntax of a given CSS property and returns a `CSSStyleValue` (or derived) object that represents the value in the string.
For a property that accepts a list of values, such as {{cssxref("transition-duration")}}, the object represents the first one.

> [!NOTE]
> This method cannot be called in {{domxref("Worker")}} or {{domxref("Worklet")}} contexts.
> The rest of the `CSSStyleValue` interface remains available in workers and worklets.

## Syntax

```js-nolint
CSSStyleValue.parse(property, cssText)
```

### Parameters

- `property`
  - : A string containing the name of the CSS property that the value is for, such as `"width"`.
    This can also be the name of a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*), such as `"--main-color"`.
    Names are not case-sensitive, except for the names of custom properties.
- `cssText`
  - : A string containing a value, or a list of values, that is valid for the property.

### Return value

A {{domxref("CSSStyleValue")}} object.
This is often a more specific type that inherits from `CSSStyleValue`, such as {{domxref("CSSUnitValue")}}.

### Exceptions

- {{jsxref("TypeError")}}
  - : The `property` isn't the name of a CSS property, or `cssText` isn't valid for that property.

## Description

The `property` parameter tells the browser which syntax to use when it parses the string.
For example, `"10deg"` is valid for the {{cssxref("rotate")}} property, but not for {{cssxref("width")}}.

The type of the returned object depends on both the property and the value.
For example, these are some of the types that can be returned for the `width` property:

- `10px` returns a {{domxref("CSSUnitValue")}}.
- `auto` returns a {{domxref("CSSKeywordValue")}}.
- `calc(50% - 10px)` returns a {{domxref("CSSMathSum")}}.
- `var(--size)` returns a {{domxref("CSSUnparsedValue")}}.

Some values, such as the color `red`, don't have a more specific type, so the method returns a plain `CSSStyleValue`.
For a custom property, it always returns a {{domxref("CSSUnparsedValue")}}.

Some properties, such as {{cssxref("transition-duration")}}, accept a comma-separated list of values.
If you parse `"1s, 2s"` for this property, you get an object for `1s`.
To get all of the values, use {{domxref("CSSStyleValue/parseAll_static", "CSSStyleValue.parseAll()")}}.

A string that contains a {{cssxref("var", "var()")}} function isn't split into separate values, even if the property accepts a list.
This is because the browser doesn't know at parse time how many values the function will be replaced with.
You get one {{domxref("CSSUnparsedValue")}} that contains the whole string.

The {{cssxref("transform")}} property accepts a single value, because its transform functions together make up that value.
If you parse `"translate(10px) scale(0.5)"`, you get one {{domxref("CSSTransformValue")}} that contains both functions.
A [shorthand property](/en-US/docs/Web/CSS/Guides/Cascade/Shorthand_properties), such as {{cssxref("margin")}}, also returns one object that represents the whole value.

Parsing a value doesn't change the style of any element.
To apply the value, pass the returned object to {{domxref("StylePropertyMap.set()")}}.

## Examples

### Parsing a value with several transform functions

This example parses a value for the `transform` property and then logs the type of the returned object and information about its contents.

```js
const transform = CSSStyleValue.parse(
  "transform",
  "translate3d(10px, 10px, 0) scale(0.5)",
);

console.log(transform.constructor.name); // "CSSTransformValue"
console.log(transform.length); // 2
console.log(transform[0].constructor.name); // "CSSTranslate"
console.log(transform[1].constructor.name); // "CSSScale"
console.log(transform.is2D); // false
```

The parsed object is a `CSSTransformValue`, which contains an item for each transform function.
Its {{domxref("CSSTransformValue.is2D", "is2D")}} property is `false` because `translate3d()` is a 3D function.

### Applying a parsed value to an element

This example parses a value for the `width` property and then uses an element's {{domxref("HTMLElement.attributeStyleMap", "attributeStyleMap")}} to set its width.

```js
const box = document.createElement("div");
const width = CSSStyleValue.parse("width", "50%");

box.attributeStyleMap.set("width", width);
console.log(box.style.width); // "50%"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("CSSNumericValue/parse_static", "CSSNumericValue.parse()")}}
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
