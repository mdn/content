---
title: Computationally independent
slug: Glossary/Computationally_independent
page-type: glossary-definition
sidebar: glossarysidebar
---

A property value is **computationally independent** if it can be converted into a [computed value](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#computed_value) using only the value of the property on the element, and "global" information that can't be changed by CSS.

For example, `5px` is computationally independent, because it doesn't change when converted into a computed value. Other [absolute length units](/en-US/docs/Web/CSS/Reference/Values/length#absolute_length_units), such as `2cm` or `1in`, are computationally independent too: converting them relies only on the "global" knowledge that `1in` is always `96px`, which can't be changed by CSS.

On the other hand, [relative length units](/en-US/docs/Web/CSS/Reference/Values/length#relative_length_units), such as `3em`, `45ch`, or `30vi`, aren't computationally independent, because they depend on a font size or the viewport size. Neither is a value with a {{cssxref("var()")}} function, because it depends on the value of a custom property.

## See also

- {{cssxref("@property/initial-value", "initial-value")}} `@property` descriptor
- [Computationally independent](https://drafts.css-houdini.org/css-properties-values-api-1/#computationally-independent) in the CSS Properties and Values API Level 1 specification
- [Registering CSS custom properties](/en-US/docs/Web/CSS/Guides/Properties_and_values_API/Registering_properties)
