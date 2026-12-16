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

```css interactive-example-choice
white-space-trim: discard-before discard-after;
```

```css interactive-example-choice
white-space-trim: discard-before discard-after discard-inner;
```

```html interactive-example
<section class="default-example" id="default-example">
  <p>Before <span id="example-element"> inline text </span> after</p>
</section>
```

```css interactive-example
p {
  font-size: 1.5rem;
}

#example-element {
  background-color: wheat;
}

@supports not (white-space-trim: discard-inner) {
  body::before {
    content: "Your browser doesn't support the white-space-trim property.";
    background-color: wheat;
    display: block;
    text-align: center;
    padding: 1rem 0;
    margin-bottom: 1rem;
  }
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

This property is specified as either the keyword `none`, or one or more of the `discard-before`, `discard-after`, and `discard-inner` keywords, in any order.

- `none`
  - : No white space is removed. This is the default.
- `discard-before`
  - : Removes all [collapsible](/en-US/docs/Web/CSS/Guides/Text/Whitespace#collapsing_and_transformation) white space immediately before the start of the element.
- `discard-after`
  - : Removes all collapsible white space immediately after the end of the element.
- `discard-inner`
  - : Removes all white space at the start and end of the element's content, including white space that is preserved.

## Description

The source code of a document often contains white space that is there only to make the code easier to read, such as line breaks and indentation between tags. Usually this white space is [collapsed](/en-US/docs/Web/CSS/Guides/Text/Whitespace) and has little effect on the rendered page. However, it can still produce unwanted gaps, for example next to content added with [generated content](/en-US/docs/Web/CSS/Reference/Properties/content), or at the start and end of a {{htmlelement("pre")}} element, where white space is preserved. The `white-space-trim` property lets you remove white space at the edges of an element without editing the source code.

### Collapsible and preserved white space

Whether white space is removed depends on the `white-space-trim` value, and on whether the white space is _collapsible_ or _preserved_, as set by the {{cssxref("white-space-collapse")}} property:

- `discard-before` and `discard-after` remove the white space outside the element, immediately before and after it. They only remove collapsible white space. Preserved white space isn't removed.
- `discard-inner` removes the white space inside the element, at the start and end of its content. It removes both collapsible and preserved white space.

The white space before and after an element isn't part of the element itself. Whether it's collapsible depends on the `white-space-collapse` value of the element that contains it, not of the element that `white-space-trim` is set on. For example, if a {{htmlelement("span")}} element with `white-space-trim: discard-before` is inside a paragraph that has `white-space-collapse: preserve`, the space before the `<span>` is preserved, so it isn't removed.

### Trimming white space inside an element

For inline boxes, such as a `<span>` element, `discard-inner` removes all white space at the start and end of the element's content. For block containers, such as a `<pre>` element, the white space is removed up to and including the last line break before the first character that isn't white space, and from the first line break after the last character that isn't white space. This keeps any indentation at the start of the first line of content. For example, you can write the content of a `<pre>` element on separate lines from its start and end tags, without adding blank lines to the rendered output. See [Removing blank lines from preformatted text](#removing_blank_lines_from_preformatted_text) for an example.

White space is removed before the remaining white space is collapsed. Removing white space can change where lines are allowed to wrap, because a space between two words is a place where a line can break.

### Using with the `white-space` shorthand

The `white-space-trim` property is a longhand of the {{cssxref("white-space")}} shorthand property, along with {{cssxref("white-space-collapse")}} and {{cssxref("text-wrap-mode")}}. As with other shorthands, any longhand that is omitted from a `white-space` declaration is reset to its initial value. The special `white-space` keywords `normal`, `pre`, `pre-wrap`, and `pre-line` also set `white-space-trim` to `none`.

This means that if you declare `white-space` after `white-space-trim`, the `white-space-trim` value is reset. In the following example, the `.reset` rule declares `white-space` last, so its `white-space-trim` value is reset to `none`. The `.kept` rule declares `white-space-trim` last, so it keeps its `discard-inner` value:

```css
.reset {
  white-space-trim: discard-inner;
  white-space: pre;
}

.kept {
  white-space: pre;
  white-space-trim: discard-inner;
}
```

You can also set all three longhands in a single `white-space` declaration. The following example sets `white-space-collapse` to `preserve`, `text-wrap-mode` to `nowrap`, and `white-space-trim` to `discard-inner`:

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

This example demonstrates how to use `discard-inner` to lay out the content of a {{htmlelement("pre")}} element on separate lines from its tags, without adding blank lines to the rendered output.

#### HTML

We include two `<pre>` elements with the same content. In the source code, the content starts and ends with a blank line. The elements have different classes, which we use to apply different `white-space-trim` values.

```html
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
```

#### CSS

We give the `<pre>` elements a {{cssxref("border")}}, so that you can see where their content starts and ends. The first element uses the default value of `none`, and the second element sets `white-space-trim: discard-inner`. The other styles are hidden for brevity.

```css
pre {
  border: 2px dashed gray;
}

.discard-inner {
  white-space-trim: discard-inner;
}
```

```css hidden
body {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: flex-start;
}

pre {
  margin: 0;
}
```

```css hidden
@layer no-support {
  @supports not (white-space-trim: discard-inner) {
    body::before {
      content: "Your browser doesn't support the white-space-trim property";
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

{{EmbedLiveSample("Removing blank lines from preformatted text", "", 250)}}

In the first box, the blank lines at the start and end of the content are rendered, because white space is preserved in `<pre>` elements. In the second box, `discard-inner` removes them. The indentation at the start of the first line of text and the blank line in the middle of the content are kept.

### Creating a comma-separated list

This example demonstrates how to use `discard-before` to display the items of a list on one line, separated by commas.

#### HTML

We include two lists with the same items. Each list item is on its own line in the source code. The lists have different classes, which we use to apply different `white-space-trim` values.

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

We display the list items inline, and add a comma before every item except the first using the {{cssxref("::before")}} pseudo-element. In the second list, we set `white-space-trim: discard-before` on the `::before` pseudo-element. The other styles are hidden for brevity.

```css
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

```css hidden
ul {
  padding: 0;
  font-size: 1.25rem;
}
```

```css hidden
@layer no-support {
  @supports not (white-space-trim: discard-inner) {
    body::before {
      content: "Your browser doesn't support the white-space-trim property";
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

{{EmbedLiveSample("Creating a comma-separated list", "", 150)}}

In the first list, the line breaks between the `<li>` elements in the source code are rendered as spaces, so there's a space before each comma. In the second list, `discard-before` removes the white space before each comma, so the items are separated correctly.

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
