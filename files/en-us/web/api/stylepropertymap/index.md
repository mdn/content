---
title: StylePropertyMap
slug: Web/API/StylePropertyMap
page-type: web-api-interface
browser-compat: api.StylePropertyMap
---

{{APIRef("CSS Typed Object Model API")}}

The **`StylePropertyMap`** interface of the [CSS Typed Object Model API](/en-US/docs/Web/API/CSS_Typed_OM_API) represents a [CSS declaration block](/en-US/docs/Web/CSS/Guides/Syntax/Introduction#css_declaration_blocks) that can be read and changed, such as the styles in a CSS rule or an element's `style` attribute.

{{InheritanceDiagram}}

> [!NOTE]
> This interface is only available on the window thread; unlike other interfaces in this API it cannot be accessed in {{domxref("Worker")}} or {{domxref("Worklet")}} contexts.
> Worklets receive a read-only snapshot of an element's style through {{domxref("StylePropertyMapReadOnly")}}.

## Instance properties

_Also inherits properties from its parent interface, {{DOMxRef("StylePropertyMapReadOnly")}}._

## Instance methods

_Also inherits methods from its parent interface, {{DOMxRef("StylePropertyMapReadOnly")}}._

- {{DOMxRef("StylePropertyMap.append()")}}
  - : Adds one or more values to the end of a CSS property's list of values.
- {{DOMxRef("StylePropertyMap.clear()")}}
  - : Removes all properties from the map.
- {{DOMxRef("StylePropertyMap.delete()")}}
  - : Removes a CSS property from the map.
- {{DOMxRef("StylePropertyMap.set()")}}
  - : Sets the value of a CSS property.

## Description

You can get a `StylePropertyMap` in the following ways:

- For an element's inline styles, use its {{domxref("HTMLElement.attributeStyleMap", "attributeStyleMap")}} property.
  This is also available on {{domxref("SVGElement.attributeStyleMap", "SVG", "", "nocode")}} and {{domxref("MathMLElement.attributeStyleMap", "MathML", "", "nocode")}} elements.
- For a rule in a stylesheet, use the {{domxref("CSSStyleRule.styleMap", "styleMap")}} property of the {{domxref("CSSStyleRule")}}.

The map contains only the properties that are set in the `style` attribute or the rule.
Changing the map changes the inline styles or the rule.

When you set a value, you can pass a {{domxref("CSSStyleValue")}} (or derived) object or a string.
When you read the value, you get an object, even if you set it with a string.

## Examples

### Changing inline styles

This example uses a `StylePropertyMap` to change the styles in a button's [`style`](/en-US/docs/Web/HTML/Reference/Global_attributes/style) attribute.
It sets two properties, then adds a background image and removes it.
It uses `has()` to check whether the background image is in the map.

```html
<button>Styled button</button>
```

```html hidden
<pre id="log"></pre>
```

```css hidden
#log {
  height: 80px;
  overflow: scroll;
  padding: 0.5rem;
  border: 1px solid black;
}
```

```js hidden
const logElement = document.querySelector("#log");
function log(text) {
  logElement.innerText += `${text}\n`;
}
```

```js
const buttonEl = document.querySelector("button");
const styleMap = buttonEl.attributeStyleMap;

log(`styleMap type: ${styleMap.constructor.name}`);

// Set two properties
styleMap.set("padding-top", CSS.px(10));
styleMap.set("background-color", "gold");

// Add a background image, which is drawn on top of the background color
styleMap.append(
  "background-image",
  "linear-gradient(180deg, transparent, rgb(0 0 0 / 20%))",
);

log(`Has background-image: ${styleMap.has("background-image")}`);

// Remove the background image
styleMap.delete("background-image");

log(`Has background-image after delete: ${styleMap.has("background-image")}`);
```

{{EmbedLiveSample("Changing inline styles", 120, 220)}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
