---
title: "`line-clamp` CSS property"
short-title: line-clamp
slug: Web/CSS/Reference/Properties/line-clamp
page-type: css-property
browser-compat: css.properties.line-clamp
sidebar: cssref
---

The **`line-clamp`** [CSS](/en-US/docs/Web/CSS) property allows limiting of the contents of a {{Glossary("block")}} element to the specified number of lines, with an ellipsis (U+2026) added to the end of the last displayed line to indicate content has been truncated. Optionally, it allows removing the ellipsis, or replacing the ellipsis with an arbitrary string.

## Syntax

```css
/* Keyword value */
line-clamp: none;

/* <integer> value only */
line-clamp: 3;
line-clamp: 10;

/* <integer> and <'block-ellipsis'> values */
line-clamp: 3 no-ellipsis;
line-clamp: 10 "… (there is extra content)";

/* <'block-ellipsis'> value only */
line-clamp: no-ellipsis;
line-clamp: "… (there is extra content)";
line-clamp: auto; /* no effect unless element height is limited */

/* Global values */
line-clamp: inherit;
line-clamp: initial;
line-clamp: revert;
line-clamp: revert-layer;
line-clamp: unset;
```

### Values

The value can be one to four space-separated values from the following list:

- `none`
  - : The content is not clamped. This keyword cannot be combined with any of the other values, and is the default value.
- {{cssxref("integer")}} {{optional_inline}}
  - : The number of lines after which content is clamped. This must be greater than 0.
- `auto` {{optional_inline}}
  - : Causes the element to clamp to the last line box before its clamp point, and the `<’block ellipsis’>` value to be `no-ellipsis`. This only causes clamping when the height of the element is constrained to be shorter than needed to display all of its contents, such as with the {{CSSxRef("max-height")}} property.
- `<’block-ellipsis’>` {{optional_inline}}
  - : Affects the content inserted at the end of the last displayed line. This can be one of the following values:
    - `ellipsis`
      - : Adds an ellipsis (character U+2026) at the end of the last line of text if the content is truncated, also truncating a character from that line if needed to make space. This is the default behavior.
    - `no-ellipsis`
      - : No ellipsis (character U+2026) is added if the content is truncated.
    - {{cssxref("string")}}
      - : Specifies a string to be inserted at the end of the last line, truncating characters from that line as needed. An empty string behaves like the `no-ellipsis` value. Browsers may truncate this string if it is very long.
    > [!NOTE]
    > If a `<’block-ellipsis’>` value is given without an accompanying `<integer>` value, it will not be used unless the content is clamped by the height of the element or its container.
- `-webkit-legacy`
  - : Causes the behavior of `line-clamp` to reproduce the older, non-standard behavior first introduced in WebKit. This only has effect if the element's {{CSSxRef("display")}} value is either `-webkit-box` or `-webkit-inline-box`, and its `-webkit-box-orient` property value is `vertical`; otherwise, it is ignored. Use of this keyword is discouraged.

## Description

`line-clamp` is used to limit the block size (height in horizontal languages; width in vertical languages) of an element to exactly fit a given or computed number of line boxes of the element's content, and optionally to add an indication that the content has been truncated. This prevents parts of lines of text from being clipped through in a hidden-overflow situation, or text simply spilling out of the element box when overflow is visible.

The point along the element's block axis where the bottom of the last line box sits is called the _clamp point_. For example, in an element given `line-clamp: 3;` where the first three box lines are each 20 pixels tall, the clamp point will be at 60 pixels. If the first line box is increased to 25 pixels tall, say by an inflated first-letter, then the clamp point will be at 65 pixels (25 + 20 + 20).

Note that, while there can be an indicator that text has been truncated (by default, an ellipsis), there is no mechanism to access the content that was removed past the clamp point. Therefore, `line-clamp` should only be used when it is possible to access the removed content through other means, such as an expansion widget or a link to a page containing the full content.

In essence, `auto` line clamping in conjunction with a block size restriction on the element functions as an extra `max-block-size`/`max-height`, in that it will constrain the content to be a maximum of some number of lines of text that will fit inside the constrained block size. Thus, declaring `line-clamp: auto; max-block-size: 100px;` will yield a content block size at or below the specified 100 pixels. In an unmodified browser setup, this would likely be the last multiple of `16px` that is less than `100px` (96 pixels, the height of six lines of text at a 16-pixel font size) but could be some other number if any of the clamped lines include inline images, superscripts, or other content that pushes the block size of line boxes higher.

> [!NOTE]
> As of December 2026, this property is planned to be a shorthand for longhand properties that individually deal with the maximum number of lines, ellipsis handling, and possibly continuation behavior, but it is currently treated as a longhand of its own.

## Formal definition

{{CSSInfo}}

## Formal syntax

{{CSSSyntax}}

## Examples

### Truncating content with an ellipsis or a custom string

In this example, there are three cards, each with a different `line-clamp` value:

- The first has only an `<integer>` to restrict the number of lines.
- The second has an `<integer>` and the `no-ellipsis` value.
- The third has an `<integer>` and a custom `<string>`.

#### HTML

```html
<section>
  <div class="card">
    <h2>number of lines</h2>
    <p class="integer">
      In this card, the <em>number of lines</em> is specified by an
      <code>&lt;integer&gt;</code>. Any content that does not fit is truncated
      and an ellipsis is shown.
    </p>
  </div>
  <div class="card">
    <h2>no ellipsis</h2>
    <p class="no-ellipsis">
      In this card, an <code>&lt;integer&gt;</code> and a
      <em>no-ellipsis</em> value are specified. Any content that does not fit is
      truncated and no ellipsis is shown.
    </p>
  </div>
  <div class="card">
    <h2>custom string</h2>
    <p class="string">
      In this card, an <code>&lt;integer&gt;</code> and a <em>string</em> value
      are specified. Any content that does not fit is truncated and the custom
      string is shown instead of an ellipsis.
    </p>
  </div>
</section>
```

#### CSS

```css hidden
/* layout for the cards */
section {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 0.5rem;
  justify-content: space-between;
}
em {
  color: tomato;
}
.card {
  padding: 0.2rem;
  border: 1px solid tomato;
  border-radius: 0.2rem;
  max-width: 250px;
}
```

```css
.integer {
  line-clamp: 2;
  overflow: hidden;
}
.no-ellipsis {
  line-clamp: 2 no-ellipsis;
  overflow: hidden;
}
.string {
  line-clamp: 2 "… (text continues)";
  overflow: hidden;
}
```

#### Result

{{EmbedLiveSample("truncating_content_with_an_ellipsis_or_a_custom_string", "100%", "150")}}

### Automatic line clamping

This example demonstrates how the `auto` value interacts with element height.

#### HTML

```html
<section>
  <div class="card">
    <h2>unclamped</h2>
    <p>
      In this card, the paragraph’s <em>clamping point</em> is specified by an
      <code>auto</code> keyword, but the element’s height has not been
      constrained, either by being given a height or confined to a container
      that is not tall enough. The content will thus not be clamped.
    </p>
  </div>
  <div class="card">
    <h2>height clamped</h2>
    <p class="auto-height">
      In this card, the paragraph’s <em>clamping point</em> is specified by an
      <code>auto</code> keyword, and the element’s height has been specified as
      <code>105px</code>. Any content that does not fit is truncated and an
      ellipsis is shown.
    </p>
  </div>
  <div class="card">
    <h2>max-height clamped</h2>
    <p class="auto-maxheight">
      In this card, the paragraph’s <em>clamping point</em> is specified by an
      <code>auto</code> keyword, and the element’s maximum height has been
      specified as <code>5.9lh</code>. Any content that does not fit is
      truncated and an ellipsis is shown.
    </p>
  </div>
</section>
```

#### CSS

```css hidden
/* layout for the cards */
section {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 0.5rem;
  justify-content: space-between;
  align-items: start;
}
em {
  color: tomato;
}
.card {
  padding: 0.2rem;
  border: 1px solid tomato;
  border-radius: 0.2rem;
}
```

```css
.auto-height {
  line-clamp: auto;
  height: 105px;
  overflow: hidden;
}
.auto-maxheight {
  line-clamp: auto;
  max-height: 5.9lh;
  overflow: hidden;
}
```

#### Result

{{EmbedLiveSample("Automatic_line_clamping", "100%", "250")}}

### Truncating a paragraph with the legacy property

This example uses the legacy `-webkit-line-clamp` property with `display` set to `-webkit-box`.

> [!NOTE]
> When using the legacy `-webkit-line-clamp` property, you will also want to set {{cssxref("overflow")}} to `hidden`, otherwise the content is not clipped, although an ellipsis is still shown after the specified number of lines.

#### HTML

```html
<p>
  In this example the <code>-webkit-line-clamp</code> property is set to
  <code>3</code>, which means the text is clamped after three lines. An ellipsis
  will be shown at the point where the text is clamped.
</p>
```

#### CSS

```css
p {
  width: 300px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}
```

#### Result

{{EmbedLiveSample("Truncating_a_paragraph_with_the_legacy_property", "100%", "130")}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Line Clampin' (Truncating Multiple Line Text)](https://css-tricks.com/line-clampin/)
