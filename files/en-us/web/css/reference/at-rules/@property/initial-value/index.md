---
title: "`initial-value` CSS at-rule descriptor"
short-title: initial-value
slug: Web/CSS/Reference/At-rules/@property/initial-value
page-type: css-at-rule-descriptor
browser-compat: css.at-rules.property.initial-value
sidebar: cssref
---

The **`initial-value`** descriptor of the {{cssxref("@property")}} [at-rule](/en-US/docs/Web/CSS/Guides/Syntax/At-rules) specifies the initial value for the registered [CSS custom property](/en-US/docs/Web/CSS/Reference/Properties/--*).
It is a required descriptor unless the {{cssxref("@property/syntax", "syntax")}} descriptor value is the universal syntax (`*`).
If required but missing or invalid, the entire `@property` rule is invalid and ignored.

## Syntax

```css
/* Set initial color value */
initial-value: rebeccapurple;

/* Set initial length value */
initial-value: 16px;
```

### Values

A value that matches the type specified in the {{cssxref("@property/syntax", "syntax")}} descriptor.
For example, if `syntax` is `<color>`, then the `initial-value` must be a valid {{cssxref("color")}} value.

If the value of the `syntax` descriptor is not the universal syntax definition, the `initial-value` descriptor has to be a {{Glossary("computationally independent")}} value. This means the value can be converted into a computed value without depending on other values, except for "global" definitions independent of CSS. For example, `10px` is computationally independent—it doesn't change when converted to a computed value. `2in` is also valid, because `1in` is always equivalent to `96px`. However, `3em` is not valid, because the value of an `em` is dependent on the parent's {{cssxref("font-size")}}.

## Formal definition

{{cssinfo}}

## Formal syntax

{{csssyntax}}

## Examples

### Setting an initial value for a custom property

This example shows how to define a custom property `--my-color` with an initial color value of `#c0ffee`. This initial value will be used when the property is not inherited (`inherits: false`) and no other value is set on the element.

```css
@property --my-color {
  syntax: "<color>";
  inherits: false;
  initial-value: #c0ffee;
}
```

Using [JavaScript](/en-US/docs/Web/JavaScript) {{domxref('CSS.registerProperty_static', 'CSS.registerProperty()')}}:

```js
window.CSS.registerProperty({
  name: "--my-color",
  syntax: "<color>",
  inherits: false,
  initialValue: "#c0ffee",
});
```

### Setting an initial value using `random()`

In this example the {{cssxref("random")}} CSS function is set to choose a random degree between `-12deg` and `12deg`. Without a [`fixed <number>`](/en-US/docs/Web/CSS/Reference/Values/random-key#fixed_number) or [`<dashed-ident>`](/en-US/docs/Web/CSS/Reference/Values/dashed-ident) the `random()` CSS function defaults to [`auto`](/en-US/docs/Web/CSS/Reference/Values/random-key#the_auto_keyword) which is equivalent to specifying `element-scoped property-index-scoped` which means the `random()` would not behave as computationally independent.

```html hidden
<div></div>
```

```css hidden
div {
  width: 100px;
  aspect-ratio: 1/1;
  margin: 10px;
  background-color: tomato;
}
```

```css
@property --my-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: random(fixed 0.2, -12deg, 12deg);
}
div {
  rotate: var(--my-angle);
}
```

{{EmbedLiveSample('setting_an_initial_value_using_random', '100%', '120px')}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- Other {{cssxref("@property")}} descriptors: {{cssxref("@property/inherits","inherits")}} and {{cssxref("@property/syntax", "syntax")}}
- [Registering CSS custom properties](/en-US/docs/Web/CSS/Guides/Properties_and_values_API/Registering_properties)
- [CSS Properties and Values API](/en-US/docs/Web/API/CSS_Properties_and_Values_API)
- [CSS Painting API](/en-US/docs/Web/API/CSS_Painting_API)
- [CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API)
- [Houdini APIs](/en-US/docs/Web/API/Houdini_APIs)
