---
title: "`<axis>` CSS type"
short-title: <axis>
slug: Web/CSS/Reference/Values/axis
page-type: css-type
browser-compat: css.types.axis
spec-urls: https://drafts.csswg.org/scroll-animations/#typedef-axis
sidebar: cssref
---

The **`<axis>`** {{glossary("enumerated")}} data type specifies the scrolling direction of the {{glossary("scroll container")}} controlling a [scroll timeline](/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines).

## Associated properties and functions

This data type is accepted in the value of the following CSS properties:

- {{cssxref("scroll-timeline-axis")}}
- {{cssxref("scroll-timeline")}} shorthand
- {{cssxref("view-timeline-axis")}}
- {{cssxref("view-timeline")}} shorthand

This data type is also accepted as an argument in the following [CSS functions](/en-US/docs/Web/CSS/Reference/Values/Functions):

- {{cssxref("animation-timeline/scroll", "scroll()")}}
- {{cssxref("animation-timeline/view", "view()")}}

## Syntax

The `<axis>` data type is defined using a keyword value chosen from the following list:

- `block`
  - : The block axis of the scroller element, which is the axis in the direction perpendicular to the flow of text within a line. For horizontal writing modes, such as standard English, this is the same as `y`, while for vertical writing modes, it is the same as `x`.
- `inline`
  - : The inline axis of the scroller element, which is the axis in the direction parallel to the flow of text in a line. For horizontal writing modes, this is the same as `x`, while for vertical writing modes, this is the same as `y`.
- `x`
  - : The horizontal axis of the scroller element.
- `y`
  - : The vertical axis of the scroller element.

## Formal syntax

{{CSSSyntaxRaw(`<axis> = block | inline | x | y`)}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("animation-timeline")}}
- [Scroll-driven animation timelines](/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines) guide
- [CSS scroll-driven animations](/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) module
- [CSS animation triggers](/en-US/docs/Web/CSS/Guides/Animation_triggers) module
