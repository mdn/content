---
title: "`outline-offset` CSS property"
short-title: outline-offset
slug: Web/CSS/Reference/Properties/outline-offset
page-type: css-property
browser-compat: css.properties.outline-offset
sidebar: cssref
---

The **`outline-offset`** [CSS](/en-US/docs/Web/CSS) property sets the amount of space between an [outline](/en-US/docs/Web/CSS/Reference/Properties/outline) and the edge or border of an element.

{{InteractiveExample("CSS Demo: outline-offset")}}

```css interactive-example-choice
outline-offset: 4px;
```

```css interactive-example-choice
outline-offset: 0.6rem;
```

```css interactive-example-choice
outline-offset: 12px;
outline: 5px dashed blue;
```

```css interactive-example-choice
outline-offset: inset;
```

```html interactive-example
<section class="default-example" id="default-example">
  <div class="transition-all" id="example-element">
    This is a box with an outline around it.
  </div>
</section>
```

```css interactive-example
#example-element {
  border: 4px dashed crimson;
  outline: 0.75em solid rgb(65 105 225 / 50%);
  padding: 0.75em;
  width: 80%;
  height: 100px;
}
```

## Syntax

```css
/* <length> values */
outline-offset: 3px;
outline-offset: 0.2em;

/* Keyword value */
outline-offset: inset;

/* Global values */
outline-offset: inherit;
outline-offset: initial;
outline-offset: revert;
outline-offset: revert-layer;
outline-offset: unset;
```

### Values

This property is specified as a single value from the following list:

- {{cssxref("&lt;length&gt;")}}
  - : Specifies the width of the space between the element and its outline. A negative value places the outline inside the element. A value of `0` places the outline so that there is no space between it and the element.
- `inset`
  - : Specifies that the outline is placed inside the element's border edge, insetting the outline by the outline's own thickness.

## Description

An outline is a line that is drawn around an element, outside the border edge.

Negative values and the `inset` keyword shrink the outline, so that it's drawn within the element's border box. However large the negative offset, the outline doesn't shrink beyond the point where its outside edges are twice the outline's width apart, so that the outline can always be drawn.

The `inset` keyword places the outline inside the element's border edge, inset by the outline's own thickness. This lets you draw an outline inside the element's border box whatever the outline's width, including when the browser chooses the thickness of its default focus outline, as is the case with {{cssxref("outline-style", "outline-style: auto")}}. Using `inset` is equivalent to setting `outline-offset` to the negative of the outline's width. For example, `outline-offset: -4px` insets a `4px` wide outline in the same way. However, you would need a different declaration for each outline width, and you would need to update it every time the outline's width changes.

To prevent websites from using the thickness of the default outline to help identify users (a technique known as {{glossary("fingerprinting")}}), `inset` always computes to the keyword itself rather than to a length.

## Accessibility

When an outline is used as a focus indicator, the 3:1 contrast ratio defined in [Success Criterion 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) requires the {{cssxref("outline-color")}} be measured against the color of the background. The `outline-offset` creates a transparent space between the element's edge and its outline, through which the parent element's background shows. The offset outline is drawn either over whatever is behind the element or, with a negative offset or `inset`, over the element's own background, which may change the color the ratio is measured against.

When you use an outline as a focus indicator, test your focused outline inside a container that clips its overflow and inside a {{glossary("scroll container")}}. A positive offset can move the outline outside such an ancestor, where part of the indicator is cut off. [Success Criterion 2.4.11 Focus Not Obscured (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum) requires that the focused component not be entirely hidden, and [Success Criterion 2.4.13 Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance) sets a minimum area for the indicator itself.

## Formal definition

{{cssinfo}}

## Formal syntax

{{csssyntax}}

## Examples

### Setting outline offset in pixels

#### HTML

```html
<p>Gallia est omnis divisa in partes tres.</p>
```

#### CSS

```css
p {
  outline: 1px dashed red;
  outline-offset: 10px;
  background: yellow;
  border: 1px solid blue;
  margin: 15px;
}
```

#### Result

{{EmbedLiveSample('Setting_outline_offset_in_pixels')}}

### Drawing the outline inside the element

This example demonstrates how to use `inset` to draw an outline inside an element.

#### HTML

We include two {{htmlelement("button")}} elements. The second button has a class, which we use to apply `outline-offset: inset`.

```html
<button>Default offset</button> <button class="inset">Inset offset</button>
```

#### CSS

We give both buttons an `8px` dashed {{cssxref("border")}} and a `4px` semi-transparent {{cssxref("outline")}}, so that you can see where they overlap. As the default value of `outline-offset` is `0`, the outlines are drawn outside the borders by default. We then set `outline-offset: inset` on the `inset` button, to draw its outline inside the border edge, inset by the outline's thickness. The other styles are hidden for brevity.

```css
button {
  border: 8px dashed crimson;
  outline: 4px solid rgb(65 105 225 / 50%);
}

.inset {
  outline-offset: inset;
}
```

```css hidden
button {
  margin: 1rem;
  padding: 1rem 1.5rem;
  background-color: wheat;
  font-size: 1.25rem;
}

@layer no-support {
  @supports not (outline-offset: inset) {
    body::before {
      content: "Your browser doesn't support the inset value for outline-offset";
      background-color: wheat;
      display: block;
      text-align: center;
      padding: 1rem 0;
      margin-bottom: 1rem;
    }
  }
}
```

#### Result

{{EmbedLiveSample('Drawing the outline inside the element', "", 150)}}

The outline is drawn on the outside of the first button's border. This is the outline's default position. With `inset` specified, the second button's `4px` outline is drawn inside the button's border edge, on top of the outer half of its `8px` border.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("outline")}}
- {{cssxref("outline-width")}}
- {{cssxref("outline-style")}}
- {{cssxref("outline-color")}}
