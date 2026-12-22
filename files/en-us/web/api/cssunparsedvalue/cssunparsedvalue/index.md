---
title: "CSSUnparsedValue: CSSUnparsedValue() constructor"
short-title: CSSUnparsedValue()
slug: Web/API/CSSUnparsedValue/CSSUnparsedValue
page-type: web-api-constructor
browser-compat: api.CSSUnparsedValue.CSSUnparsedValue
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`CSSUnparsedValue()`** constructor creates a new {{domxref("CSSUnparsedValue")}} object, which represents a property value that the browser doesn't have enough information to parse into a more specific type.

## Syntax

```js-nolint
new CSSUnparsedValue(members)
```

### Parameters

- `members`
  - : An array of the items that make up the value, in order.
    Each item is either a string or a {{domxref("CSSVariableReferenceValue")}}.
    The array can be empty.

### Return value

A new {{domxref("CSSUnparsedValue")}} object.

### Exceptions

- {{jsxref("TypeError")}}
  - : The value passed for `members` isn't an array or other iterable object.

## Examples

### Creating a value from a string

This example creates a `CSSUnparsedValue` for `1.5rem`.
The string is passed in an array, even though it's the only item.

```js
const value = new CSSUnparsedValue(["1.5rem"]);

console.log(value.length); // 1
console.log(value[0]); // "1.5rem"
```

### Creating a value with a variable reference

This example creates a `CSSUnparsedValue` for `10px var(--gap, 5px)`.
The {{cssxref("var", "var()")}} function is represented by a {{domxref("CSSVariableReferenceValue")}}.

```js
const fallback = new CSSUnparsedValue(["5px"]);
const variableRef = new CSSVariableReferenceValue("--gap", fallback);
const value = new CSSUnparsedValue(["10px ", variableRef]);

console.log(value.length); // 2
console.log(value[0]); // "10px "
console.log(value[1].variable); // "--gap"
console.log(value[1].fallback[0]); // "5px"
```

The items are joined without any space between them when the object is converted to CSS text, for example when you use it to set a property.
The string `"10px "` therefore includes the space that separates it from the `var()` function.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using CSS custom properties (variables)](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
