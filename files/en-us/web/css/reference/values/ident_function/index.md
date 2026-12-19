---
title: "`ident()` CSS function"
short-title: ident()
slug: Web/CSS/Reference/Values/ident_function
page-type: css-function
browser-compat: css.types.ident
sidebar: cssref
---

The **`ident()`** [CSS](/en-US/docs/Web/CSS) [function](/en-US/docs/Web/CSS/Reference/Values/Functions) builds an {{cssxref("ident")}} by joining together strings, integers, and other identifiers.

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

This function accepts one or more space-separated values from the following list:

- {{cssxref("string")}}
  - : A sequence of characters surrounded by either double (`"`) or single (`'`) quotes.
- {{cssxref("integer")}}
  - : A positive or negative whole number.
- {{cssxref("ident")}}
  - : A sequence of characters without quotes.

### Return value

An {{cssxref("ident")}} made of all of the values joined together, in order.

## Description

The `ident()` function creates an {{cssxref("ident")}} by joining together the space-separated strings, integers, and other identifiers passed to it. It is most useful for generating names, such as a unique {{cssxref("view-transition-name")}} or {{cssxref("anchor-name")}} for each element.

Many CSS properties take a name, given as a {{cssxref("custom-ident")}} or a {{cssxref("dashed-ident")}}, to connect related styles together. For example, {{cssxref("view-transition-name")}} identifies an element in a [view transition](/en-US/docs/Web/API/View_Transition_API), and {{cssxref("anchor-name")}} identifies an element used in [anchor positioning](/en-US/docs/Web/CSS/Guides/Anchor_positioning). Some of these names need to be unique for each element, which usually means writing a separate rule for each element, or setting the names with inline styles.

The `ident()` function lets you build these names in CSS from other values. Strings are added without their quotes, so `ident("item-" 1)` returns the identifier `item-1`. Each value can also be written as a function that produces a string, an integer, or an identifier, such as {{cssxref("var()")}}, {{cssxref("attr()")}}, or {{cssxref("sibling-index()")}}.

For example, the following declaration combines a shared prefix with {{cssxref("sibling-index()")}} to give every element in a list its own `view-transition-name`, such as `vtn-1`, `vtn-2`, and `vtn-3`:

```css
.item {
  view-transition-name: ident("vtn-" sibling-index());
}
```

You can also use values from other elements. In the following example, each card's `id` attribute is stored in a custom property. The custom property is then used to build the `view-transition-name` of the card, such as `card1`, and of its heading, such as `card1-title`:

```css
.card[id] {
  --id: attr(id);
  view-transition-name: ident(var(--id));

  h1 {
    view-transition-name: ident(var(--id) "-title");
  }
}
```

To create a {{cssxref("dashed-ident")}}, such as the name of an anchor, use `--` as the first value. In the following example, the {{cssxref("attr()")}} function returns each element's `id` attribute as a string, and `ident()` joins `--` and that string into a `<dashed-ident>`, such as `--card1`:

```css
.element {
  anchor-name: ident(-- attr(id));
}
```

If you only need the value of a single attribute as a `<custom-ident>`, you could use `attr(id type(<custom-ident>))` instead, which parses the `id` attribute as a `<custom-ident>` instead of returning it as a string. However, `ident()` lets you combine values from several sources, such as `--` and an attribute, or a custom property inherited from a parent element and a string.

### Substitution

Like {{cssxref("var()")}}, `ident()` is a _substitution function_. This means the browser replaces the `ident()` function with the identifier it builds, before checking whether the property value is valid. As a result, a declaration that uses `ident()` is valid as long as the `ident()` function itself is written correctly. The identifier is built when the element's [computed value](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#computed_value) is determined, after functions like `var()` and `attr()` have been replaced.

If any of the values doesn't produce a string, an integer, or an identifier at that point, or if the result isn't a valid identifier, for example because it's empty, the declaration is [invalid at computed-value time](/en-US/docs/Web/CSS/Guides/Syntax/Error_handling#invalid_custom_properties). Unlike an invalid declaration, it isn't ignored in favor of other declarations: the property is set to its [inherited](/en-US/docs/Web/CSS/Guides/Cascade/Inheritance) value if it's an inherited property, or to its [initial](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#initial_value) value otherwise.

## Formal syntax

{{csssyntax}}

## Examples

### Pairing elements with anchor positioning

This example demonstrates how to use `ident()` with {{cssxref("sibling-index()")}} to connect elements in one list to the elements at the same position in another list, using [anchor positioning](/en-US/docs/Web/CSS/Guides/Anchor_positioning).

#### HTML

We include two lists: a list of pins, and a list of labels for those pins.

```html
<ul class="pins">
  <li></li>
  <li></li>
  <li></li>
</ul>

<ul class="labels">
  <li>Start</li>
  <li>Checkpoint</li>
  <li>Finish</li>
</ul>
```

#### CSS

Each pin's {{cssxref("anchor-name")}} is built from the string `"--pin-"` and the pin's position among its siblings, returned by `sibling-index()`. Because the string starts with `--`, the result is a {{cssxref("dashed-ident")}}, such as `--pin-1`. Each label's {{cssxref("position-anchor")}} is built in the same way, so the label is positioned above the pin at the same position in the other list. The other styles are hidden for brevity.

```css
.pins li {
  anchor-name: ident("--pin-" sibling-index());
}

.labels li {
  position: absolute;
  position-anchor: ident("--pin-" sibling-index());
  position-area: top;
}
```

```css hidden
body {
  padding-top: 3rem;
  font-family: sans-serif;
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.pins {
  display: flex;
  justify-content: space-between;
  max-width: 30rem;
  padding: 0.5rem 0;
  border-top: 4px dotted gray;
}

.pins li {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background-color: royalblue;
}

.labels li {
  margin-bottom: 0.5rem;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  background-color: wheat;
  white-space: nowrap;
}

@layer no-support {
  @supports not (anchor-name: ident("--pin-" 1)) {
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

{{EmbedLiveSample("Pairing elements with anchor positioning", "", 150)}}

Each label is positioned above its pin. Without `ident()`, you would need to write a separate `anchor-name` and `position-anchor` rule for each pin and label.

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
  font-family: monospace;
}

@layer no-support {
  @supports not (color: var(ident("--x" attr(y)))) {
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
