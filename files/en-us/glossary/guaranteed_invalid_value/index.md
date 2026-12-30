---
title: Guaranteed-invalid value
slug: Glossary/guaranteed_invalid_value
page-type: glossary-definition
sidebar: glossarysidebar
---

In CSS the guaranteed-invalid value is {{CSSXref("initial")}}.

When a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*)'s value is the guaranteed-invalid value, the {{CSSXref("var")}} function cannot use it for substitution. Attempting to do so makes the declaration [_invalid at computed-value time_](/en-US/docs/Web/CSS/Guides/Cascade/Property_value_processing#invalid_at_computed-value_time), unless a valid fallback is specified.

## See also

- CSS {{CSSXref("initial")}}
- CSS {{CSSXref("var")}}
- [CSS Custom Properties for Cascading Variables Module Level 1](https://drafts.csswg.org/css-variables/#guaranteed-invalid) specification
