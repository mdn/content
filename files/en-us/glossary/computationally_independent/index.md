---
title: Computationally Independent
slug: Glossary/Computationally_independent
page-type: glossary-definition
sidebar: glossarysidebar
---

A property value is **computationally independent** if it can be converted into a computed value using only the value of the property on the element, and "global" information that cannot be changed by CSS. This means that the value can be parsed at run time and does not depend on the context of something else.

For example, [absolute length units](/en-US/docs/Web/CSS/Reference/Values/length#absolute_length_units) (such as `5px`, `2cm`, or `5mm`) are computationally independent, as converting it into a computed value does not change then at all. Physical units such as `1in` are computationally independent, as converting it into a computed value relies only on the "global knowledge" that `1in` is `96px`, which can not be altered or adjusted by anything in CSS.

On the other hand, [relative length units](/en-US/docs/Web/CSS/Reference/Values/length#relative_length_units) (such `3em`, `45ch`, or `30vi`) are not computationally independent, because they relies on the value of elements or viewports. Neither is a value with a [var()](/en-US/docs/Web/CSS/Reference/Values/var) function, because it relies on the value of a custom property.

## See also

- [`initial-value`](/en-US/docs/Web/CSS/Reference/At-rules/@property/initial-value) `@property` descriptor
- [Computationally independent](https://drafts.css-houdini.org/css-properties-values-api-1/#computationally-independent) on CSS Properties and Values API Level 1
