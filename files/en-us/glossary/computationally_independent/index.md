---
title: Computationally independent
slug: Glossary/Computationally_independent
page-type: glossary-definition
sidebar: glossarysidebar
---

A property value is **computationally independent** if it can be converted into a [computed value](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#computed_value) using only the value of the property on the element, and "global" information that can't be changed by CSS.

For example, `5px` is computationally independent, because it doesn't change when converted into a computed value. Other [absolute length units](/en-US/docs/Web/CSS/Reference/Values/length#absolute_length_units), such as `2cm` or `1in`, are computationally independent too: converting them relies only on the "global" knowledge that `1in` is always `96px`, which can't be changed by CSS.

On the other hand, [relative length units](/en-US/docs/Web/CSS/Reference/Values/length#relative_length_units) (such `3em`, `45ch`, or `30vi`) are not computationally independent, because they relies on the value of elements or viewports. Neither is a value with a [var()](/en-US/docs/Web/CSS/Reference/Values/var) function, because it relies on the value of a custom property.

## See also

- [`initial-value`](/en-US/docs/Web/CSS/Reference/At-rules/@property/initial-value) `@property` descriptor
- [Computationally independent](https://drafts.css-houdini.org/css-properties-values-api-1/#computationally-independent) on CSS Properties and Values API Level 1
