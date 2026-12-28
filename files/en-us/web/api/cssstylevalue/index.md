---
title: CSSStyleValue
slug: Web/API/CSSStyleValue
page-type: web-api-interface
browser-compat: api.CSSStyleValue
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`CSSStyleValue`** interface of the [CSS Typed Object Model API](/en-US/docs/Web/API/CSS_Typed_OM_API) represents the value of a CSS property.
It is the base class of the interfaces that represent specific types of value, such as {{domxref("CSSUnitValue")}} and {{domxref("CSSKeywordValue")}}.

## Static methods

- {{domxref("CSSStyleValue/parse_static", "CSSStyleValue.parse()")}}
  - : Parses a string using the syntax of a given CSS property and returns an object that represents the first value in the string.
- {{domxref("CSSStyleValue/parseAll_static", "CSSStyleValue.parseAll()")}}
  - : Parses a string using the syntax of a given CSS property and returns an array of objects that represent all of the values in the string.

## Instance methods

- {{domxref("CSSStyleValue.toString()")}}
  - : A {{Glossary("stringifier")}} that returns the value formatted as a string of standard CSS text.

## Interfaces based on CSSStyleValue

The following interfaces inherit from `CSSStyleValue`:

- {{domxref("CSSImageValue")}}
  - : Represents an image, such as `url("cat.png")`.
- {{domxref("CSSKeywordValue")}}
  - : Represents a keyword or other identifier, such as `auto`.
- {{domxref("CSSNumericValue")}}
  - : Represents a numeric value, such as `10px` or `calc(50% - 10px)`.
    It is the base class of {{domxref("CSSUnitValue")}} and {{domxref("CSSMathValue")}}.
- {{domxref("CSSPositionValue")}} {{Deprecated_Inline}} {{Non-standard_Inline}}
  - : Represents a position, such as `10px 20px`.
- {{domxref("CSSTransformValue")}}
  - : Represents the value of the {{cssxref("transform")}} property, such as `translate(10px) scale(0.5)`.
    For each transform function, it contains an object derived from {{domxref("CSSTransformComponent")}}, such as a {{domxref("CSSTranslate")}} or {{domxref("CSSScale")}}.
- {{domxref("CSSUnparsedValue")}}
  - : Represents a value that the browser can't parse into a more specific type.
    This is usually because it contains a {{cssxref("var", "var()")}} function or belongs to a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*).

## Description

Many values are represented by a more specific interface that inherits from `CSSStyleValue`.
These interfaces often let you work with the parts of a value: for example, `10px` is represented by a {{domxref("CSSUnitValue")}}, which has properties for the number and the unit.
Other values, such as the color `red`, don't have a more specific type and are represented by a plain `CSSStyleValue`.

`CSSStyleValue` doesn't have a constructor.
You can get an object of this type, or of a type that inherits from it, in the following ways:

- Read a property's value from a {{domxref("StylePropertyMapReadOnly")}} or {{domxref("StylePropertyMap")}}, such as an element's {{domxref("HTMLElement.attributeStyleMap", "attributeStyleMap")}}.
- Parse a string with `CSSStyleValue.parse()` or `CSSStyleValue.parseAll()`.
- Create a more specific type, for example with the {{domxref("CSSKeywordValue.CSSKeywordValue", "CSSKeywordValue()")}} constructor or a [CSS factory function](/en-US/docs/Web/API/CSS/factory_functions_static) such as `CSS.px()`.

You can pass these objects to {{domxref("StylePropertyMap.set()")}} to set the value of a property.
If you pass a plain `CSSStyleValue`, the property must be the one that it was read from or parsed for.
Using it to set a different property throws a {{jsxref("TypeError")}}.

You can also use a `CSSStyleValue` where a string is expected, such as in `element.style.width = CSS.px(10)`.
The object is automatically converted to its CSS text, which is the string that its `toString()` method returns.

## Examples

### Checking which type represents a value

This example parses several CSS property values and logs the name of the interface that represents each one.

```js
const values = [
  CSSStyleValue.parse("width", "10px"),
  CSSStyleValue.parse("width", "auto"),
  CSSStyleValue.parse("transform", "translate(10px) scale(0.5)"),
  CSSStyleValue.parse("color", "red"),
];

for (const value of values) {
  console.log(value.constructor.name);
}
// "CSSUnitValue"
// "CSSKeywordValue"
// "CSSTransformValue"
// "CSSStyleValue"
```

The first two values are for the same property, but have different types because one is a length and the other is a keyword.
The color `red` is a plain `CSSStyleValue`, because it doesn't have a more specific type.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
