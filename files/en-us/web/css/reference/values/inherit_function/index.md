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
inherit(--theme-color)
inherit(--depth)

/* With a fallback */
inherit(--theme-color, black)
inherit(--depth, 0)

/* With an empty fallback */
inherit(--spacing,)
```

### Parameters

The `inherit()` function accepts the following parameters:

- {{cssxref("dashed-ident", "&lt;custom-property-name&gt;")}}
  - : The name of the custom property whose value you want to get from the parent element.
- `<fallback>` {{optional_inline}}
  - : The value to use if the parent element doesn't have a value for the custom property. It can be any CSS value, including a space-separated list of values, or it can be empty.

### Return value

The parent element's [computed value](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#computed_value) of the custom property, if the parent element has a value for it. Otherwise, the fallback value, if one is provided. Otherwise, the declaration is [invalid at computed-value time](/en-US/docs/Web/CSS/Guides/Syntax/Error_handling#invalid_custom_properties).

## Description

The `inherit()` function returns the value of a custom property on the parent element. You can optionally provide a fallback value, which is used if the parent element doesn't have a value for the custom property.

The `inherit()` function is similar to the {{cssxref("inherit")}} keyword, which sets a property to the parent element's value of the same property. However, `inherit()` has the following differences:

- It returns the parent's value of the custom property you specify, which doesn't need to be the property you're setting.
- It can be used as part of a value, for example inside a {{cssxref("calc()")}} function, instead of being the whole value.
- It accepts a fallback value.

The `inherit()` function only accepts custom properties. Standard properties, such as `width` or `color`, aren't supported.

### Fallback values

The fallback value is separated from the custom property name by a comma. If the parent element doesn't have a value for the custom property, for example because no custom property with that name is set on the parent or any of its ancestors, the fallback value is used instead. A comma with nothing after it, such as `inherit(--spacing,)`, provides an empty fallback value.

A custom property that is registered with an {{cssxref("@property")}} rule and an initial value always has a value, so the fallback value is never used for it.

### Use cases

The `inherit()` function is useful whenever an element needs its parent's value of a custom property, instead of its own value. Two common use cases are described below, but `inherit()` can be used with any custom property.

#### Building on the parent's value

One use case is when an element's value of a custom property depends on its parent's value of the same custom property. For example, you might want to count how deeply an element is nested.

You can't do this with {{cssxref("var()")}}. A declaration such as `--depth: calc(var(--depth) + 1)` refers to the element's own `--depth` value, which creates a cycle and makes the declaration invalid. With `inherit()`, the declaration refers to the parent's value instead, so there is no cycle:

```css
.box {
  --depth: calc(inherit(--depth, 0) + 1);
}
```

The outermost `.box` element's parent doesn't have a `--depth` value, so the fallback value of `0` is used and the element's `--depth` is `1`. Each nested `.box` element then adds `1` to its parent's value. See [Styling elements by nesting depth](#styling_elements_by_nesting_depth) for a complete example.

#### Using the parent's value of an overridden custom property

Another use case is when an element sets a custom property to its own value, but also needs the value its parent uses. Once an element sets a custom property, `var()` returns the element's own value, so the parent's value is no longer available through `var()`. With `inherit()`, you can still refer to the parent's value:

```css
.panel {
  /* The panel's own color */
  background-color: var(--panel-color);
  /* The color of the panel's parent */
  border-color: inherit(--panel-color, gray);
}
```

See [Using the parent's color for a border](#using_the_parents_color_for_a_border) for a complete example.

### Substitution

The `inherit()` function works like `var()`: it is replaced with the parent's value before the property value is checked. A declaration that uses `inherit()` is valid as long as the `inherit()` function itself is written correctly. If the value that replaces `inherit()` isn't valid for the property, the declaration is invalid at computed-value time.

## Formal syntax

{{csssyntax}}

## Examples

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

### Using the parent's color for a border

This example demonstrates how to use `inherit()` to refer to a parent element's value of a custom property that an element overrides.

#### HTML

We include three panels, each nested inside the previous one. Each panel has a class that sets its color.

```html
<div class="panel blue">
  Outer
  <div class="panel pink">
    Middle
    <div class="panel yellow">Inner</div>
  </div>
</div>
```

#### CSS

Each color class sets the `--panel-color` custom property. Each panel uses its own `--panel-color` value for its {{cssxref("background-color")}}, and its parent's `--panel-color` value for its {{cssxref("border-color")}}. The outer panel's parent doesn't have a `--panel-color` value, so its border uses the `gray` fallback value. The other styles are hidden for brevity.

```css
.blue {
  --panel-color: lightblue;
}

.pink {
  --panel-color: lightpink;
}

.yellow {
  --panel-color: khaki;
}

.panel {
  background-color: var(--panel-color);
  border-color: inherit(--panel-color, gray);
}
```

```css hidden
.panel {
  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  border-width: 8px;
  border-style: solid;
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

{{EmbedLiveSample("Using the parent's color for a border", "", 250)}}

The outer panel has a gray border. The middle panel has a blue border, matching the outer panel's background, and the inner panel has a pink border, matching the middle panel's background.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("inherit")}} keyword
- {{cssxref("var()")}}
- [Using CSS custom properties](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)
- [Inheritance](/en-US/docs/Web/CSS/Guides/Cascade/Inheritance)
