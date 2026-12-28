---
title: "CSSStyleValue: parseAll() static method"
short-title: parseAll()
slug: Web/API/CSSStyleValue/parseAll_static
page-type: web-api-static-method
browser-compat: api.CSSStyleValue.parseAll_static
---

{{APIRef("CSS Typed Object Model API")}}

The **`parseAll()`** static method of the {{domxref("CSSStyleValue")}} interface parses a string using the syntax of a given CSS property and returns an array of `CSSStyleValue` (or derived) objects that represent the values in the string.
For a property that accepts a list of values, such as {{cssxref("transition-duration")}}, the array contains an object for each one.

> [!NOTE]
> This method cannot be called in {{domxref("Worker")}} or {{domxref("Worklet")}} contexts.
> The rest of the `CSSStyleValue` interface remains available in workers and worklets.

## Syntax

```js-nolint
CSSStyleValue.parseAll(property, cssText)
```

### Parameters

- `property`
  - : A string containing the name of the CSS property that the values are for, such as `"transition-duration"`.
    This can also be the name of a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*), such as `"--main-color"`.
    Names are not case-sensitive, except for the names of custom properties.
- `cssText`
  - : A string containing a value, or a list of values, that is valid for the property.

### Return value

An array of {{domxref("CSSStyleValue")}} objects.
These are often more specific types that inherit from `CSSStyleValue`, such as {{domxref("CSSUnitValue")}}.

### Exceptions

- {{jsxref("TypeError")}}
  - : The `property` isn't the name of a CSS property, or `cssText` isn't valid for that property.

## Description

The `property` parameter tells the browser which syntax to use when it parses the string.
It also determines whether the string can contain more than one value:

- Some properties, such as {{cssxref("transition-duration")}}, accept a comma-separated list of values.
  If you parse `"1s, 2s"` for this property, you get an array of two objects.
- Other properties, such as {{cssxref("width")}}, accept a single value.
  You always get an array of one object.

The {{cssxref("transform")}} property accepts a single value, because its transform functions together make up that value.
If you parse `"translate(10px) scale(0.5)"`, you get an array of one {{domxref("CSSTransformValue")}} that contains both functions.
You also get an array of one object for a [shorthand property](/en-US/docs/Web/CSS/Guides/Cascade/Shorthand_properties), even if its value has several parts.
For example, parsing `"10px 20px"` for {{cssxref("margin")}} returns an array of one object that represents the whole value.

A string that contains a {{cssxref("var", "var()")}} function isn't split into separate values, even if the property accepts a list.
This is because the browser doesn't know at parse time how many values the function will be replaced with.
You get an array of one {{domxref("CSSUnparsedValue")}} that contains the whole string.

The type of each object depends on both the property and the value.
For example, `10px` returns a {{domxref("CSSUnitValue")}} for the `width` property, and `auto` returns a {{domxref("CSSKeywordValue")}}.

If you need only the first value, use {{domxref("CSSStyleValue/parse_static", "CSSStyleValue.parse()")}}, which returns the object directly instead of in an array.

Parsing a string doesn't change the style of any element.
To apply the values, pass the returned objects to {{domxref("StylePropertyMap.set()")}}.

## Examples

### Applying a list of parsed durations to an element

This example parses a list of three values for the `transition-duration` property and logs each one.
It then uses all of them to set the property on an element.

```js
const durations = CSSStyleValue.parseAll("transition-duration", "1s, 2s, 3s");

console.log(durations.length); // 3
for (const duration of durations) {
  console.log(`${duration.value} ${duration.unit}`);
}
// "1 s"
// "2 s"
// "3 s"

const box = document.createElement("div");
box.attributeStyleMap.set("transition-duration", ...durations);
console.log(box.style.transitionDuration); // "1s, 2s, 3s"
```

Each item in the array is a {{domxref("CSSUnitValue")}}, which has properties for the number and the unit.
The `set()` method takes each value as a separate parameter, so the code uses the [spread syntax](/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax) (`...`) to pass in the items.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
