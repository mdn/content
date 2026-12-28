---
title: "CSSKeywordValue: CSSKeywordValue() constructor"
short-title: CSSKeywordValue()
slug: Web/API/CSSKeywordValue/CSSKeywordValue
page-type: web-api-constructor
browser-compat: api.CSSKeywordValue.CSSKeywordValue
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`CSSKeywordValue()`** constructor creates a new {{domxref("CSSKeywordValue")}} object, which represents a CSS keyword or other identifier.

## Syntax

```js-nolint
new CSSKeywordValue(value)
```

### Parameters

- `value`
  - : A string containing a keyword, such as `"auto"`, or another identifier, such as the name of an animation.

### Return value

A new {{domxref("CSSKeywordValue")}} object.

### Exceptions

- {{jsxref("TypeError")}}
  - : The `value` is an empty string.

## Examples

### Creating a keyword

This example creates a `CSSKeywordValue` for the keyword `auto`, then logs its value.

```js
const keyword = new CSSKeywordValue("auto");

console.log(keyword.value); // "auto"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
