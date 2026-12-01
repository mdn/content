---
title: "`ident()` CSS function"
short-title: ident()
slug: Web/CSS/Reference/Values/ident_function
page-type: css-function
browser-compat: css.types.ident
sidebar: cssref
---

The **`ident()`** [CSS](/en-US/docs/Web/CSS) [function](/en-US/docs/Web/CSS/Reference/Values/Functions) builds an {{cssxref("ident", "identifier")}} by joining together strings, integers, and other identifiers. It is most useful for generating names, such as a unique {{cssxref("view-transition-name")}} or {{cssxref("anchor-name")}} for each element.

## Syntax

```css
/* Basic usage */
ident("item-" 1)
ident(card "-" 2)

/* With functions */
ident("item-" sibling-index())
ident(var(--id) "-title")

/* With a <dashed-ident> */
ident(-- attr(id))
```

### Parameters

The `ident()` function accepts one or more values, separated by spaces. Each value can be one of the following:

- {{cssxref("string")}}
  - : A quoted string, such as `"item-"`.
- {{cssxref("integer")}}
  - : An integer, such as `1`.
- {{cssxref("ident")}}
  - : An identifier, such as `card`.

### Return value

An identifier made of all of the values joined together, in order.

## Description

Many CSS properties take a name, given as a {{cssxref("custom-ident")}} or a {{cssxref("dashed-ident")}}, to connect related styles together. For example, {{cssxref("view-transition-name")}} identifies an element in a [view transition](/en-US/docs/Web/API/View_Transition_API), and {{cssxref("anchor-name")}} identifies an element used in [anchor positioning](/en-US/docs/Web/CSS/Guides/Anchor_positioning). Some of these names need to be unique for each element, which usually means writing a separate rule for each element, or setting the names with inline styles.

The `ident()` function lets you build these names in CSS from other values. It joins its values together, in order, to make an identifier. Strings are added without their quotes, so `ident("item-" 1)` returns the identifier `item-1`. Each value can also be written as a function that produces a string, an integer, or an identifier, such as {{cssxref("var()")}}, {{cssxref("attr()")}}, or {{cssxref("sibling-index()")}}.

For example, you can combine a shared prefix with {{cssxref("sibling-index()")}} to give every element in a list its own `view-transition-name`:

```css
.item {
  /* vtn-1, vtn-2, vtn-3, … */
  view-transition-name: ident("vtn-" sibling-index());
}
```

You can also use values from other elements. In the following example, each card's `id` attribute is stored in a custom property, which is then used in the `view-transition-name` of the card and of its heading:

```css
.card[id] {
  /* For example: card1, card2, card3, … */
  --id: attr(id);
  view-transition-name: ident(var(--id));

  h1 {
    /* For example: card1-title, card2-title, card3-title, … */
    view-transition-name: ident(var(--id) "-title");
  }
}
```

In this example, the {{cssxref("attr()")}} function returns the `id` attribute as a string, and `ident()` turns that string into an identifier. For a single attribute, you could use `attr(id type(<custom-ident>))` instead. However, `ident()` lets you combine values from several sources, such as a custom property inherited from a parent element and a string.

To create a `<dashed-ident>`, such as the name of an anchor, use `--` as the first value:

```css
.element {
  anchor-name: ident(-- attr(id));
}
```

### Substitution

The `ident()` function works like {{cssxref("var()")}}: it is replaced with the identifier it builds before the property value is checked. A declaration that uses `ident()` is valid as long as the `ident()` function itself is written correctly. The identifier is built when the element's [computed value](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#computed_value) is determined, after functions like `var()` and `attr()` have been replaced.

If any of the values doesn't produce a string, an integer, or an identifier at that point, or if the result isn't a valid identifier, for example because it's empty, the declaration is [invalid at computed-value time](/en-US/docs/Web/CSS/Guides/Syntax/Error_handling#invalid_custom_properties).

## Formal syntax

{{csssyntax}}

## Examples

### Placing grid items by name

This example demonstrates how to use `ident()` to place each item in a grid by matching it to a named grid area.

#### HTML

We include a grid container with four numbered items.

```html
<div class="grid">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
</div>
```

#### CSS

The grid defines four areas named `item-1` to `item-4`, arranged in reverse order. Each item's {{cssxref("grid-area")}} is built from the string `"item-"` and the item's position among its siblings, returned by {{cssxref("sibling-index()")}}. The other styles are hidden for brevity.

```css
.grid {
  display: grid;
  grid-template-areas:
    "item-4 item-3"
    "item-2 item-1";
}

.item {
  grid-area: ident("item-" sibling-index());
}
```

```css hidden
.grid {
  gap: 0.5rem;
  width: 200px;
}

.item {
  padding: 1rem;
  background-color: lightblue;
  font-size: 1.5rem;
  text-align: center;
}
```

```css hidden
@layer no-support {
  @supports not (grid-area: ident("item-" 1)) {
    body::before {
      content: "Your browser doesn't support the ident() function";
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

{{EmbedLiveSample("Placing grid items by name", "", 200)}}

The first item is placed in the `item-1` area, which is in the bottom-right corner of the grid, so the items appear in reverse order.

### Choosing a custom property based on an attribute

This example demonstrates how to use `ident()` to choose which custom property to use, based on the value of an HTML attribute.

#### HTML

We include four badges. Each badge has a `data-status` attribute describing its status. The last badge has a status that doesn't have a matching color.

```html
<span class="badge" data-status="success">Passed</span>
<span class="badge" data-status="warning">Flaky</span>
<span class="badge" data-status="error">Failed</span>
<span class="badge" data-status="pending">Pending</span>
```

#### CSS

We define a color for each status as a custom property on the {{cssxref(":root")}} element. Each badge's {{cssxref("background-color")}} uses {{cssxref("var()")}} to look up the custom property whose name is built by `ident()` from the string `"--status-"` and the badge's `data-status` attribute, returned by {{cssxref("attr()")}}. If there is no matching custom property, the `gray` fallback value is used. The other styles are hidden for brevity.

```css
:root {
  --status-success: forestgreen;
  --status-warning: darkgoldenrod;
  --status-error: firebrick;
}

.badge {
  background-color: var(ident("--status-" attr(data-status)), gray);
}
```

```css hidden
.badge {
  display: inline-block;
  margin: 0.25rem;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  color: white;
  font: bold 1.25rem sans-serif;
}

@layer no-support {
  @supports not (grid-area: ident("item-" 1)) {
    body::before {
      content: "Your browser doesn't support the ident() function";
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

{{EmbedLiveSample("Choosing a custom property based on an attribute", "", 100)}}

The first three badges use the color of their matching custom property. The `pending` status doesn't have a matching custom property, so the last badge uses the `gray` fallback.

Without `ident()`, you would need to write a separate `[data-status="…"]` selector for each status. With `ident()`, a single rule covers every status, and adding a status only requires adding a new custom property.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("ident")}} data type
- {{cssxref("custom-ident")}}
- {{cssxref("dashed-ident")}}
- {{cssxref("attr()")}}
- {{cssxref("sibling-index()")}}
- [CSS values and units](/en-US/docs/Web/CSS/Guides/Values_and_units) module
