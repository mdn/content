---
title: "`param()` CSS function"
short-title: param()
slug: Web/CSS/Reference/Values/param
page-type: css-function
status:
  - experimental
browser-compat: css.types.param
sidebar: cssref
---

{{SeeCompatTable}}

The **`param()`** [CSS](/en-US/docs/Web/CSS) [function](/en-US/docs/Web/CSS/Reference/Values/Functions) is used to set link parameters. It can be used in the {{cssxref("link-parameters")}} CSS property, in the URL fragment of an external resource, or in the [`<url-modifier>`](/en-US/docs/Web/CSS/Reference/Values/url_function#url-modifier) of the `url()` CSS function.

## Syntax

```css
/* a single value */
param(--color: red);

/* multiple values */
param(--color1: red),
param(--color2: blue),
param(--color3: green);
```

## Values

- [`<dashed-ident>`](/en-US/docs/Web/CSS/Reference/Values/dashed-ident)
  - : A `<dashed-ident>` is a user-defined variable that is used as an identifier in the {{cssxref("env")}} CSS function to update the value.

- `<declaration-value>` {{optional_inline}}
  - : The value to pass to the linked resource, separated from the parameter name by a colon. For a `<dashed-ident>` parameter, `param(--color)` uses the value of the `--color` custom property on the element. Use `param(--color:)` to pass an explicitly empty value.

## Formal syntax

{{CSSSyntax}}

## Examples

All of the following examples use the same SVG file, which has attributes set with {{cssxref("env")}} CSS function.

```svg
<!-- example of the code in the external SVG file -->
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect
    width="100"
    height="100"
    stroke="env(--color1, chartreuse)"
    stroke-width="10"
    fill="env(--color2, darkgreen)"
   />
</svg>
```

### Using `link-parameters` property

In this example the SVG attributes are updated with the {{cssxref("link-parameters")}} CSS property and `param()` function.

```html
<div class="squares">
  <img
    class="original"
    src="square.svg"
    alt="A square with a chartreuse border and a dark green fill." />
  <img
    class="greyscale"
    src="square.svg"
    alt="A square with a slate grey border and a light grey fill." />
  <img
    class="high-contrast"
    src="square.svg"
    alt="A square with a fuchsia border and a yellow fill." />
</div>
```

```css hidden
.squares {
  height: 200px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}
img {
  height: 100%;
}
```

```css-nolint
.greyscale {
  link-parameters:
    param(--color1: slategrey),
    param(--color2: lightgrey);
  &:hover {
    link-parameters:
      param(--color1: lightgrey),
      param(--color2: slategrey);
  }
}
.high-contrast {
  link-parameters:
    param(--color1: fuchsia),
    param(--color2: yellow);
  &:hover {
    link-parameters:
      param(--color1: yellow),
      param(--color2: fuchsia);
  }
}
```

{{EmbedLiveSample('using_link-parameters_property', '100%', '210px')}}

### Using `param()` in a URL fragment

In this example the SVG attributes are updated by passing the `param()` function into the URL fragment of the [`src`](/en-US/docs/Web/HTML/Reference/Elements/img#src) attribute of the {{htmlelement("img")}} HTML element.

```html-nolint
<img
  src="square.svg#:~:param(--color1:slategrey)&param(--color2:lightgrey)"
  alt="A square with a slate grey border and a light grey fill."
/>
```

### Using `param()` with `background-image` property

In this example the SVG attributes are updated by passing the `param()` function into the {{cssxref("url","url()")}} data type of the {{cssxref("background-image")}} CSS property.

```css-nolint
.foo {
  background-image: url(
    "square.svg"
    param(--color1: slategrey)
    param(--color2: lightgrey)
  );
}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("link-parameters")}}
- {{cssxref("env")}}
