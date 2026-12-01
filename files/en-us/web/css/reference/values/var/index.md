---
title: "`var()` CSS function"
short-title: var()
slug: Web/CSS/Reference/Values/var
page-type: css-function
browser-compat: css.types.var
sidebar: cssref
---

The **`var()`** [CSS](/en-US/docs/Web/CSS) [function](/en-US/docs/Web/CSS/Reference/Values/Functions) can be used to insert the value of a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*) (sometimes called a "CSS variable") instead of any part of a value of another property.

The `var()` function cannot be used in property names, selectors or anything else besides property values. (Doing so usually produces invalid syntax, or else a value whose meaning has no connection to the variable.)

{{InteractiveExample("CSS Demo: var()")}}

```css interactive-example-choice
border-color: var(--color-a);
```

```css interactive-example-choice
border-color: var(--color-b);
```

```css interactive-example-choice
border-color: var(--color-c);
```

```html interactive-example
<section class="default-example" id="default-example">
  <div id="example-element">
    Three color options have been set on the :root use these to change the
    border color.
  </div>
</section>
```

```css interactive-example
:root {
  --color-a: pink;
  --color-b: green;
  --color-c: rebeccapurple;
}

#example-element {
  border: 10px solid black;
  padding: 10px;
}
```

## Syntax

```css
/* Basic usage */
var(--custom-prop);

/* With fallback */
var(--custom-prop,);  /* empty value as fallback */
var(--custom-prop, initial); /* initial value of the property as fallback */
var(--custom-prop, red);
var(--custom-prop, var(--default-value));
var(--custom-prop, var(--default-value, red));

/* Nested function in the first argument */
var(var(--custom-prop-name));
```

The first argument to the function is the name of the custom property to be substituted. The name can also come from a nested substitution function, such as another `var()`. The nested function is substituted first, and its result is used as the name. For example, if `--prop-name` is set to `--color`, `var(var(--prop-name))` is the same as `var(--color)`. An optional second argument to the function serves as a fallback value. The fallback is used when the referenced custom property doesn't have a usable value — what the specification calls the {{Glossary("guaranteed_invalid_value", "guaranteed-invalid value")}}. In practice, this means the fallback is used when:

- The custom property hasn't been declared on a rule that applies to the element, and it isn't registered (with {{cssxref("@property")}}) with an `initial-value` descriptor.
- The custom property is set to the [`initial`](/en-US/docs/Web/CSS/Reference/Values/initial) keyword and isn't a registered custom property with an `initial-value`. Setting a non-registered custom property to `initial` resets it to the {{Glossary("guaranteed_invalid_value", "guaranteed-invalid value")}}.
- The custom property's declared value is [invalid at computed-value time](/en-US/docs/Web/CSS/Guides/Syntax/Error_handling#invalid_custom_properties) — for example, because of a cyclic dependency between custom properties — and the property is non-registered or is registered with the universal `*` syntax.

If the custom property is registered with {{cssxref("@property")}} using a non-universal `syntax` and an `initial-value`, that initial value is substituted when no other declaration applies. The fallback is _not_ used in that case.

The other [CSS-wide keywords](/en-US/docs/Web/CSS/Reference/Values/Data_types#css-wide_keywords) — `inherit`, `unset`, `revert`, `revert-layer`, and `revert-rule` — behave in the same way when set as a custom property value as they do on any other property. They can resolve the custom property to an inherited or previously-cascaded value rather than to the {{Glossary("guaranteed_invalid_value", "guaranteed-invalid value")}}, so they don't necessarily trigger the fallback. For example, if `--foo` is set to `revert-layer` in one cascade layer and to a color in another layer, `var(--foo)` resolves to the color value instead of using the fallback.

The syntax of the fallback, like that of custom properties, allows commas. For example, `var(--foo, red, blue)` defines a fallback of `red, blue`; that is, anything between the first comma and the end of the function is considered a fallback value.

### Values

- `<custom-property-name>`
  - : A custom property's name represented by an identifier that starts with two dashes. Custom properties are solely for use by authors and users; CSS will never give them a meaning beyond what is presented here. A nested substitution function, such as `var()`, can stand in for the name if it resolves to one.

- `<declaration-value>`
  - : A fallback value for the custom property, used when the referenced custom property has the {{Glossary("guaranteed_invalid_value", "guaranteed-invalid value")}} (see the [Syntax](#syntax) section above for the conditions under which this happens). This value may contain any character except some characters with special meaning like newlines, unmatched closing brackets, i.e., `)`, `]`, or `}`, top-level semicolons, or exclamation marks. The fallback value can itself be a custom property using the `var()` syntax. If the fallback value is omitted, and the custom property has the {{Glossary("guaranteed_invalid_value", "guaranteed-invalid value")}}, the `var()` function resolves to an [invalid value](#invalid_values).

    > [!NOTE]
    > `var(--a,)` is valid, specifying that if the `--a` custom property has the guaranteed-invalid value, the `var()` should be replaced with nothing.

## Formal syntax

{{CSSSyntax}}

## Examples

### Using a custom property set on :root

#### CSS

```css
:root {
  --main-bg-color: pink;
}

body {
  background-color: var(--main-bg-color);
}
```

#### Result

{{EmbedLiveSample("Using a custom property set on :root")}}

Here, the value of the `background-color` property has been set via the custom property `--main-bg-color`. So the background color of the HTML body will be pink.

### Using a custom property before it is set

#### CSS

```css
body {
  background-color: var(--main-bg-color);
}

:root {
  --main-bg-color: pink;
}
```

#### Result

{{EmbedLiveSample("Using a custom property before it is set")}}

In this example, the background color of the HTML body will be pink even though the custom property is set later.

### Using a custom property set in another file

#### HTML

```html
<!doctype html>
<html lang="en-US">
  <head>
    <meta charset="utf-8" />
    <link rel="stylesheet" href="1.css" />
    <link rel="stylesheet" href="2.css" />
  </head>
  <body></body>
</html>
```

#### CSS

```css
/* 1.css */
body {
  background-color: var(--main-bg-color);
}
```

```css
/* 2.css */
:root {
  --main-bg-color: pink;
}
```

#### Result

{{EmbedLiveSample("Using a custom property set in another file")}}

The background color of the HTML body will be pink in this case even though the custom property is declared in another file.

### Custom properties with fallbacks for use when the property has not been set

#### HTML

```html
<div class="component">
  <h1 class="header">Header</h1>
  <p class="text">Text</p>
</div>
```

#### CSS

```css
/* In the component's style: */
.component .header {
  /* header-color isn't set, and so remains blue, the fallback value */
  color: var(--header-color, blue);
}

.component .text {
  color: var(--text-color, black);
}

/* In the larger application's style: */
.component {
  --text-color: #008800;
}
```

#### Result

{{EmbedLiveSample("Custom properties with fallbacks for use when the property has not been set")}}

Since `--header-color` isn't set, the text "Header" will be blue, the fallback value.

### Using a custom property as a fallback

#### CSS

```css
:root {
  --backup-bg-color: teal;
}

body {
  background-color: var(--main-bg-color, var(--backup-bg-color, white));
}
```

#### Result

{{EmbedLiveSample("Using a custom property as a fallback")}}

Since `--main-bg-color` isn't set, the body's `background-color` will fall back to `--backup-bg-color`, which is teal.

### Using a custom property to choose the custom property name

#### CSS

```css
:root {
  --dark-bg-color: black;
  --light-bg-color: white;
  --bg-color-name: --dark-bg-color;
}

body {
  background-color: var(var(--bg-color-name));
}
```

#### Result

{{EmbedLiveSample("Using a custom property to choose the custom property name")}}

The nested `var(--bg-color-name)` is substituted first and produces `--dark-bg-color`. The outer `var()` then substitutes that custom property, so the body's `background-color` is black. Changing `--bg-color-name` to `--light-bg-color` makes the background white.

### Invalid values

`var()` functions can resolve to invalid values if:

- The custom property is not defined and no fallback value is provided.
- The custom property is defined but its value is an invalid value for the property it is used in.

When this happens, the property is treated as if it has value {{cssxref("unset")}}. This is because variables can't "fail early" like other syntax errors can, so by the time the user agent realizes a property value is invalid, it has already thrown away the other cascaded values.

For example:

#### HTML

```html
<p class="p1">Undefined variable</p>
<p class="p2">Invalid variable</p>
<p class="p3">Invalid literal color</p>
```

#### CSS

```css
p {
  color: red;
}

.p1 {
  color: var(--invalid-color);
}

.p2 {
  --invalid-color: 20px;
  color: var(--invalid-color);
}

.p3 {
  color: 20px;
}
```

#### Result

{{EmbedLiveSample("Invalid values")}}

Note how the paragraphs using `var()` are reset to the default black, but the paragraph with an invalid literal color is still red, because the `color: 20px` declaration is simply ignored.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("env","env(…)")}} – read‑only environment variables controlled by the user‑agent.
- [Using CSS custom properties (variables)](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- {{cssxref("@property")}} at-rule
- [Registering CSS custom properties](/en-US/docs/Web/CSS/Guides/Properties_and_values_API/Registering_properties)
- [CSS custom properties for cascading variables](/en-US/docs/Web/CSS/Guides/Cascading_variables) module
