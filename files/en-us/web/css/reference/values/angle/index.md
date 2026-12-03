---
title: "`<angle>` CSS type"
short-title: <angle>
slug: Web/CSS/Reference/Values/angle
page-type: css-type
browser-compat: css.types.angle
sidebar: cssref
---

The **`<angle>`** [CSS](/en-US/docs/Web/CSS) [data type](/en-US/docs/Web/CSS/Reference/Values/Data_types) represents an angle value expressed in degrees, gradians, radians, or turns.

{{InteractiveExample("CSS Demo: &lt;angle&gt;")}}

```css interactive-example-choice
transform: rotate(45deg);
```

```css interactive-example-choice
transform: rotate(3.1416rad);
```

```css interactive-example-choice
transform: rotate(-50grad);
```

```css interactive-example-choice
transform: rotate(1.75turn);
```

```html interactive-example
<section class="default-example" id="default-example">
  <div class="transition-all" id="example-element">
    This box can rotate to different angles.
  </div>
</section>
```

```css interactive-example
#example-element {
  background-color: #0118f3;
  padding: 0.75em;
  width: 180px;
  height: 120px;
  color: white;
}
```

## Associated properties, functions, and at-rule descriptors

This data type is accepted in values for the following CSS properties:

- {{cssxref("font")}}
- {{cssxref("font-style")}}
- {{cssxref("image-orientation")}}
- {{cssxref("offset")}}
- {{cssxref("offset-rotate")}}
- {{cssxref("rotate")}}

This data type is also accepted as a parameter for the following CSS functions:

- {{cssxref("conic-gradient()")}}
- {{cssxref("hsl()")}}
- {{cssxref("hue-rotate()")}}
- {{cssxref("hwb()")}}
- {{cssxref("lch()")}}
- {{cssxref("linear-gradient()")}}
- {{cssxref("oklch()")}}
- {{cssxref("ray()")}}
- {{cssxref("repeating-conic-gradient()")}}
- {{cssxref("repeating-linear-gradient()")}}
- {{cssxref("rotate()")}}
- {{cssxref("rotate3d()")}}
- {{cssxref("rotateX()")}}
- {{cssxref("rotateY()")}}
- {{cssxref("rotateZ()")}}
- {{cssxref("shape()")}}
- {{cssxref("skew()")}}
- {{cssxref("skewX()")}}
- {{cssxref("skewY()")}}

This data type is also accepted in the values of the following CSS at-rule descriptor:

- {{cssxref("@font-face/font-style", "@font-face { font-style }")}}

## Syntax

Angle values are `<dimension>` values denoted by the following [unit](/en-US/docs/Web/CSS/Guides/Values_and_units) types:

- `deg`
  - : Represents an angle in [degrees](https://en.wikipedia.org/wiki/Degree_%28angle%29). One full circle is `360deg`.
- `grad`
  - : Represents an angle in [gradians](https://en.wikipedia.org/wiki/Gradian). One full circle is `400grad`.
- `rad`
  - : Represents an angle in [radians](https://en.wikipedia.org/wiki/Radian). One full circle is 2π radians, which is approximately `6.2832rad`, with `1rad` being 180/π degrees.
- `turn`
  - : Represents an angle in a number of turns. One full circle is `1turn`.

## Description

The `<angle>` data type consists of a {{cssxref("&lt;number&gt;")}} followed by one of the units listed below. As with all dimensions, there is no space between the unit literal and the number.

```css
/* Degrees */
0deg
14.23deg
360deg

/* Gradians */
0grad
-100grad
38.8grad
400grad

/* Radians */
0rad
1.0708rad
6.2832rad

/* Turns */
0turn
0.25turn
-1.2turn
1turn
```

While some legacy uses accept a unitless `0`, you should always include a unit for zero values, such as: `0deg`, `0grad`, `0rad`, or `0turn`.

Optionally, the angle may be preceded by a single `+` or `-` sign. Positive numbers represent clockwise angles, while negative numbers represent counterclockwise angles.  Angles can be represented by various generally equivalent values. For example, `90deg` equals `-270deg`, and `1turn` equals `4turn`. However, if animating or transitioning `<angle>` values, generally equivalent values can create very different effects. For example, no transition occurs when rotating an element between two `90deg` values, but an animation between the generally equivalent `90deg` and `-270deg` will be a full rotation.

## Examples

### Setting a clockwise right angle

<table class="standard-table">
  <tbody>
    <tr>
      <td><img class="default internal" src="angle90.png" alt="A diagram showing a clockwise 90-degree rotation along a circle by moving from the topmost point to the rightmost point." /></td>
      <td><code>90deg = 100grad = 0.25turn ≈ 1.5708rad</code></td>
    </tr>
  </tbody>
</table>

### Setting a flat angle

<table class="standard-table">
  <tbody>
    <tr>
      <td><img class="default internal" src="angle180.png" alt="A diagram showing a clockwise 180-degree rotation along a circle by moving from the topmost point to the bottommost point." /></td>
      <td><code>180deg = 200grad = 0.5turn ≈ 3.1416rad</code></td>
    </tr>
  </tbody>
</table>

### Setting a counterclockwise right angle

<table class="standard-table">
  <tbody>
    <tr>
      <td><img class="default internal" src="angleminus90.png" alt="A diagram showing a counterclockwise 90-degree rotation along a circle by moving from the topmost point to the leftmost point." /></td>
      <td><code>-90deg = -100grad = -0.25turn ≈ -1.5708rad</code></td>
    </tr>
  </tbody>
</table>

### Setting a null angle

<table class="standard-table">
  <tbody>
    <tr>
      <td><img class="default internal" src="angle0.png" alt="A diagram showing a 0-degree rotation. There is no movement." /></td>
      <td><code>0deg = 0grad = 0turn = 0rad</code></td>
    </tr>
  </tbody>
</table>

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [CSS data types](/en-US/docs/Web/CSS/Reference/Values/Data_types)
- The {{cssxref("gradient")}} type
- [Using CSS gradients](/en-US/docs/Web/CSS/Guides/Images/Using_gradients)
- CSS rotation transforms: [`rotate()`](/en-US/docs/Web/CSS/Reference/Values/transform-function/rotate), [`rotate3d()`](/en-US/docs/Web/CSS/Reference/Values/transform-function/rotate3d), [`rotateX()`](/en-US/docs/Web/CSS/Reference/Values/transform-function/rotateX), [`rotateY()`](/en-US/docs/Web/CSS/Reference/Values/transform-function/rotateY), and [`rotateZ()`](/en-US/docs/Web/CSS/Reference/Values/transform-function/rotateZ)
- [Using CSS transforms](/en-US/docs/Web/CSS/Guides/Transforms/Using)
- [CSS transforms](/en-US/docs/Web/CSS/Guides/Transforms) module
- [CSS values and units](/en-US/docs/Web/CSS/Guides/Values_and_units) module
