---
title: CSSVariableReferenceValue
slug: Web/API/CSSVariableReferenceValue
page-type: web-api-interface
browser-compat: api.CSSVariableReferenceValue
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`CSSVariableReferenceValue`** interface of the [CSS Typed Object Model API](/en-US/docs/Web/API/CSS_Typed_OM_API) represents a {{cssxref("var", "var()")}} function in a CSS property value, such as `var(--main-color, blue)`.

## Constructor

- {{domxref("CSSVariableReferenceValue.CSSVariableReferenceValue", "CSSVariableReferenceValue()")}}
  - : Creates a new `CSSVariableReferenceValue` object.

## Instance properties

- {{domxref("CSSVariableReferenceValue.variable", "variable")}}
  - : Represents the name of the [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*).
- {{domxref("CSSVariableReferenceValue.fallback", "fallback")}} {{ReadOnlyInline}}
  - : Returns the value to use if the custom property isn't available, or `null` if there's no fallback.

## Instance methods

None.

## Description

A `CSSVariableReferenceValue` holds the two parts of a `var()` function: the name of a custom property and an optional fallback.
For example, in `var(--main-color, blue)`, the name is `--main-color` and the fallback is `blue`.
The object doesn't hold the value of the custom property.

A property value that contains `var()` functions is represented by a {{domxref("CSSUnparsedValue")}}.
Its items are `CSSVariableReferenceValue` objects for the `var()` functions, and strings for the text around them.
For example, `10px var(--gap, 5px)` is represented by a `CSSUnparsedValue` that contains two items: the string `"10px "` and a `CSSVariableReferenceValue`.

You get a `CSSUnparsedValue` when you read a value like this from an element's {{domxref("HTMLElement.attributeStyleMap", "attributeStyleMap")}} or a style rule's {{domxref("CSSStyleRule.styleMap", "styleMap")}}.
To set a property to a value like this, create the `CSSUnparsedValue` yourself.
You can't set a property directly to a `CSSVariableReferenceValue`.

The map returned by {{domxref("Element.computedStyleMap", "computedStyleMap()")}} doesn't contain any `CSSVariableReferenceValue` objects, because the browser has already replaced each `var()` function with a value.

The fallback is also a `CSSUnparsedValue`, so it can contain other `CSSVariableReferenceValue` objects.
For example, in `var(--main-color, var(--other-color, blue))`, the fallback contains a `CSSVariableReferenceValue` for `var(--other-color, blue)`.

## Examples

### Reading a variable reference from an inline style

This example reads an inline style that contains a `var()` function, then logs the name and fallback of the variable reference.

```html
<p id="text" style="color: var(--main-color, blue)">Some text</p>
```

```js
const text = document.getElementById("text");
const color = text.attributeStyleMap.get("color");
const variableRef = color[0];

console.log(color.length); // 1
console.log(variableRef.variable); // "--main-color"
console.log(variableRef.fallback.toString().trim()); // "blue"
```

The `color` value is a `CSSUnparsedValue` with one item, because there's no other text around the `var()` function.
The fallback is converted to a string and trimmed, because it can include the space before `blue`.

### Switching between two custom properties

This example shows how to create a `CSSVariableReferenceValue`, change the custom property it refers to, and use it to set a CSS property.
It switches a box between two colors, which are stored in custom properties.
This example is for demonstration: if you only need to switch between two styles, it's simpler to define them in CSS and toggle a class with {{domxref("Element.classList", "classList")}}.

The code that logs the results is hidden, because it isn't relevant to the example.

#### HTML

First, we define the box and the button that switches its color.

```html
<div id="color-box"></div>
<button id="switch-button">Switch color</button>
```

```html hidden
<pre id="log"></pre>
```

#### CSS

The following CSS defines a custom property for each color.
The box starts with the color from `--cool-color`.

```css
#color-box {
  --cool-color: steelblue;
  --warm-color: orange;
  width: 120px;
  height: 60px;
  margin-bottom: 1rem;
  background-color: var(--cool-color);
}
```

```css hidden
#log {
  height: 80px;
  overflow: scroll;
  padding: 0.5rem;
  border: 1px solid black;
}
```

#### JavaScript

```js hidden
const logElement = document.querySelector("#log");
function log(text) {
  logElement.innerText = `${logElement.innerText}${text}\n`;
  logElement.scrollTop = logElement.scrollHeight;
}
```

Next, we get a reference to the box and create a `CSSVariableReferenceValue` for `--cool-color`.

```js
const colorBox = document.getElementById("color-box");
const variableRef = new CSSVariableReferenceValue("--cool-color");
```

Then, we get the button and add a click handler.
The handler changes the `variable` property to the name of the other custom property.
It then wraps the `CSSVariableReferenceValue` in a {{domxref("CSSUnparsedValue")}} and uses {{domxref("HTMLElement.attributeStyleMap", "attributeStyleMap")}} to set the result as the box's inline `background-color`.

```js
const switchButton = document.getElementById("switch-button");
switchButton.addEventListener("click", () => {
  variableRef.variable =
    variableRef.variable === "--cool-color" ? "--warm-color" : "--cool-color";

  colorBox.attributeStyleMap.set(
    "background-color",
    new CSSUnparsedValue([variableRef]),
  );
  log(`variable: ${variableRef.variable}`);
});
```

#### Result

Click the **Switch color** button to change the color of the box.

{{EmbedLiveSample("Switching between two custom properties", "", 240)}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using CSS custom properties (variables)](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
