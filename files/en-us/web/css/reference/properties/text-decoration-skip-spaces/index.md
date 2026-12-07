---
title: "`text-decoration-skip-spaces` CSS property"
short-title: text-decoration-skip-spaces
slug: Web/CSS/Reference/Properties/text-decoration-skip-spaces
page-type: css-property
browser-compat: css.properties.text-decoration-skip-spaces
sidebar: cssref
---

The **`text-decoration-skip-spaces`** [CSS](/en-US/docs/Web/CSS) property specifies which space characters (plus {{cssxref("word-spacing")}} and {{cssxref("letter-spacing")}}), if any, are skipped when drawing text decoration lines such as underlines.

`text-decoration-skip-spaces` is not part of the {{cssxref("text-decoration")}} shorthand.

{{InteractiveExample("CSS Demo: text-decoration-skip-spaces")}}

```css interactive-example-choice
text-decoration-skip-spaces: none;
```

```css interactive-example-choice
text-decoration-skip-spaces: start end;
```

```css interactive-example-choice
text-decoration-skip-spaces: all;
```

```html interactive-example
<section id="default-example">
  <p>
    <span class="transition-all" id="example-element"
      >&nbsp;&nbsp;&nbsp;Three more words&nbsp;&nbsp;&nbsp;</span
    >
  </p>
</section>
```

```css interactive-example
p {
  text-decoration: underline;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 2em;
  color: red;
  text-decoration: underline blue solid 4px;
}
```

## Syntax

```css
/* Single keyword */
text-decoration-skip-spaces: none;
text-decoration-skip-spaces: all;
text-decoration-skip-spaces: start;
text-decoration-skip-spaces: end;

/* Two keywords */
text-decoration-skip-spaces: start end;

/* Global keywords */
text-decoration-skip-spaces: inherit;
text-decoration-skip-spaces: initial;
text-decoration-skip-spaces: revert;
text-decoration-skip-spaces: revert-layer;
text-decoration-skip-spaces: unset;
```

### Values

This property is specified as one of the following keyword values, or the keywords `start` and `end` separated by a space (in any order):

- `none`
  - : Text decorations are skipped for no spaces in the text.
- `all`
  - : Text decorations are skipped for all spaces in the text.
- `start`
  - : Text decorations are skipped for all spaces at the start of the text.
- `end`
  - : Text decorations are skipped for all spaces at the end of the text.

The default value is `start end`, which causes text decorations to be skipped for spaces at the start and end of the text, but not in between words.

## Description

The `text-decoration-skip-spaces` property controls which spaces are skipped when drawing text decorations. This includes all space characters, plus {{cssxref("letter-spacing")}} and {{cssxref("word-spacing")}} set on the text. There are some caveats to be aware of:

- `letter-spacing` is only ever skipped at the end of a line of text.
- U+202F NARROW NO-BREAK SPACE characters are never skipped.
- Breaking space characters (such as normal spaces) collapse at the start and end of text boxes by default, therefore they are not skipped in those places, unless you set a property to stop the collapsing, such as {{cssxref("white-space")}} with value `pre` or `pre-wrap`.
- Space that appears between two adjacent text elements is not skipped.

The default value is `start end`, which skips spaces at the start and end of lines of text, but not in the middle, between words. You can also use `start` and `end` on their own, to skip spaces only at the start or end of the text, `all` to skip spaces between words as well as at the start and end, or `none` to skip no spaces.

The behavior of `text-decoration-skip-spaces` follows the {{cssxref("direction")}} and {{cssxref("writing-mode")}} of the text. For example, if the text direction is `ltr`, `text-decoration-skip-spaces: end` will skip spaces at the right-hand end of the text; if the text direction is `rtl`, it will skip spaces at the left-hand end.

## Formal definition

{{CSSInfo}}

## Formal syntax

{{csssyntax}}

## Examples

### Basic `text-decoration-skip-spaces` usage

This example demonstrates the effect of different `text-decoration-skip-spaces` values.

#### HTML

We include three {{htmlelement("p")}} elements, each with the same content that includes non-breaking spaces at the start, middle, and end. Each one has a different `class` set:

```html-nolint live-sample___basic-usage
<p class="none">    Spaces at the start, in the middle, and at the end    </p>
<p class="start-end">    Spaces at the start, in the middle, and at the end    </p>
<p class="all">    Spaces at the start, in the middle, and at the end    </p>
```

#### CSS

We set all the paragraphs to have a solid blue underline `text-decoration`, and set `white-space: pre-wrap` to stop the edge spaces from collapsing. We then set different `text-decoration-skip-spaces` values on them, based on their class names.

```css live-sample___basic-usage
p {
  text-decoration: underline solid blue 2px;
  white-space: pre-wrap;
}

.none {
  text-decoration-skip-spaces: none;
}

.start-end {
  text-decoration-skip-spaces: start end;
}

.all {
  text-decoration-skip-spaces: all;
}
```

```css hidden live-sample___basic-usage
html {
  font-family: sans-serif;
  font-size: 1.5rem;
}

p {
  position: relative;
  margin-top: 35px;
}

p::before {
  position: absolute;
  font-size: 14px;
  top: -25px;
  left: 30px;
  color: white;
  background-color: blue;
  padding: 2px 5px;
}

.none::before {
  content: "text-decoration-skip-spaces: none";
}

.start-end::before {
  content: "text-decoration-skip-spaces: start end";
}

.all::before {
  content: "text-decoration-skip-spaces: all";
}

@supports not (text-decoration-skip-spaces: none) {
  body::before {
    content: "Your browser does not support the text-decoration-skip-spaces property.";
    background-color: wheat;
    text-align: center;
    padding: 1rem 0;

    z-index: 1;
    position: fixed;
    inset: 25% 0 auto;
  }
}
```

#### Result

{{embedlivesample("basic-usage", "100%", "220")}}

A `text-decoration-skip-spaces` value of `none` causes no skipping — the underline is drawn across all spaces. The default `start end` value causes skipping at the start and end of the text line, but not in the middle, whereas the `all` value causes all spaces to be skipped.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref('text-decoration')}}
- {{cssxref('text-decoration-skip-ink')}}
