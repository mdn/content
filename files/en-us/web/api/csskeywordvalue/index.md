---
title: CSSKeywordValue
slug: Web/API/CSSKeywordValue
page-type: web-api-interface
browser-compat: api.CSSKeywordValue
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`CSSKeywordValue`** interface of the [CSS Typed Object Model API](/en-US/docs/Web/API/CSS_Typed_OM_API) represents a CSS keyword, such as `auto`.
It can also represent other identifiers, such as the name of an animation.

{{InheritanceDiagram}}

## Constructor

- {{domxref("CSSKeywordValue.CSSKeywordValue", "CSSKeywordValue()")}}
  - : Creates a new `CSSKeywordValue` object.

## Instance properties

- {{domxref("CSSKeywordValue.value")}}
  - : Represents the keyword or other identifier as a string.

## Static methods

_Inherits methods from its parent interface, {{DOMxRef("CSSStyleValue")}}._

## Instance methods

_Inherits methods from its parent interface, {{DOMxRef("CSSStyleValue")}}._

## Description

A `CSSKeywordValue` can represent any of the following:

- A keyword that is defined for a property, such as `none` for the {{cssxref("display")}} property.
- A [CSS-wide keyword](/en-US/docs/Web/CSS/Reference/Values/Data_types#css-wide_keywords), such as `inherit`.
- An identifier that you choose, such as the name of an animation in the {{cssxref("animation-name")}} property.

Color names, such as `red`, are treated as colors instead of keywords.
Colors don't have a more specific type, so if you parse or read one, you get a plain {{domxref("CSSStyleValue")}}.

You can get a `CSSKeywordValue` in the following ways:

- Use the {{domxref("CSSKeywordValue.CSSKeywordValue", "CSSKeywordValue()")}} constructor.
- Parse a string, such as `"auto"`, with {{domxref("CSSStyleValue/parse_static", "CSSStyleValue.parse()")}}.
- Read a property that has a value such as `auto` from an element's {{domxref("HTMLElement.attributeStyleMap", "attributeStyleMap")}} or from the map returned by {{domxref("Element.computedStyleMap", "computedStyleMap()")}}.

To set a CSS property using a `CSSKeywordValue`, pass it to {{domxref("StylePropertyMap.set()")}}.
This throws a {{jsxref("TypeError")}} if the keyword isn't valid for the property.
You can also pass the keyword to `set()` as a string.

## Examples

### Setting a property to a keyword

This example sets the {{cssxref("display")}} property of an element to `none` with a `CSSKeywordValue`, then sets it to `flex` with a string.

```js
const box = document.createElement("div");

box.attributeStyleMap.set("display", new CSSKeywordValue("none"));
console.log(box.style.display); // "none"

box.attributeStyleMap.set("display", "flex");
console.log(box.style.display); // "flex"
```

### Reading a keyword from an element

This example sets the {{cssxref("width")}} of an element to `auto`, then reads the value back.

```js
const box = document.createElement("div");
box.style.width = "auto";

const width = box.attributeStyleMap.get("width");
console.log(width.constructor.name); // "CSSKeywordValue"
console.log(width.value); // "auto"
```

The `get()` method returns a `CSSKeywordValue` because `auto` is a keyword.
If the width were a length, such as `10px`, it would return a {{domxref("CSSUnitValue")}}.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
