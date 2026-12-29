---
title: StylePropertyMapReadOnly
slug: Web/API/StylePropertyMapReadOnly
page-type: web-api-interface
browser-compat: api.StylePropertyMapReadOnly
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`StylePropertyMapReadOnly`** interface of the [CSS Typed Object Model API](/en-US/docs/Web/API/CSS_Typed_OM_API) represents a [CSS declaration block](/en-US/docs/Web/CSS/Guides/Syntax/Introduction#css_declaration_blocks) that can be read but not changed, such as an element's computed styles.

## Instance properties

- {{domxref("StylePropertyMapReadOnly.size")}} {{ReadOnlyInline}}
  - : Returns the number of CSS properties in the map.

## Instance methods

- {{domxref("StylePropertyMapReadOnly.entries()")}}
  - : Returns a new iterator that yields a `[property, values]` pair for each CSS property in the map.
- {{domxref("StylePropertyMapReadOnly.forEach()")}}
  - : Executes a provided function once for each CSS property in the map.
- {{domxref("StylePropertyMapReadOnly.get()")}}
  - : Returns an object that represents the first value of a CSS property.
- {{domxref("StylePropertyMapReadOnly.getAll()")}}
  - : Returns an array of objects that represent all of the values of a CSS property.
- {{domxref("StylePropertyMapReadOnly.has()")}}
  - : Indicates whether a CSS property is in the map.
- {{domxref("StylePropertyMapReadOnly.keys()")}}
  - : Returns a new iterator that yields the name of each CSS property in the map.
- {{domxref("StylePropertyMapReadOnly.values()")}}
  - : Returns a new iterator that yields an array of values for each CSS property in the map.

## Description

A `StylePropertyMapReadOnly` maps the names of CSS properties to their values.
Each value is a {{domxref("CSSStyleValue")}} object and often a more specific type that lets you work with the parts of the value.
For example, `10px` is a {{domxref("CSSUnitValue")}}, which has properties for the number and the unit.
The {{domxref("CSSStyleDeclaration")}} interface gives you the same kind of information, but with the values as strings.

You can get a `StylePropertyMapReadOnly` in the following ways:

- For an element's [computed values](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#computed_value), call its {{domxref("Element.computedStyleMap", "computedStyleMap()")}} method.
  The map is updated when the element's styles change.
- In a [paint worklet](/en-US/docs/Web/API/CSS_Painting_API/Guide), use the map that is passed to the `paint()` function.
  It contains only the properties that the worklet asked for.

To change the values, use a {{domxref("StylePropertyMap")}}, such as an element's {{domxref("HTMLElement.attributeStyleMap", "attributeStyleMap")}} or a style rule's {{domxref("CSSStyleRule.styleMap", "styleMap")}}.
It has all of the properties and methods of `StylePropertyMapReadOnly` and adds methods for setting and removing values.

You can iterate over the map with a {{jsxref("Statements/for...of", "for...of")}} loop, which gives you a `[property, values]` pair for each property.
The `values` item is always an array, because some properties accept a list of values.

A [shorthand property](/en-US/docs/Web/CSS/Guides/Cascade/Shorthand_properties), such as {{cssxref("margin")}}, isn't included when you iterate over the map.
Instead, you get the properties that it sets, such as {{cssxref("margin-top")}}.
You can still pass the name of a shorthand property to `has()`, `get()`, and `getAll()`.

## Examples

### Listing all computed styles

This example lists all of the computed styles of a paragraph.

The HTML contains the paragraph and an empty list for the output:

```html
<p>
  This is a paragraph with some text. We can add some CSS, or not. The style map
  will include all the default and inherited CSS property values.
</p>
<dl id="output"></dl>
```

The CSS sets some custom properties and uses one of them to set the {{cssxref("line-height")}}:

```css
p {
  --some-variable: 1.6em;
  --some-other-variable: translateX(33vw);
  --another-variable: 42;
  line-height: var(--some-variable);
}
```

The JavaScript gets the paragraph's style map, then adds the name and values of each property to the list:

```js
// get the element
const myElement = document.querySelector("p");

// get the <dl> we'll be populating
const stylesList = document.querySelector("#output");

// Retrieve all computed styles with computedStyleMap()
const stylePropertyMap = myElement.computedStyleMap();

// iterate through the map of all the properties and values, adding a <dt> and <dd> for each
for (const [property, values] of stylePropertyMap) {
  // properties
  const cssProperty = document.createElement("dt");
  cssProperty.innerText = property;
  stylesList.appendChild(cssProperty);

  // values
  const cssValue = document.createElement("dd");
  cssValue.innerText = values;
  stylesList.appendChild(cssValue);
}
```

{{EmbedLiveSample("Listing all computed styles", 120, 300)}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
