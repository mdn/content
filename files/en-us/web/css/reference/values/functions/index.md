---
title: CSS value functions
short-title: Functions
slug: Web/CSS/Reference/Values/Functions
page-type: landing-page
sidebar: cssref
---

**CSS value functions** are statements that invoke special data processing or calculations to return a [CSS](/en-US/docs/Web/CSS) [value](/en-US/docs/Web/CSS/Guides/Values_and_units) for a CSS property. CSS value functions represent more complex [data types](/en-US/docs/Web/CSS/Reference/Values/Data_types) and they may take some input arguments to calculate the return value.

## Syntax

```plain
selector {
  property: function([argument]? [, argument]!);
}
```

The value syntax starts with the **name of the function**, followed by a left parenthesis `(`. Next up are the argument(s), and the function is finished off with a closing parenthesis `)`.

Functions can take multiple arguments, which are formatted similarly to CSS property values. Whitespace is allowed, but they are optional inside the parentheses. In some functional notations multiple arguments are separated by commas, while others use spaces.

> [!NOTE]
> The CSS value functions are used as property values and should not be confused with pseudo-classes. The [functional pseudo-classes](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes#functional_pseudo-classes), [linguistic pseudo-classes](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes#linguistic_pseudo-classes), and several [tree-structural pseudo-classes](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes#tree-structural_pseudo-classes) require parameter values, but they're not value functions. The conditional at-rules are also not value functions; the parentheses are used for groupings.

## Transform functions

The {{CSSxRef("&lt;transform-function&gt;")}} CSS [data type](/en-US/docs/Web/CSS/Reference/Values/Data_types) represent appearance transformation. It is used as a value of {{CSSxRef("transform")}} property.

### Translate functions

- {{CSSxRef("transform-function/translateX", "translateX()")}}
  - : Translates an element horizontally.
- {{CSSxRef("transform-function/translateY", "translateY()")}}
  - : Translates an element vertically.
- {{CSSxRef("transform-function/translateZ", "translateZ()")}}
  - : Translates an element along the z-axis.
- {{CSSxRef("transform-function/translate", "translate()")}}
  - : Translates an element on the 2D plane.
- {{CSSxRef("transform-function/translate3d", "translate3d()")}}
  - : Translates an element in 3D space.

### Rotation functions

- {{CSSxRef("transform-function/rotateX", "rotateX()")}}
  - : Rotates an element around the horizontal axis.
- {{CSSxRef("transform-function/rotateY", "rotateY()")}}
  - : Rotates an element around the vertical axis.
- {{CSSxRef("transform-function/rotateZ", "rotateZ()")}}
  - : Rotates an element around the z-axis.
- {{CSSxRef("transform-function/rotate", "rotate()")}}
  - : Rotates an element around a fixed point on the 2D plane.
- {{CSSxRef("transform-function/rotate3d", "rotate3d()")}}
  - : Rotates an element around a fixed axis in 3D space.

### Scaling functions

- {{CSSxRef("transform-function/scaleX", "scaleX()")}}
  - : Scales an element up or down horizontally.
- {{CSSxRef("transform-function/scaleY", "scaleY()")}}
  - : Scales an element up or down vertically.
- {{CSSxRef("transform-function/scaleZ", "scaleZ()")}}
  - : Scales an element up or down along the z-axis.
- {{CSSxRef("transform-function/scale", "scale()")}}
  - : Scales an element up or down on the 2D plane.
- {{CSSxRef("transform-function/scale3d", "scale3d()")}}
  - : Scales an element up or down in 3D space.

### Skew functions

- {{CSSxRef("transform-function/skewX", "skewX()")}}
  - : Skews an element in the horizontal direction.
- {{CSSxRef("transform-function/skewY", "skewY()")}}
  - : Skews an element in the vertical direction.
- {{CSSxRef("transform-function/skew", "skew()")}}
  - : Skews an element on the 2D plane.

### Matrix functions

- {{CSSxRef("transform-function/matrix", "matrix()")}}
  - : Describes a homogeneous 2D transformation matrix.
- {{CSSxRef("transform-function/matrix3d", "matrix3d()")}}
  - : Describes a 3D transformation as a 4×4 homogeneous matrix.

### Perspective functions

- {{CSSxRef("transform-function/perspective", "perspective()")}}
  - : Sets the distance between the user and the z=0 plane.

## Math functions

The math functions allow CSS numeric values to be written as mathematical expressions.

Each of the pages below contains detailed information about a math function's syntax, browser compatibility data, examples, and more. For a holistic introduction to CSS math functions, see [Using CSS math functions](/en-US/docs/Web/CSS/Guides/Values_and_units/Using_math_functions).

### Basic arithmetic

- {{cssxref("calc()")}}
  - : Performs basic arithmetic calculations on numerical values.
- {{cssxref("calc-size()")}}
  - : Perform calculations on intrinsic size values such as `auto`, `fit-content`, and `max-content`, which are not supported by the `calc()` function.

### Comparison functions

- {{cssxref("min()")}}
  - : Calculates the smallest of a list of values.
- {{cssxref("max()")}}
  - : Calculates the largest of a list of values.
- {{cssxref("clamp()")}}
  - : Calculates the central of a minimum, central, and maximum values.

### Stepped value functions

- {{cssxref("round()")}}
  - : Calculates a rounded number based on a rounding strategy.
- {{cssxref("mod()")}}
  - : Calculates a modulus (with the same sign as the divisor) when dividing one number by another.
- {{cssxref("progress()")}}
  - : Calculates the position of a value between two other values — a start value and an end value. The result represents the progress between the start and end values, where 0 is the start, and 1 is the end.
- {{cssxref("rem()")}}
  - : Calculates a remainder (with the same sign as the dividend) when dividing one number by another.

### Trigonometric functions

- {{cssxref("sin()")}}
  - : Calculates the trigonometric sine of a number.
- {{cssxref("cos()")}}
  - : Calculates the trigonometric cosine of a number.
- {{cssxref("tan()")}}
  - : Calculates the trigonometric tangent of a number.
- {{cssxref("asin()")}}
  - : Calculates the trigonometric inverse sine of a number.
- {{cssxref("acos()")}}
  - : Calculates the trigonometric inverse cosine of a number.
- {{cssxref("atan()")}}
  - : Calculates the trigonometric inverse tangent of a number.
- {{cssxref("atan2()")}}
  - : Calculates the trigonometric inverse tangent of two-numbers in a plane.

### Exponential functions

- {{cssxref("pow()")}}
  - : Calculates the base raised to the power of a number.
- {{cssxref("sqrt()")}}
  - : Calculates the square root of a number.
- {{cssxref("hypot()")}}
  - : Calculates the square root of the sum of the squares of its arguments.
- {{cssxref("log()")}}
  - : Calculates the logarithm of a number.
- {{cssxref("exp()")}}
  - : Calculates `e` raised to the power of a number.

### Random value functions

- {{cssxref("random")}}
  - : Generates a random value between a minimum and maximum value.
- {{cssxref("random-item")}}
  - : Picks a random value from a list of values.

### Sign-related functions

- {{cssxref("abs()")}}
  - : Calculates the absolute value of a number.
- {{cssxref("sign()")}}
  - : Calculates the sign (positive or negative) of the number.

## Filter functions

The {{cssxref("filter-function")}} CSS [data type](/en-US/docs/Web/CSS/Reference/Values/Data_types) represents a graphical effect that can change the appearance of an input image. It is used in the {{CSSxRef("filter")}} and {{CSSxRef("backdrop-filter")}} properties.

- {{CSSxRef("filter-function/blur", "blur()")}}
  - : Increases the image gaussian blur.
- {{CSSxRef("filter-function/brightness", "brightness()")}}
  - : Brightens or darkens an image.
- {{CSSxRef("filter-function/contrast", "contrast()")}}
  - : Increases or decreases the image contrast.
- {{CSSxRef("filter-function/drop-shadow", "drop-shadow()")}}
  - : Applies a drop shadow behind an image.
- {{CSSxRef("filter-function/grayscale", "grayscale()")}}
  - : Converts an image to grayscale.
- {{CSSxRef("filter-function/hue-rotate", "hue-rotate()")}}
  - : Changes the overall hue of an image.
- {{CSSxRef("filter-function/invert", "invert()")}}
  - : Inverts the colors of an image.
- {{CSSxRef("filter-function/opacity", "opacity()")}}
  - : Adds transparency to an image.
- {{CSSxRef("filter-function/saturate", "saturate()")}}
  - : Changes the overall saturation of an image.
- {{CSSxRef("filter-function/sepia", "sepia()")}}
  - : Increases the sepia of an image.

## Color functions

The {{CSSxRef("color_value","&lt;color&gt;")}} CSS [data type](/en-US/docs/Web/CSS/Reference/Values/Data_types) specifies different color representations.

- {{CSSxRef("color_value/rgb", "rgb()")}}
  - : Defines a given color according to its red, green, blue and alpha (transparency) components.
- {{CSSxRef("color_value/hsl", "hsl()")}}
  - : Defines a given color according to its hue, saturation, lightness and alpha (transparency) components.
- {{CSSxRef("color_value/hwb", "hwb()")}}
  - : Defines a given color according to its hue, whiteness and blackness components.
- {{CSSxRef("color_value/lch", "lch()")}}
  - : Defines a given color according to its lightness, chroma and hue components.
- {{CSSxRef("color_value/oklch", "oklch()")}}
  - : Defines a given color according to its lightness, chroma, hue and alpha (transparency) components.
- {{CSSxRef("color_value/lab", "lab()")}}
  - : Defines a given color according to its lightness, a-axis distance and b-axis distance in the Lab colorspace.
- {{CSSxRef("color_value/oklab", "oklab()")}}
  - : Defines a given color according to its lightness, a-axis distance, b-axis distance in the Lab colorspace and alpha (transparency).
- {{CSSxRef("color_value/color", "color()")}}
  - : Specifies a particular, specified colorspace rather than the implicit sRGB colorspace.
- {{CSSxRef("color_value/color-mix", "color-mix()")}}
  - : Mixes two color values in a given colorspace by a given amount.
- {{CSSxRef("color_value/contrast-color", "contrast-color()")}}
  - : Returns a color with maximum color contrast for a given color.
- {{CSSxRef("color_value/device-cmyk", "device-cmyk()")}}
  - : Defines CMYK colors in a device-dependent way.
- {{CSSXref("color_value/alpha", "alpha()")}}
  - : Returns a color with a modified alpha (transparency) channel.
- {{CSSXref("color_value/light-dark", "light-dark()")}}
  - : Returns one of two provided colors based on the current color scheme.
- {{cssxref("dynamic-range-limit-mix()")}}
  - : Creates a custom maximum luminance limit that is a mix of different {{cssxref("dynamic-range-limit")}} keywords in specified percentages.

## Image functions

The {{cssxref("image")}} CSS [data type](/en-US/docs/Web/CSS/Reference/Values/Data_types) provides graphical representation of images or gradients.

### Gradient functions

- {{CSSxRef("gradient/linear-gradient","linear-gradient()")}}
  - : Linear gradients transition colors progressively along an imaginary line.
- {{CSSxRef("gradient/radial-gradient","radial-gradient()")}}
  - : Radial gradients transition colors progressively from a center point (origin).
- {{CSSxRef("gradient/conic-gradient", "conic-gradient()")}}
  - : Conic gradients transition colors progressively around a circle.
- {{CSSxRef("gradient/repeating-linear-gradient","repeating-linear-gradient()")}}
  - : Is similar to `linear-gradient()` and takes the same arguments, but it repeats the color stops infinitely in all directions so as to cover its entire container.
- {{CSSxRef("gradient/repeating-radial-gradient","repeating-radial-gradient()")}}
  - : Is similar to `radial-gradient()` and takes the same arguments, but it repeats the color stops infinitely in all directions so as to cover its entire container.
- {{CSSxRef("gradient/repeating-conic-gradient","repeating-conic-gradient()")}}
  - : Is similar to `conic-gradient()` and takes the same arguments, but it repeats the color stops infinitely in all directions so as to cover its entire container.

### Image functions

- {{CSSxRef("image/image","image()")}}
  - : Defines an {{cssxref("image")}} in a similar fashion to the {{cssxref("url_value", "&lt;url&gt;")}} type, but with added functionality including specifying the image's directionality and fallback images for when the preferred image is not supported.
- {{CSSxRef("image/image-set","image-set()")}}
  - : Picks the most appropriate CSS image from a given set, primarily for high pixel density screens.
- {{cssxref("cross-fade()")}}
  - : Blends two or more images at a defined transparency.
- {{cssxref("element()")}}
  - : Defines an {{cssxref("image")}} value generated from an arbitrary HTML element.
- {{CSSxRef("image/filter", "filter()")}}
  - : Applies filter effects, such as a blur or a color change, to an {{cssxref("image")}}.
- {{CSSxRef("image/paint", "paint()")}}
  - : Defines an {{cssxref("image")}} value generated with a PaintWorklet.

## Counter functions

CSS counter functions are generally used with the {{CSSxRef("content")}} property, although in theory, they may be used wherever a {{CSSxRef("&lt;string&gt;")}} is supported.

- {{cssxref("counter()")}}
  - : Returns a string representing the current value of the named counter if there is one.
- {{cssxref("counters()")}}
  - : Enables nested counters, returning a concatenated string representing the current values of the named counters, if there are any.
- {{cssxref("symbols()")}}
  - : Defines the counter styles inline, directly as the value of a property.

## Shape functions

### Basic shapes

The {{cssxref("basic-shape")}} CSS [data type](/en-US/docs/Web/CSS/Reference/Values/Data_types) represents a graphical shape. It is used in the {{CSSxRef("clip-path")}}, {{CSSxRef("offset-path")}}, and {{CSSxRef("shape-outside")}} properties.

- {{CSSxRef("basic-shape/circle","circle()")}}
  - : Defines a circle shape.
- {{CSSxRef("basic-shape/ellipse","ellipse()")}}
  - : Defines an ellipse shape.
- {{CSSxRef("basic-shape/inset","inset()")}}
  - : Defines an inset rectangle shape.
- {{CSSxRef("basic-shape/rect","rect()")}}
  - : Defines a rectangle shape using the distances from the top and left edges of the reference box.
- {{CSSxRef("basic-shape/xywh","xywh()")}}
  - : Defines a rectangle shape using the specified distances from the top and left edges of the reference box and the rectangle width and height.
- {{CSSxRef("basic-shape/polygon","polygon()")}}
  - : Defines a polygon shape.
- {{CSSxRef("basic-shape/path", "path()")}}
  - : Accepts an SVG path string to enable a shape to be drawn.
- {{CSSxRef("basic-shape/shape", "shape()")}}
  - : Accepts a comma-separated list of commands defining the shape to be drawn.

### Other shape functions

- {{cssxref("ray()")}}
  - : Valid with {{cssxref("offset-path")}}; defines the line segment an animated element can follow.
- {{CSSxRef("superellipse()")}}
  - : Defines the curvature of an ellipse; can be used to specify a {{cssxref("corner-shape-value")}}, which is used with {{cssxref("corner-shape")}} and its [constituent](/en-US/docs/Web/CSS/Reference/Properties/corner-shape#constituent_properties) and [related](/en-US/docs/Web/CSS/Reference/Properties/corner-shape#properties_that_follow_corner-shape) properties.

## Reference functions

The following functions are used as a value of properties to reference a value defined elsewhere:

- {{cssxref("attr()")}}
  - : Uses the attributes defined on HTML element.
- {{cssxref("env()")}}
  - : Uses the user-agent defined as environment variable.
- {{cssxref("if()")}}
  - : Conditionally sets a property value depending on the result of a [style query](/en-US/docs/Web/CSS/Guides/Containment/Container_size_and_style_queries#container_style_queries), [media query](/en-US/docs/Web/CSS/Guides/Media_queries/Using), or [feature query](/en-US/docs/Web/CSS/Guides/Conditional_rules/Using_feature_queries).
- {{cssxref("url_function", "url()")}}
  - : Uses a file from the specified URL.
- {{cssxref("var()")}}
  - : Uses the custom property value instead of any part of a value of another property.

## Grid functions

The following functions are used to define a [CSS grid](/en-US/docs/Web/CSS/Guides/Grid_layout):

- {{cssxref("fit-content()")}}
  - : Clamps a given size to an available size according to the formula `min(maximum size, max(minimum size, argument))`.
- {{cssxref("minmax()")}}
  - : Defines a size range greater-than or equal-to _min_ and less-than or equal-to _max_.
- {{cssxref("repeat()")}}
  - : Represents a repeated fragment of the track list, allowing a large number of columns or rows that exhibit a recurring pattern.

## Font functions

CSS font functions are used with the {{CSSxRef("font-variant-alternates")}} property to control the use of alternate glyphs.

- {{CSSxRef("font-variant-alternates#stylistic", "stylistic()")}}
  - : Enables stylistic alternates for individual characters. The parameter is a font-specific name mapped to a number. It corresponds to the OpenType value `salt`, like `salt 2`.
- {{CSSxRef("font-variant-alternates#styleset", "styleset()")}}
  - : Enables stylistic alternatives for sets of characters. The parameter is a font-specific name mapped to a number. It corresponds to the OpenType value `ssXY`, such as `ss02`.
- {{CSSxRef("font-variant-alternates#character-variant", "character-variant()")}}
  - : Enables specific stylistic alternatives for characters. It is similar to `styleset()`, but doesn't create coherent glyphs for a set of characters; individual characters will have independent and not necessarily coherent styles. The parameter is a font-specific name mapped to a number. It corresponds to the OpenType value `cvXY`, such as `cv02`.
- {{CSSxRef("font-variant-alternates#swash", "swash()")}}
  - : Enables [swash](https://en.wikipedia.org/wiki/Swash_%28typography%29) glyphs. The parameter is a font-specific name mapped to a number. It corresponds to the OpenType values `swsh` and `cswh`, such as `swsh 2` and `cswh 2`.
- {{CSSxRef("font-variant-alternates#ornaments", "ornaments()")}}
  - : Enables ornaments such as [fleurons](https://en.wikipedia.org/wiki/Fleuron_%28typography%29) and other dingbat glyphs. The parameter is a font-specific name mapped to a number. It corresponds to the OpenType value `ornm`, such as `ornm 2`.
- {{CSSxRef("font-variant-alternates#annotation", "annotation()")}}
  - : Enables annotations such as circled digits or inverted characters. The parameter is a font-specific name mapped to a number. It corresponds to the OpenType value `nalt`, such as `nalt 2`.

## Easing functions

The {{cssxref("easing-function")}} CSS [data type](/en-US/docs/Web/CSS/Reference/Values/Data_types) represents a mathematical function. It is used in transition and animation properties:

- {{cssxref("easing-function/linear", "linear()")}}
  - : Easing function that interpolates linearly between its points.
- {{cssxref("easing-function/cubic-bezier", "cubic-bezier()")}}
  - : Easing function that defines a cubic Bézier curve.
- {{cssxref("easing-function/steps", "steps()")}}
  - : Iteration along a specified number of stops along the transition, displaying each stop for equal lengths of time.

## Animation functions

The following functions are used as a value of different {{CSSxRef("animation-timeline")}} properties:

- {{cssxref("animation-timeline/scroll", "scroll()")}}
  - : Sets the {{cssxref("animation-timeline")}} of an element to an _anonymous scroll progress timeline_.
- {{cssxref("animation-timeline/view", "view()")}}
  - : Sets the {{cssxref("animation-timeline")}} of an element to an _anonymous view progress timeline_.

## Anchor positioning functions

The anchor positioning functions are used when positioning and sizing anchor-positioned elements relative to the location and size of their associated anchor elements.

- {{cssxref("anchor()")}}
  - : Returns a length relative to the position of the edges of an anchor-positioned element's associated anchor element.
- {{cssxref("anchor-size()")}}
  - : Returns a length relative to the size of the associated anchor element.

## Tree counting functions

The following functions return an integer value based on the DOM tree, rather than the flat tree like most CSS values do:

- {{cssxref("sibling-index()")}}
  - : Returns an integer reflecting the position of the selected element among its siblings.
- {{cssxref("sibling-count()")}}
  - : Returns an integer reflecting the total number of siblings, including the selected element.

## Alphabetical index of functions

- {{cssxref("-moz-image-rect")}} {{non-standard_inline}} {{deprecated_inline}}
- {{cssxref("abs")}}
- {{cssxref("acos")}}
- {{cssxref("alpha")}}
- {{cssxref("anchor")}}
- {{cssxref("anchor-size")}}
- {{cssxref("asin")}}
- {{cssxref("atan")}}
- {{cssxref("atan2")}}
- {{cssxref("attr")}}
- {{cssxref("filter-function/blur", "blur()")}}
- {{cssxref("filter-function/brightness", "brightness()")}}
- {{cssxref("calc")}}
- {{cssxref("calc-size")}} {{experimental_inline}}
- {{cssxref("basic-shape/circle", "circle()")}}
- {{cssxref("clamp")}}
- {{cssxref("color_value/color", "color()")}}
- {{cssxref("color_value/color-mix", "color-mix()")}}
- {{cssxref("gradient/conic-gradient", "conic-gradient()")}}
- {{cssxref("filter-function/contrast", "contrast()")}}
- {{cssxref("color_value/contrast-color", "contrast-color()")}}
- {{cssxref("cos")}}
- {{cssxref("counter")}}
- {{cssxref("counters")}}
- {{cssxref("cross-fade")}}
- {{cssxref("easing-function/cubic-bezier", "cubic-bezier()")}}
- {{cssxref("color_value/device-cmyk", "device-cmyk()")}}
- {{cssxref("filter-function/drop-shadow", "drop-shadow()")}}
- {{cssxref("dynamic-range-limit-mix")}} {{experimental_inline}}
- {{cssxref("element")}} {{experimental_inline}}
- {{cssxref("basic-shape/ellipse", "ellipse()")}}
- {{cssxref("env")}}
- {{cssxref("exp")}}
- {{cssxref("image/filter", "filter()")}}
- {{cssxref("fit-content()")}}
- {{cssxref("filter-function/grayscale", "grayscale()")}}
- {{cssxref("color_value/hsl", "hsl()")}}
- {{cssxref("filter-function/hue-rotate", "hue-rotate()")}}
- {{cssxref("color_value/hwb", "hwb()")}}
- {{cssxref("hypot")}}
- {{cssxref("if")}} {{experimental_inline}}
- {{cssxref("image/image", "image()")}}
- {{cssxref("image/image-set", "image-set()")}}
- {{cssxref("basic-shape/inset", "inset()")}}
- {{cssxref("filter-function/invert", "invert()")}}
- {{cssxref("color_value/lab", "lab()")}}
- {{cssxref("@import/layer_function", "layer()")}}
- {{cssxref("color_value/lch", "lch()")}}
- {{cssxref("color_value/light-dark", "light-dark()")}}
- {{cssxref("easing-function/linear", "linear()")}}
- {{cssxref("gradient/linear-gradient", "linear-gradient()")}}
- {{cssxref("log")}}
- {{cssxref("transform-function/matrix", "matrix()")}}
- {{cssxref("transform-function/matrix3d", "matrix3d()")}}
- {{cssxref("max")}}
- {{cssxref("min")}}
- {{cssxref("minmax")}}
- {{cssxref("mod")}}
- {{cssxref("color_value/oklab", "oklab()")}}
- {{cssxref("color_value/oklch", "oklch()")}}
- {{cssxref("filter-function/opacity", "opacity()")}}
- {{cssxref("image/paint", "paint()")}}
- {{cssxref("font-palette/palette-mix", "palette-mix()")}}
- {{cssxref("basic-shape/path", "path()")}}
- {{cssxref("transform-function/perspective", "perspective()")}}
- {{cssxref("basic-shape/polygon", "polygon()")}}
- {{cssxref("pow")}}
- {{cssxref("progress")}}
- {{cssxref("gradient/radial-gradient", "radial-gradient()")}}
- {{cssxref("random")}}
- {{cssxref("random-item")}}
- {{cssxref("ray")}}
- {{cssxref("basic-shape/rect", "rect()")}}
- {{cssxref("rem")}}
- {{cssxref("repeat")}}
- {{cssxref("gradient/repeating-conic-gradient", "repeating-conic-gradient()")}}
- {{cssxref("gradient/repeating-linear-gradient", "repeating-linear-gradient()")}}
- {{cssxref("gradient/repeating-radial-gradient", "repeating-radial-gradient()")}}
- {{cssxref("color_value/rgb", "rgb()")}}
- {{cssxref("transform-function/rotate", "rotate()")}}
- {{cssxref("transform-function/rotate3d", "rotate3d()")}}
- {{cssxref("transform-function/rotateX", "rotateX()")}}
- {{cssxref("transform-function/rotateY", "rotateY()")}}
- {{cssxref("transform-function/rotateZ", "rotateZ()")}}
- {{cssxref("round")}}
- {{cssxref("filter-function/saturate", "saturate()")}}
- {{cssxref("transform-function/scale", "scale()")}}
- {{cssxref("transform-function/scale3d", "scale3d()")}}
- {{cssxref("transform-function/scaleX", "scaleX()")}}
- {{cssxref("transform-function/scaleY", "scaleY()")}}
- {{cssxref("transform-function/scaleZ", "scaleZ()")}}
- {{cssxref("animation-timeline/scroll", "scroll()")}}
- {{cssxref("filter-function/sepia", "sepia()")}}
- {{cssxref("basic-shape/shape", "shape()")}}
- {{cssxref("sibling-count")}}
- {{cssxref("sibling-index")}}
- {{cssxref("sign")}}
- {{cssxref("sin")}}
- {{cssxref("transform-function/skew", "skew()")}}
- {{cssxref("transform-function/skewx", "skewx()")}}
- {{cssxref("transform-function/skewy", "skewy()")}}
- {{cssxref("sqrt")}}
- {{cssxref("easing-function/steps", "steps()")}}
- {{cssxref("superellipse")}} {{experimental_inline}}
- {{cssxref("symbols")}}
- {{cssxref("tan")}}
- {{cssxref("transform-function/translate", "translate()")}}
- {{cssxref("transform-function/translate3d", "translate3d()")}}
- {{cssxref("transform-function/translateX", "translateX()")}}
- {{cssxref("transform-function/translateY", "translateY()")}}
- {{cssxref("transform-function/translateZ", "translateZ()")}}
- {{cssxref("type")}} {{experimental_inline}}
- {{cssxref("url_function", "url()")}}
- {{cssxref("var")}}
- {{cssxref("animation-timeline/view", "view()")}}
- {{cssxref("basic-shape/xywh", "xywh()")}}

## See also

- [CSS values and units](/en-US/docs/Web/CSS/Guides/Values_and_units) module
- [Learn: Values and units](/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units)
