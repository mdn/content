---
title: "`inherit()` CSS function"
short-title: inherit()
slug: Web/CSS/Reference/Values/inherit_function
page-type: css-function
browser-compat: css.types.inherit
sidebar: cssref
---

The **`inherit()`** [CSS](/en-US/docs/Web/CSS) [function](/en-US/docs/Web/CSS/Reference/Values/Functions) returns the parent element's value for the [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*) specified, or the fallback value.

## Syntax

```css
/* Basic usage */
inherit(--depth)
inherit(--theme-color)

/* With a fallback */
inherit(--depth, 0)
inherit(--theme-color, black)

/* With an empty fallback */
inherit(--spacing,)
```

### Parameters

This function accepts the following parameters:

- {{cssxref("dashed-ident", "&lt;custom-property-name&gt;")}}
  - : The name of the custom property whose value you want to get from the parent element.
- `<fallback>` {{optional_inline}}
  - : The value to use if the parent element doesn't have a value for the custom property. It can be any CSS value, including a space-separated list of values, or it can be empty.

### Return value

The parent element's [computed value](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#computed_value) of the custom property, if the parent element has a value for it. Otherwise, the fallback value, if one is provided.

If the parent element has no value for the custom property and no fallback value is provided, the declaration is [invalid at computed-value time](/en-US/docs/Web/CSS/Guides/Syntax/Error_handling#invalid_custom_properties). See [Invalid values](#invalid_values) for details.

## Description

The `inherit()` function returns the value of a custom property on the parent element. You can optionally provide a fallback value, which is used if the parent element doesn't have a value for the custom property.

This function is similar to the {{cssxref("inherit")}} keyword, which sets a property to the parent element's value of the same property. However, `inherit()` has the following differences:

- It returns the parent's value of the custom property you specify, which doesn't need to be the property you're setting.
- It can be used as part of a value, for example inside a {{cssxref("calc()")}} function, instead of being the whole value.
- It accepts a fallback value.

Only custom properties can be used. Standard properties, such as `width` or `color`, aren't supported. To use the parent's value of the same standard property, use the `inherit` keyword instead.

### Fallback values

The fallback value is separated from the custom property name by a comma. If the parent element doesn't have a value for the custom property, for example because no custom property with that name is set on the parent or any of its ancestors, the fallback value is used instead. A comma with nothing after it, such as `inherit(--spacing,)`, provides an empty fallback value.

A custom property that is [registered](/en-US/docs/Web/CSS/Guides/Properties_and_values_API/Registering_properties) with an {{cssxref("@property")}} rule and an initial value always has a value, so the fallback value is never used for it.

### Use cases

The `inherit()` function is useful when an element needs its parent's value of a custom property, instead of its own value. For example, you can use it to count how deeply an element is nested, to calculate a value from the parent's values, or to swap or toggle the values of custom properties.

#### Building on the parent's value

The `inherit()` function can be used when an element's value of a custom property depends on its parent's value of the same custom property. For example, you might want to apply styles based on how deeply an element is nested. In the following example, `inherit()` is used to count how deeply each `.box` element is nested:

```css
.box {
  --depth: calc(inherit(--depth, 0) + 1);
}
```

The outermost `.box` element's parent doesn't have a `--depth` value, so the fallback value of `0` is used and the element's `--depth` is `1`. Each nested `.box` element then adds `1` to its parent's value. See [Styling elements by nesting depth](#styling_elements_by_nesting_depth) for a complete example.

This depth counting can't be done with {{cssxref("var()")}}. A declaration such as `--depth: calc(var(--depth) + 1)` refers to the element's own `--depth` value, which creates a cycle and makes the declaration invalid. With `inherit()`, the declaration refers to the parent's value instead, so there is no cycle.

You can also combine several of the parent's values. For example, for the corners of nested rounded boxes to line up, each box's corner radius needs to be its parent's corner radius minus its parent's padding. See [Matching nested corner radii](#matching_nested_corner_radii) for a complete example.

#### Swapping and toggling values

The `inherit()` function can also be used to swap or toggle the values of two or more custom properties. For example, the following rule inverts an element's colors compared to its parent's colors:

```css
.inverted {
  --foreground: inherit(--background);
  --background: inherit(--foreground);
}
```

This can't be done with `var()` either. The declarations `--foreground: var(--background)` and `--background: var(--foreground)` refer to each other, which creates a cycle and makes both declarations invalid. With `inherit()`, each declaration refers to the parent's value instead, so there is no cycle.

See [Basic usage](#basic_usage) and [Swapping foreground and background colors](#swapping_foreground_and_background_colors) for complete examples.

### Substitution

Like `var()`, `inherit()` is a _substitution function_. This means the browser replaces the `inherit()` function with the parent's value, before checking whether the property value is valid. As a result, a declaration that uses `inherit()` is valid as long as the `inherit()` function itself is written correctly.

### Invalid values

An `inherit()` function produces an invalid value if:

- The parent element doesn't have a value for the custom property, and no fallback value is provided.
- The value that replaces `inherit()` isn't valid for the property it's used in.

When this happens, the whole declaration is [invalid at computed-value time](/en-US/docs/Web/CSS/Guides/Syntax/Error_handling#invalid_custom_properties). This is the case whether `inherit()` is the property's only value, one of several values in a list, or inside another function, such as `calc()`. The declaration isn't ignored in favor of other declarations. Instead, the property is treated as if it had the value {{cssxref("unset")}}: it's set to its [inherited](/en-US/docs/Web/CSS/Guides/Cascade/Inheritance) value if it's an inherited property, or to its [initial](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#initial_value) value otherwise.

For example, in the following rule, the parent element doesn't have a `--missing` value, and no fallback value is provided. As a result, the whole `margin` declaration is invalid, and the element's `margin` is set to its initial value of `0`, not only the first value:

```css
.box {
  margin: inherit(--missing) 1rem;
}
```

## Formal syntax

{{csssyntax}}

## Examples

### Basic usage

This example demonstrates how to use the `inherit()` function to toggle between two values at each level of nesting.

#### HTML

We include several nested {{htmlelement("div")}} elements. The example works with any number of levels.

```html
<div>
  <div>
    <div>
      <div>
        <div>
          <div>
            <div>
              <div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

#### CSS

We set two custom properties on the {{cssxref(":root")}} element, assigning the two colors that will be toggled. We set each `<div>` element's {{cssxref("background-color")}} to the first of those colors. We then use the `inherit()` function to swap the two custom properties at every level of nesting.

```css
:root {
  --color1: grey;
  --color2: yellow;
}

div {
  background-color: var(--color1);
  padding: 1em;
}

div > div {
  --color1: inherit(--color2);
  --color2: inherit(--color1);
}
```

```css hidden
@layer no-support {
  @supports not (color: inherit(--a, red)) {
    body::before {
      content: "Your browser doesn't support the inherit() function";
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

{{EmbedLiveSample("Basic usage", "", 250)}}

The nested boxes alternate between grey and yellow. Each nested `<div>` element's `--color1` value is its parent's `--color2` value, and its `--color2` value is its parent's `--color1` value.

### Styling elements by nesting depth

This example demonstrates how to use `inherit()` to style elements based on how deeply they're nested.

#### HTML

We include four boxes, each nested inside the previous one.

```html
<div class="box">
  Level 1
  <div class="box">
    Level 2
    <div class="box">
      Level 3
      <div class="box">Level 4</div>
    </div>
  </div>
</div>
```

#### CSS

Each `.box` element sets its `--depth` custom property to its parent's `--depth` value plus `1`, using `0` if the parent doesn't have a value. The lightness of each box's {{cssxref("background-color")}} is then reduced by `10%` for each level. The other styles are hidden for brevity.

```css
.box {
  --depth: calc(inherit(--depth, 0) + 1);
  background-color: hsl(210 70% calc(95% - var(--depth) * 10%));
}
```

```css hidden
.box {
  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  border: 2px solid steelblue;
}
```

```css hidden
@layer no-support {
  @supports not (color: inherit(--a, red)) {
    body::before {
      content: "Your browser doesn't support the inherit() function";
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

{{EmbedLiveSample("Styling elements by nesting depth", "", 250)}}

Each nested box has a darker background than its parent.

### Matching nested corner radii

This example demonstrates how to use `inherit()` to make the rounded corners of nested boxes line up.

#### HTML

We include three cards, each nested inside the previous one.

```html
<div class="card">
  <div class="card">
    <div class="card">Content</div>
  </div>
</div>
```

#### CSS

Each card sets its `--radius` custom property to its parent's `--radius` value minus its parent's `--padding` value. The outermost card's parent doesn't have these values, so the fallback values of `3rem` and `0px` are used. The {{cssxref("max()")}} function prevents the radius from becoming negative in deeply nested cards. The other styles are hidden for brevity.

```css
.card {
  --padding: 1rem;
  --radius: max(0px, calc(inherit(--radius, 3rem) - inherit(--padding, 0px)));
  padding: var(--padding);
  border-radius: var(--radius);
}
```

```css hidden
.card {
  background-color: rgb(0 0 128 / 15%);
  font-size: 1.25rem;
}
```

```css hidden
@layer no-support {
  @supports not (color: inherit(--a, red)) {
    body::before {
      content: "Your browser doesn't support the inherit() function";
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

{{EmbedLiveSample("Matching nested corner radii", "", 200)}}

The outer card has a corner radius of `3rem`, the middle card `2rem`, and the inner card `1rem`, so the curves of the corners are evenly spaced.

### Swapping foreground and background colors

This example demonstrates how to use `inherit()` to swap two custom properties, so that an element's colors are the inverse of its parent's colors.

#### HTML

We include two sections, a light one and a dark one. Each section contains a button that should use the section's colors, swapped.

```html
<section class="light">
  <p>Light section</p>
  <button class="inverted">Inverted button</button>
</section>
<section class="dark">
  <p>Dark section</p>
  <button class="inverted">Inverted button</button>
</section>
```

#### CSS

Each section sets its foreground and background colors as the `--foreground` and `--background` custom properties, which the sections and buttons use for their {{cssxref("color")}} and {{cssxref("background-color")}}. The `.inverted` class sets each custom property to the parent's value of the other one. The other styles are hidden for brevity.

```css
.light {
  --foreground: black;
  --background: wheat;
}

.dark {
  --foreground: white;
  --background: darkslategray;
}

section,
button {
  color: var(--foreground);
  background-color: var(--background);
}

.inverted {
  --foreground: inherit(--background);
  --background: inherit(--foreground);
}
```

```css hidden
section {
  margin-bottom: 0.5rem;
  padding: 0.5rem 1rem 1rem;
}

button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 0.25rem;
  font-size: 1rem;
}
```

```css hidden
@layer no-support {
  @supports not (color: inherit(--a, red)) {
    body::before {
      content: "Your browser doesn't support the inherit() function";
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

{{EmbedLiveSample("Swapping foreground and background colors", "", 250)}}

In the light section, the button has wheat text on a black background. In the dark section, the button has dark slate gray text on a white background. The same `.inverted` class works in both sections, because it swaps whichever colors the parent uses.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("inherit")}} keyword
- {{cssxref("var()")}}
- [Using CSS custom properties](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Inheritance](/en-US/docs/Web/CSS/Guides/Cascade/Inheritance)
