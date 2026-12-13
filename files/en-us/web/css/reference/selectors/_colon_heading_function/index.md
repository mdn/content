---
title: "`:heading()` CSS pseudo-class"
short-title: :heading()
slug: Web/CSS/Reference/Selectors/:heading_function
page-type: css-pseudo-class
status:
  - experimental
browser-compat: css.selectors.headingfunction
sidebar: cssref
---

{{SeeCompatTable}}

The **`:heading()`** [CSS](/en-US/docs/Web/CSS) [pseudo-class](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes) function represents all [heading elements](/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) whose levels match a comma-separated list of integers. This allows you to style elements at specific heading levels at once, rather than matching and styling them individually.

> [!NOTE]
> The `:heading()` functional pseudo-class has the same [specificity](/en-US/docs/Web/CSS/Guides/Cascade/Specificity#how_is_specificity_calculated) as a class selector, that is, `0-1-0`. For example, `section:heading()` has a specificity of `0-1-1`.

## Syntax

```css-nolint
:heading( <integer># ) {
  /* ... */
}
```

### Parameters

- `<integer>#`
  - : One or more comma-separated {{cssxref("&lt;integer&gt;")}} values representing the heading levels to match, from `1` to `9`.

## Description

The `:heading()` functional pseudo-class matches only the heading elements, `<h1>` through `<h6>`. It matches each heading by its computed heading level. This level is the number in the element's name plus any [`headingoffset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset) values on the element and its ancestors, up to and including the nearest element with the [`headingreset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingreset) attribute. So the `h1` [type selector](/en-US/docs/Web/CSS/Reference/Selectors/Type_selectors) and `:heading(1)` don't always match the same elements. For example, `h1:heading(3)` matches an `<h1>` element inside an element with `headingoffset="2"`. Levels 7 to 9 can only come from offsets, because HTML has no heading element above `<h6>`.

Elements that use [`role="heading"`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/heading_role) are not matched, and the [`aria-level`](/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-level) attribute doesn't change the level that `:heading()` matches.

## Examples

### Selecting specific heading levels

In this example, a comma-separated list of values is used to target headings at odd-numbered levels (`<h1>` and `<h3>`) and even-numbered levels (`<h2>` and `<h4>`).

```html
<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
```

```css
:heading(1, 3) {
  color: tomato;
}
:heading(2, 4) {
  color: slateblue;
}
```

{{EmbedLiveSample("selecting_specific_heading_levels", "", "215")}}

### Matching headings whose level is offset

In this example, the same `<h1>` markup appears twice. The second `<h1>` is inside a {{htmlelement("section")}} element with `headingoffset="1"`, so its computed heading level is 2 and it matches `:heading(2)` instead of `:heading(1)`.

```html
<h1>Page title</h1>
<section headingoffset="1">
  <h1>Section title</h1>
</section>
```

```css
:heading(1) {
  color: tomato;
}
:heading(2) {
  color: slateblue;
}
```

{{EmbedLiveSample("matching_headings_whose_level_is_offset", "", "170")}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref(":heading")}}
- [`headingoffset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset) HTML global attribute
- [`headingreset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingreset) HTML global attribute
