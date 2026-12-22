---
title: CSSUnparsedValue
slug: Web/API/CSSUnparsedValue
page-type: web-api-interface
browser-compat: api.CSSUnparsedValue
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`CSSUnparsedValue`** interface of the [CSS Typed Object Model API](/en-US/docs/Web/API/CSS_Typed_OM_API) represents a property value that the browser doesn't have enough information to parse into a more specific type, such as a length or a color.
The browser doesn't have enough information if the value contains a {{cssxref("var", "var()")}} function or belongs to a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*).

{{InheritanceDiagram}}

## Constructor

- {{domxref("CSSUnparsedValue.CSSUnparsedValue", "CSSUnparsedValue()")}}
  - : Creates a new `CSSUnparsedValue` object.

## Instance properties

- {{domxref("CSSUnparsedValue.length")}} {{ReadOnlyInline}}
  - : Returns the number of items in the object.

## Instance methods

_Also inherits methods from its parent interface, {{domxref("CSSStyleValue")}}._

- {{domxref("CSSUnparsedValue.entries()")}}
  - : Returns a new _array iterator_ that yields an `[index, value]` pair for each item in the object.
- {{domxref("CSSUnparsedValue.forEach()")}}
  - : Executes a provided function once for each item in the object.
- {{domxref("CSSUnparsedValue.keys()")}}
  - : Returns a new _array iterator_ that yields the index of each item in the object.
- {{domxref("CSSUnparsedValue.values()")}}
  - : Returns a new _array iterator_ that yields each item in the object.

## Description

There are two reasons why the browser might not have enough information to parse a value:

- The value contains a `var()` function. The browser doesn't know what the whole value is until it replaces the function with the value of the custom property.
- The value belongs to a custom property, which can contain almost any text. The browser can't tell whether a value such as `1.5rem` is meant to be a length.

A `CSSUnparsedValue` holds the value as a sequence of items, where each item is one of the following:

- A string that contains part of the value's text.
- A {{domxref("CSSVariableReferenceValue")}} that represents a `var()` function in the value.

For example, consider the following custom property:

```css
--spacing: 10px var(--gap, 5px);
```

If you read `--spacing` from an element's {{domxref("HTMLElement.attributeStyleMap", "attributeStyleMap")}} or a style rule's {{domxref("CSSStyleRule.styleMap", "styleMap")}}, the `CSSUnparsedValue` has two items:

- The string `"10px "`.
- A `CSSVariableReferenceValue` that represents `var(--gap, 5px)`. Its {{domxref("CSSVariableReferenceValue.variable", "variable")}} is `"--gap"`, and its {{domxref("CSSVariableReferenceValue.fallback", "fallback")}} is another `CSSUnparsedValue`, which represents `5px`.

If you read it from the map returned by {{domxref("Element.computedStyleMap", "computedStyleMap()")}}, the browser has already replaced the `var()` function.
The `CSSUnparsedValue` then has one item, which is a string such as `"10px 5px"`.

You can get and set items by index, such as `unparsedValue[0]`.
Setting the index equal to {{domxref("CSSUnparsedValue.length", "length")}} adds an item to the end, and setting a higher index throws a {{jsxref("RangeError")}}.
You can also iterate over the items with a {{jsxref("Statements/for...of", "for...of")}} loop, or use the spread syntax to copy them into an array.

If you know what type the value should be, you can parse it yourself:

- For a numeric value, such as a length, use {{domxref("CSSNumericValue/parse_static", "CSSNumericValue.parse()")}}. It throws a `SyntaxError` {{domxref("DOMException")}} if the text isn't a valid numeric value.
- For any other type, use {{domxref("CSSStyleValue/parse_static", "CSSStyleValue.parse()")}} with the name of a CSS property that accepts the value. It throws a {{jsxref("TypeError")}} if the text isn't valid for that property.

Both methods take a string, but you can pass them a `CSSUnparsedValue` because it's automatically converted to its CSS text.
Neither method can give you a more specific type if the text still contains a `var()` function, so read the value from `computedStyleMap()` first.

## Examples

### Creating, reading, and updating a `CSSUnparsedValue`

This example creates a `CSSUnparsedValue` for `10px var(--gap)`, reads its items, and then changes the first one.

```js
const value = new CSSUnparsedValue([
  "10px ",
  new CSSVariableReferenceValue("--gap"),
]);

console.log(value.length); // 2
console.log(value[0]); // "10px "

for (const item of value) {
  if (typeof item === "string") {
    console.log(`Text: ${item}`);
  } else {
    console.log(`Variable: ${item.variable}`);
  }
}
// "Text: 10px "
// "Variable: --gap"

value[0] = "20px ";
console.log(value.toString()); // "20px var(--gap)"
```

The `toString()` method joins the items without any space between them, so the string `"10px "` includes the space that separates it from `var(--gap)`.

### Reading and parsing a custom property's value

When you read the value of a custom property from a {{domxref("StylePropertyMapReadOnly")}}, you usually get a `CSSUnparsedValue`.
The exception is the computed value of a custom property that has been registered with a specific type, for example using {{cssxref("@property")}}.

This example reads the `--unit` custom property from an element's computed style map, then parses it into a {{domxref("CSSUnitValue")}} using {{domxref("CSSNumericValue/parse_static", "CSSNumericValue.parse()")}}.

```html
<button id="btn">Styled button</button>
```

```css
#btn {
  --unit: 1.5rem;
  padding: var(--unit);
}
```

```js
const styleMap = document.getElementById("btn").computedStyleMap();
const unit = styleMap.get("--unit");

console.log(unit); // CSSUnparsedValue {0: "1.5rem", length: 1}
console.log(unit[0]); // "1.5rem"

const parsedUnit = CSSNumericValue.parse(unit);
console.log(parsedUnit.value); // 1.5
console.log(parsedUnit.unit); // "rem"
```

See the [`CSSUnparsedValue`](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide#cssunparsedvalue) section of _Using the CSS Typed Object Model_ for more detail on this example.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using CSS custom properties (variables)](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
