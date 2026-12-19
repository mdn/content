---
title: CSS view transitions
short-title: View transitions
slug: Web/CSS/Guides/View_transitions
page-type: css-module
spec-urls:
  - https://drafts.csswg.org/css-view-transitions-1/
  - https://drafts.csswg.org/css-view-transitions-2/
sidebar: cssref
---

The **CSS view transitions** module defines the behavior of the [View Transition API](/en-US/docs/Web/API/View_Transition_API), which allows developers to create animated transitions between different states within a document and across documents. This module also defines the CSS properties and pseudo-elements for styling these transitions.

## Reference

### Properties

- {{cssxref("view-transition-class")}}
- {{cssxref("view-transition-group")}}
- {{cssxref("view-transition-name")}}
- {{cssxref("view-transition-scope")}}

### At-rules and descriptors

- {{cssxref("@view-transition")}}
  - [`navigation`](/en-US/docs/Web/CSS/Reference/At-rules/@view-transition#navigation) descriptor

### Selectors and pseudo-elements

- {{cssxref(":active-view-transition")}}
- {{cssxref(":active-view-transition-type()")}}
- {{cssxref("::view-transition")}}
- {{cssxref("::view-transition-image-pair()")}}
- {{cssxref("::view-transition-group()")}}
- {{cssxref("::view-transition-group-children()")}}
- {{cssxref("::view-transition-new()")}}
- {{cssxref("::view-transition-old()")}}

### Interfaces

- {{domxref("CSSViewTransitionRule")}}
- {{domxref("ViewTransition")}}
  - {{domxref("ViewTransition.skipTransition()")}} method
  - {{domxref("ViewTransition.updateCallbackDone")}}
  - {{domxref("ViewTransition.ready")}}
  - {{domxref("ViewTransition.finished")}}
  - {{domxref("ViewTransition.transitionRoot")}}
- {{domxref("Document.startViewTransition()")}} method
- {{domxref("Document.activeViewTransition")}}
- {{domxref("Element.startViewTransition()")}} method
- {{domxref("Element.activeViewTransition")}}

## Guides

- [Using the View Transition API](/en-US/docs/Web/API/View_Transition_API/Using)
  - : Explains how to create view transitions and customize transition animations, including manipulating active view transitions.
- [Using view transition types](/en-US/docs/Web/API/View_Transition_API/Using_types)
  - : Shows how to use types along with same-document view transitions and cross-document view transitions.
- [Using element-scoped view transitions](/en-US/docs/Web/API/View_Transition_API/Using_element-scoped)
  - : Covers how element-scoped view transitions work, and how to use them.

## Related concepts

- {{domxref("PageRevealEvent", "pagereveal")}} event
- {{domxref("PageSwapEvent", "pageswap")}} event
- {{domxref("Document.visibilityState")}}

- [CSS animations](/en-US/docs/Web/CSS/Guides/Animations) module
  - {{cssxref("animation")}}
  - {{cssxref("@keyframes")}}
  - {{domxref("CSSKeyframesRule")}}
  - {{domxref("CSSStyleRule")}}
  - [Web animations API](/en-US/docs/Web/API/Web_Animations_API)

- [CSS transforms](/en-US/docs/Web/CSS/Guides/Transforms) module
  - {{cssxref("transform")}}
  - {{cssxref("transform-function")}}

## Specifications

{{Specifications}}

## See also

- [Pseudo-elements](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements)
- [Functional pseudo-classes](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes#functional_pseudo-classes)
- [Learn: Pseudo-classes and pseudo-elements](/en-US/docs/Learn_web_development/Core/Styling_basics/Pseudo_classes_and_elements)
