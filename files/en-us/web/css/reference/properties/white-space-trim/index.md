---
title: "`white-space-trim` CSS property"
short-title: white-space-trim
slug: Web/CSS/Reference/Properties/white-space-trim
page-type: css-property
browser-compat: css.properties.white-space-trim
sidebar: cssref
---

The **`white-space-trim`** [CSS](/en-US/docs/Web/CSS) property specifies whether {{Glossary("whitespace", "white space")}} at the start and end of an element, or immediately before and after it, is removed.

> [!NOTE]
> The `white-space-trim`, {{CSSxRef("white-space-collapse")}}, and {{CSSxRef("text-wrap-mode")}} properties can be declared together using the {{CSSxRef("white-space")}} shorthand property.

{{InteractiveExample("CSS Demo: white-space-trim")}}

```css interactive-example-choice
white-space-trim: none;
```

```css interactive-example-choice
white-space-trim: discard-inner;
```

```html interactive-example
<section class="default-example" id="default-example">
  <pre id="example-element">

  function greet() {
    return "Hello!";
  }

</pre>
</section>
```

```css interactive-example
#example-element {
  border: 2px dashed #999999;
  font-size: 1.25rem;
  text-align: left;
  width: 16rem;
}
```

## Syntax

```css
/* Keyword values */
white-space-trim: none;
white-space-trim: discard-before;
white-space-trim: discard-after;
white-space-trim: discard-inner;

/* Multiple keywords */
white-space-trim: discard-before discard-after;
white-space-trim: discard-inner discard-after;
white-space-trim: discard-before discard-after discard-inner;

/* Global values */
white-space-trim: inherit;
white-space-trim: initial;
white-space-trim: revert;
white-space-trim: revert-layer;
white-space-trim: unset;
```

### Values

The `white-space-trim` property is specified as either the keyword `none`, or one or more of the `discard-before`, `discard-after`, and `discard-inner` keywords, in any order.

- `none`
  - : No white space is removed. This is the default.
- `discard-before`
  - : Collapses all [collapsible](/en-US/docs/Web/CSS/Guides/Text/Whitespace#collapsing_and_transformation) white space immediately before the start of the element.
- `discard-after`
  - : Collapses all collapsible white space immediately after the end of the element.
- `discard-inner`
  - : Removes white space at the start and end of the element. For block containers, the browser removes all white space at the start of the element up to and including the last line break before the first non-white-space character, and all white space at the end of the element starting from the first line break after the last non-white-space character. Indentation on the first line of content is kept. For other elements, such as inline boxes, the browser removes all white space at the start and end of the element.

## Description

The source code of a document often contains white space that is there only to make the code easier to read, such as line breaks and indentation between tags. Usually this white space is [collapsed](/en-US/docs/Web/CSS/Guides/Text/Whitespace) and has little effect on the rendered page. However, when white space is preserved, or when content is added with [generated content](/en-US/docs/Web/CSS/Reference/Properties/content), it can produce unwanted gaps. The `white-space-trim` property lets you remove white space at the edges of an element without editing the source code.

The `discard-before` and `discard-after` values affect the white space outside the element, before and after it. They only remove white space that is collapsible, so they have no effect on white space that is preserved by {{cssxref("white-space-collapse")}}.

The `discard-inner` value affects the white space inside the element, at its start and end. It removes white space whether or not it is collapsible, which makes it useful for preformatted text. For example, you can lay out the content of a {{htmlelement("pre")}} element on separate lines from its start and end tags, without adding blank lines to the rendered output.

White space trimming happens before white space is collapsed. Removing white space can change where lines are allowed to wrap, because a space between two words is a place where a line can break.

The `white-space-trim` property applies to inline boxes and block containers, and isn't inherited.

### Using with the `white-space` shorthand

The `white-space-trim` property is a longhand of the {{cssxref("white-space")}} shorthand property, along with {{cssxref("white-space-collapse")}} and {{cssxref("text-wrap-mode")}}. As with other shorthands, any longhand that is omitted from a `white-space` declaration is reset to its initial value. The special `white-space` keywords `normal`, `pre`, `pre-wrap`, and `pre-line` also set `white-space-trim` to `none`.

This means that if you declare `white-space` after `white-space-trim`, the `white-space-trim` value is reset:

```css
/* white-space-trim is reset to none */
pre {
  white-space-trim: discard-inner;
  white-space: pre;
}

/* white-space-trim is discard-inner */
pre {
  white-space: pre;
  white-space-trim: discard-inner;
}
```

You can also set all three longhands in a single `white-space` declaration:

```css
pre {
  white-space: preserve nowrap discard-inner;
}
```

## Formal definition

{{cssinfo}}

## Formal syntax

{{csssyntax}}

## Examples

### Removing blank lines from preformatted text

In this example, we have two {{htmlelement("pre")}} elements with the same content. In the source code, the content starts and ends with a blank line. The first element uses the default value of `none`, while the second element sets `white-space-trim: discard-inner`.

#### HTML

```html
<div class="container">
  <pre class="none">

  some
preformatted

  text

</pre>
  <pre class="discard-inner">

  some
preformatted

  text

</pre>
</div>
```

#### CSS

```css
.container {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: flex-start;
}

pre {
  margin: 0;
  border: 2px dashed #999999;
}

.discard-inner {
  white-space-trim: discard-inner;
}
```

#### Result

{{EmbedLiveSample("Removing blank lines from preformatted text", "", 250)}}

In the first box, the blank lines at the start and end of the content are preserved, because white space is preserved in `<pre>` elements.

In the second box, `white-space-trim: discard-inner` removes the blank lines at the start and end of the content. The indentation at the start of the first line of text and the blank line in the middle of the content are kept.

### Creating a comma-separated list

In this example, we display the items of an HTML list on one line, separated by commas. The commas are added with the {{cssxref("::before")}} pseudo-element.

#### HTML

```html
<ul class="none">
  <li>Apples</li>
  <li>Bananas</li>
  <li>Cherries</li>
</ul>
<ul class="discard-before">
  <li>Apples</li>
  <li>Bananas</li>
  <li>Cherries</li>
</ul>
```

#### CSS

```css
ul {
  padding: 0;
  font-size: 1.25rem;
}

li {
  display: inline;
}

li + li::before {
  content: ", ";
}

.discard-before li + li::before {
  white-space-trim: discard-before;
}
```

#### Result

{{EmbedLiveSample("Creating a comma-separated list", "", 150)}}

In the first list, the line breaks between the `<li>` elements in the source code are rendered as spaces. As a result, there is a space before each comma.

In the second list, `white-space-trim: discard-before` on the `::before` pseudo-element removes the white space before each comma, so the items are separated correctly.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("white-space")}}
- {{cssxref("white-space-collapse")}}
- {{cssxref("text-wrap-mode")}}
- [Handling whitespace in CSS](/en-US/docs/Web/CSS/Guides/Text/Whitespace)
- [CSS text module](/en-US/docs/Web/CSS/Guides/Text)
