---
title: CSS data types
short-title: Data types
slug: Web/CSS/Reference/Values/Data_types
page-type: landing-page
spec-urls: https://drafts.csswg.org/css-values/
sidebar: cssref
---

**CSS data types** define typical values (including keywords and units) accepted by CSS properties and functions. They are a special kind of [component value type](https://drafts.csswg.org/css-values/#component-types).

The most commonly-used types are defined in the [CSS Values and Units](/en-US/docs/Web/CSS/Guides/Values_and_units) module. This module also defines [functional notations](/en-US/docs/Web/CSS/Reference/Values/Functions), which allow for more complex types or processing. Other types are defined in the specifications to which they apply.

Below you will find a reference to the types that you are most likely to come across, however it is not a comprehensive reference for all types defined in every CSS specification.

## Syntax

In formal CSS syntax, data types are denoted by a keyword placed between the angle brackets `<` and `>`. They don't correspond to any tangible CSS code entity.

## Textual data types

These types include keywords and identifiers as well as strings, and URLs.

- Pre-defined keywords
  - : Keywords with a pre-defined meaning, for example, the value of `collapse` for the {{cssxref("border-collapse")}} property.
- CSS-wide keywords
  - : All properties, including custom properties, accept the CSS-wide keywords:
    - {{CSSXref("initial")}}
      - : The value specified as the property's initial value.
    - {{CSSXref("inherit")}}
      - : The computed value of the property on the element's parent.
    - {{CSSXref("revert")}}
      - : Rolls back the cascade to the value of the earlier origin.
    - {{CSSXref("revert-layer")}}
      - : Rolls back the cascade to the value of the earlier [cascade layer](/en-US/docs/Web/CSS/Reference/At-rules/@layer).
    - {{CSSXref("revert-rule")}}
      - : Rolls back the cascade to the value of an earlier matching style rule.
    - {{CSSXref("unset")}}
      - : Acts as `inherit` or `initial` depending on whether the property is inherited or not.
- {{cssxref("&lt;custom-ident&gt;")}}
  - : A user-defined identifier, for example the name assigned using the {{cssxref("grid-area")}} property.
- {{cssxref("&lt;dashed-ident&gt;")}}
  - : A `<custom-ident>` with the additional restriction that it must start with two dashes, for example, with [CSS Custom Properties](/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties).
- {{cssxref("&lt;string&gt;")}}
  - : A quoted string, such as used for a value of the {{cssxref("content")}} property.
- {{cssxref("url_value", "&lt;url&gt;")}}
  - : A pointer to a resource, for example as the value of {{cssxref("background-image")}}.
- {{cssxref("url-modifier")}}
  - : A modifier that changes how a `<url>` is interpreted, or how the resource it points to is requested.

## Numeric data types

These data types are used to indicate quantities, indexes, and positions. The majority of these are defined in the CSS values and units module, however additional types are described in other modules where they are specific to that specification alone — for example the `fr` unit in the [CSS grid layout](/en-US/docs/Web/CSS/Guides/Grid_layout) module.

- {{cssxref("&lt;integer&gt;")}}
  - : One or more decimal units 0 through 9, optionally preceded by `-` or `+`.
- {{cssxref("&lt;number&gt;")}}
  - : Real numbers which may also have a fractional component, for example `1` or `1.34`.
- {{cssxref("&lt;dimension&gt;")}}
  - : A number with a unit attached to it, for example `90deg`, `50ms`, or `15em`. This type includes distances ({{cssxref("&lt;length&gt;")}}), durations ({{cssxref("&lt;time&gt;")}}), frequencies ({{cssxref("&lt;frequency&gt;")}}), resolutions ({{cssxref("resolution")}}), and other quantities.
- {{cssxref("&lt;percentage&gt;")}}
  - : A number with a percentage sign attached to it, for example `10%`.
- {{cssxref("&lt;ratio&gt;")}}
  - : A ratio, written with the syntax `<number> / <number>`.
- {{cssxref("&lt;flex&gt;")}}
  - : A flexible length introduced for [CSS grid layout](/en-US/docs/Web/CSS/Guides/Grid_layout), written as a `<number>` with the `fr` unit attached and used for grid track sizing.

## Quantities

These {{cssxref("&lt;dimension&gt;")}} types are used to specify distance and other quantities.

- {{cssxref("&lt;length&gt;")}}
  - : Lengths are a `<dimension>` and refer to distances.
- {{cssxref("angle")}}
  - : Angles are used in properties such as {{cssxref("gradient/linear-gradient", "linear-gradient()")}} and are a `<dimension>` with one of `deg`, `grad`, `rad`, or `turn` units attached.
- {{cssxref("&lt;time&gt;")}}
  - : Duration units are a `<dimension>` with an `s` or `ms` unit.
- {{cssxref("&lt;frequency&gt;")}}
  - : Frequencies are a `<dimension>` with a `Hz` or `kHz` unit attached.
- {{cssxref("resolution")}}
  - : Is a `<dimension>` with a unit identifier of `dpi`, `dpcm`, `dppx`, or `x`.

## Combinations of types

Some CSS properties can take a {{cssxref("&lt;dimension&gt;")}} or a {{cssxref("&lt;percentage&gt;")}} value. In this case the percentage value will be resolved to a quantity that matches the allowable dimension. Properties which can accept a percentage in addition to a dimension will use one of the types listed below.

- {{cssxref("&lt;length-percentage&gt;")}}
  - : A type that can accept a length or a percentage as a value.
- {{cssxref("&lt;frequency-percentage&gt;")}}
  - : A type that can accept a frequency or a percentage as a value.
- {{cssxref("&lt;angle-percentage&gt;")}}
  - : A type that can accept an angle or a percentage as a value.
- {{cssxref("&lt;time-percentage&gt;")}}
  - : A type that can accept a time or a percentage as a value.

## Color

The [CSS color](/en-US/docs/Web/CSS/Guides/Colors) module defines the {{cssxref("&lt;color&gt;")}} data type, and other types which relate to color in CSS.

- {{cssxref("&lt;color&gt;")}}
  - : Specified as a keyword or a numerical color value.
- {{cssxref("&lt;alpha-value&gt;")}}
  - : Specifies the transparency of a color. May be a `<number>`, in which case 0 is fully transparent and 1 is fully opaque, or a `<percentage>`, in which case 0% is fully transparent and 100% fully opaque.
- {{cssxref("hue")}}
  - : Specifies the `<angle>`, with a unit identifier of `deg`, `grad`, `rad`, or `turn`, or unitless `<number>` interpreted as `deg`, of the {{glossary("color wheel")}} specific to the `<absolute-color-functions>` of which it is a component.

## Images

The [CSS images](/en-US/docs/Web/CSS/Guides/Images) module defines the data types which deal with images, including gradients.

- {{cssxref("image")}}
  - : A URL reference to an image or a color gradient.
- `<color-stop-list>`
  - : A list of two or more color stops with optional transition information using a color hint.
- `<linear-color-stop>`
  - : A `<color>` and a `<length-percentage>` to indicate the color stop for this part of the gradient.
- `<linear-color-hint>`
  - : A `<length-percentage>` to indicate how the color interpolates.
- `<ending-shape>`
  - : Used for radial gradients; can have a keyword value of `circle` or `ellipse`.
- `<size>`
  - : Determines the size of the radial gradient's ending shape. This accepts a value of a keyword or a `<length>` but not a percentage.

## 2D positioning

The {{cssxref("&lt;position&gt;")}} data type is interpreted as defined for the {{cssxref("background-position")}} property.

- {{cssxref("&lt;position&gt;")}}
  - : Defines the position of an object area. Accepts a keyword value such as `top` or `left`, or a `<length-percentage>`.

## Calculation data types

These data types are used in [CSS math function](/en-US/docs/Web/CSS/Reference/Values/Functions#math_functions) calculations.

- {{cssxref("&lt;calc-sum&gt;")}}
  - : A calculation which is a sequence of calculation values interspersed with addition (`+`) and subtraction (`-`) operators. This data type requires both values to have units.
- {{cssxref("&lt;calc-product&gt;")}}
  - : A calculation which is a sequence of calculation values interspersed with multiplication (`*`) and division (`/`) operators. When multiplying, one value must be unitless. When dividing, the second value must be unitless.
- {{cssxref("&lt;calc-value&gt;")}}
  - : Defines accepted values for calculations, values such as {{cssxref("&lt;number&gt;")}}, {{cssxref("&lt;dimension&gt;")}}, {{cssxref("&lt;percentage&gt;")}}, {{cssxref("&lt;calc-keyword&gt;")}} or nested {{cssxref("&lt;calc-sum&gt;")}} calculations.
- {{cssxref("&lt;calc-keyword&gt;")}}
  - : Defines a number of CSS keywords representing numeric constants such as `e` and `π`, that can be used in CSS math functions.

## Shape data types

The [CSS shapes](/en-US/docs/Web/CSS/Guides/Shapes) and [CSS borders and box decorations](/en-US/docs/Web/CSS/Guides/Borders_and_box_decorations) modules define shape data types:

- {{cssxref("&lt;basic-shape>")}}
  - : Describes shape functions used in the {{cssxref("clip-path")}}, {{cssxref("shape-outside")}}, and {{cssxref("offset-path")}} properties.
- {{cssxref("&lt;corner-shape-value>")}}
  - : Describes the shape of a container corner. It is used by the {{cssxref("corner-shape")}} shorthand property and its [constituent properties](/en-US/docs/Web/CSS/Reference/Properties/corner-shape#constituent_properties) to specify the shape applied to affected container corners.

## Alphabetical index of data types

- {{cssxref("absolute-size")}}
- {{cssxref("alpha-value")}}
- {{cssxref("angle")}}
- {{cssxref("angle-percentage")}}
- {{cssxref("axis")}}
- {{cssxref("baseline-position")}}
- {{cssxref("basic-shape")}}
- {{cssxref("blend-mode")}}
- {{cssxref("box-edge")}}
- {{cssxref("calc-keyword")}}
- {{cssxref("calc-sum")}}
- {{cssxref("color_value", "&lt;color&gt;")}}
- {{cssxref("color-interpolation-method")}}
- {{cssxref("content-distribution")}}
- {{cssxref("content-position")}}
- {{cssxref("corner-shape-value")}} {{experimental_inline}}
- {{cssxref("custom-ident")}}
- {{cssxref("dashed-function")}} {{experimental_inline}}
- {{cssxref("dashed-ident")}}
- {{cssxref("dimension")}}
- {{cssxref("display-box")}}
- {{cssxref("display-inside")}}
- {{cssxref("display-internal")}}
- {{cssxref("display-legacy")}}
- {{cssxref("display-listitem")}}
- {{cssxref("display-outside")}}
- {{cssxref("easing-function")}}
- {{cssxref("filter-function")}}
- {{cssxref("flex_value", "&lt;flex&gt;")}}
- {{cssxref("frequency")}}
- {{cssxref("frequency-percentage")}}
- {{cssxref("generic-family")}}
- {{cssxref("gradient")}}
- {{cssxref("hex-color")}}
- {{cssxref("hue")}}
- {{cssxref("hue-interpolation-method")}}
- {{cssxref("ident")}}
- {{cssxref("image")}}
- {{cssxref("integer")}}
- {{cssxref("length")}}
- {{cssxref("length-percentage")}}
- {{cssxref("line-style")}}
- {{cssxref("line-width")}}
- {{cssxref("named-color")}}
- {{cssxref("number")}}
- {{cssxref("overflow_value", "&lt;overflow&gt;")}}
- {{cssxref("overflow-position")}}
- {{cssxref("percentage")}}
- {{cssxref("position_value", "&lt;position&gt;")}}
- {{cssxref("position-area_value", "&lt;position-area&gt;")}}
- {{cssxref("ratio")}}
- {{cssxref("relative-size")}}
- {{cssxref("resolution")}}
- {{cssxref("self-position")}}
- {{cssxref("shape")}} {{deprecated_inline}}
- {{cssxref("string")}}
- {{cssxref("system-color")}}
- {{cssxref("text-edge")}}
- {{cssxref("time")}}
- {{cssxref("timeline-range-name")}}
- {{cssxref("time-percentage")}}
- {{cssxref("transform-function")}}
- {{cssxref("url_value", "&lt;url&gt;")}}
- {{cssxref("url-modifier")}}

## Specifications

{{Specifications}}

## See also

- [CSS values and units](/en-US/docs/Web/CSS/Guides/Values_and_units) module
- [Learn: Values and units](/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units)
- [CSS functional notation](/en-US/docs/Web/CSS/Reference/Values/Functions)
