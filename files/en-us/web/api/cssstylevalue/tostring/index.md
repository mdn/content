---
title: "CSSStyleValue: toString() method"
short-title: toString()
slug: Web/API/CSSStyleValue/toString
page-type: web-api-instance-method
browser-compat: api.CSSStyleValue.toString
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`toString()`** method of the {{domxref("CSSStyleValue")}} interface is a {{Glossary("stringifier")}} that returns the value formatted as a string of standard CSS text.

## Syntax

```js-nolint
toString()
```

### Parameters

None.

### Return value

A string.

## Description

The returned string is generated from the value that the object represents.
It can differ from the text that the value was created from, because details such as spacing, letter case, and the way numbers are written can change.
For example, if you parse `"42.0px"`, the method returns `"42px"`.
Don't rely on this method to return the original text.

If you read the value from {{domxref("Element.computedStyleMap()")}}, the string represents the [computed value](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#computed_value) of the property.
For example, the color `red` is returned as `"rgb(255, 0, 0)"`.

For more information about how CSS values are converted to strings, see [When and how values are serialized](/en-US/docs/Web/API/CSS_Object_Model/CSS_value_serialization#when_and_how_values_are_serialized) in _CSS value serialization_.

## Examples

### Converting values from different sources to strings

This example gets a value of 42 pixels in three ways and converts each one to a string.

```js
// Parse a string
const parsedLength = CSSStyleValue.parse("width", "42.0px");
console.log(parsedLength.toString()); // "42px"

// Use a CSS factory function
const createdLength = CSS.px(42.0);
console.log(createdLength.toString()); // "42px"

// Read an element's inline style
const element = document.createElement("div");
element.style.width = "42.0px";
const inlineLength = element.attributeStyleMap.get("width");
console.log(inlineLength.toString()); // "42px"
```

The result is the same each time, because all three objects represent the same value.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("CSSStyleValue/parse_static", "CSSStyleValue.parse()")}}
- {{domxref("CSSStyleValue/parseAll_static", "CSSStyleValue.parseAll()")}}
- [CSS numeric factory functions](/en-US/docs/Web/API/CSS/factory_functions_static)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
