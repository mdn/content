---
title: "`<baseline-position>` CSS type"
short-title: <baseline-position>
slug: Web/CSS/Reference/Values/baseline-position
page-type: css-type
spec-urls: https://drafts.csswg.org/css-align/#typedef-baseline-position
sidebar: cssref
---

The **`<baseline-position>`** {{glossary("enumerated")}} value type represents a `baseline` alignment with the `first` or `last` modifier.

## Associated properties

- {{cssxref("-webkit-align-content")}}
- {{cssxref("-webkit-align-items")}}
- {{cssxref("-webkit-align-self")}}
- {{cssxref("align-content")}}
- {{cssxref("align-items")}}
- {{cssxref("align-self")}}
- {{cssxref("justify-items")}}
- {{cssxref("justify-self")}}
- {{cssxref("place-content")}}
- {{cssxref("place-items")}}
- {{cssxref("place-self")}}

## Syntax

```plain
<baseline-position> = [ first | last ]? && baseline
```

## Values

The `<baseline-position>` data type is defined using a keyterm value chosen from the following list:

- `baseline`
  - : Computes to `first baseline`.

- `first baseline`
  - : Aligns the alignment baseline of the box's first baseline set with the corresponding baseline of its baseline-sharing group.

- `last baseline`
  - : Aligns the alignment baseline of the box's last baseline set with the corresponding baseline of its baseline-sharing group.

## Description

The `<baseline-position>` enumerated value type is specified using an optional `first` or `last` modifier with the `baseline` value. 
The `first` and `last` values give a box a baseline alignment preference, defaulting to `first` if the modifier is omitted.
If a box does not belong to a shared alignment context, then the fallback alignment is used.
The fallback alignment is also used to align the baseline-sharing group within its {{glossary("alignment container")}}.

Baseline alignment is a positional alignment that aligns alignable features within a shared alignment context (such as cells within a row) by matching up their alignment baselines. For `justify-self` and `align-self`, the aligned feature is the item's margin box. With `justify-content` and `align-content`, the content feature that determines the alignment depends on the layout mode. 

If the position of the alignment of the elements within a baseline-sharing group is not fully constrained by baseline alignment (i.e., they could be shifted within their respective alignment containers while maintaining baseline alignment), they are fallback-aligned. The fallback alignment for `baseline` and `first baseline` is `safe self-start` for self-alignment or `safe start` for content distribution. The fallback alignment for `last baseline` is `safe self-end` for self-alignment or `safe end` for content distribution.

## Specifications

{{Specifications}}

## See also

- Properties that use this data type: {{cssxref("align-content")}}, {{cssxref("align-items")}}, {{cssxref("align-self")}}, {{cssxref("justify-items")}}, {{cssxref("justify-self")}}, {{cssxref("place-content")}}, {{cssxref("place-items")}}, and {{cssxref("place-self")}}
- Other box alignment data types: {{cssxref("content-distribution")}}, {{cssxref("content-position")}}, {{cssxref("overflow-position")}}, and {{cssxref("self-position")}}
- [CSS box alignment](/en-US/docs/Web/CSS/Guides/Box_alignment) module
- [CSS flexible box layout](/en-US/docs/Web/CSS/Guides/Flexible_box_layout) module
- [CSS grid layout](/en-US/docs/Web/CSS/Guides/Grid_layout) module
