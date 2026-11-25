---
title: "`<opacity-value>` CSS type"
short-title: <opacity-value>
slug: Web/CSS/Reference/Values/opacity-value
page-type: css-type
spec-urls: https://drafts.csswg.org/css-color-4/#typedef-opacity-opacity-value
sidebar: cssref
---

The **`<opacity-value>`** [CSS](/en-US/docs/Web/CSS) [data type](/en-US/docs/Web/CSS/Reference/Values/Data_types) represents a value that can be either a {{cssxref("&lt;number&gt;")}} or a {{cssxref("&lt;percentage&gt;")}}, specifying the opacity.

## Associated properties

This data type is accepted as a value for the following CSS properties:

- {{cssxref("fill-opacity")}}
- {{cssxref("flood-opacity")}}
- {{cssxref("opacity")}}
- {{cssxref("shape-image-threshold")}}
- {{cssxref("stop-opacity")}}
- {{cssxref("stroke-opacity")}}

## Syntax

```css
/* <number> values */
0
0.125
0.5
1

/* <percentage> values */
0%
12.5%
50%
100%
```

### Values

This data type is specified as one of the following values:

- {{cssxref("number")}}
  - : A positive value between `0` to `1`, inclusive
- {{cssxref("percentage")}}
  - : A `<percentage>` between `0%` to `100%`, inclusive.

Values outside the ranges, though valid, are clamped to the nearest limit in the range.

## Description

The value of an `<opacity-value>` is given as either a {{cssxref("number")}} or a {{cssxref("percentage")}}, specifying the opacity to be applied to the element. The resulting opacity is applied to the entire element, rather than a particular color.

Opacity is represented as a `<number>`, the useful range of the value is `0` ( full transparency) to `1` (full opacity). When written as a `<percentage>`, it computes to the equivalent `<number>`, with `0%` equal to `0` and `100%` equal to `1`.

Opacity values outside the range of `0` to `1` are not invalid, and are preserved in specified values, but are clamped to the range in [computed values](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#computed_value).

### Interpolation

When animated, values of the `<opacity-value>` CSS data type are {{Glossary("interpolation", "interpolated")}} as real, floating-point numbers. The speed of the interpolation is determined by the [easing function](/en-US/docs/Web/CSS/Reference/Values/easing-function) associated with the animation.

## Formal syntax

{{csssyntax}}

## Examples

### Setting shape image threshold

Here an opacity value is used as the value of the {{cssxref("shape-image-threshold")}} property to determine which parts of an image are considered part of a shape:

```css
shape-image-threshold: 70%;
shape-image-threshold: 0.7;
```

## Specifications

{{Specifications}}

## See also

- {{cssxref("alpha-value")}}
- [CSS data types](/en-US/docs/Web/CSS/Reference/Values/Data_types)
