---
title: "CSSPseudoElement: selectorText property"
short-title: selectorText
slug: Web/API/CSSPseudoElement/selectorText
page-type: web-api-instance-property
status:
  - experimental
browser-compat: api.CSSPseudoElement.selectorText
---

{{APIRef}}{{SeeCompatTable}}

The **`selectorText`** read-only property of the {{DOMxRef("CSSPseudoElement")}} interface is the selector text used to select the pseudo-element.

## Value

A string representing the text of the selector used to select the pseudo-element.

Supported pseudo-elements are:

- {{cssxref("::after")}}
- {{cssxref("::before")}}
- {{cssxref("::marker")}}

## Description

The `selectorText` property provides a way to access the pseudo-element selector used to select the pseudo-element. This is often the same as the text returned by the {{DOMxRef("CSSPseudoElement.type")}} property. For example, if the pseudo-element is `::before`, then its `type` and `selectorText` will both equal `::before`.

However, if the pseudo-element is a left-hand {{cssxref("::scroll-button()")}} (not yet representable by `CSSPseudoElement`), its `type` will equal `::scroll-button()` but its `selectorText` will equal `::scroll-button(left)`.

## Examples

### Basic usage

Given the following HTML:

```html
<p>I am a paragraph</p>
```

The following JavaScript will return the {{htmlelement("p")}} element's `::after` pseudo-element's `type` and `selectorText`:

```js
const pElem = document.querySelector("p");
const afterPseudoElement = pElem.pseudo("::after");
console.log(afterPseudoElement.type); // ::after
console.log(afterPseudoElement.selectorText); // ::after
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{DOMxRef("Element.pseudo()")}}
- {{DOMxRef("CSSPseudoElement.pseudo()")}}
- [List of pseudo-elements](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements#alphabetical_index)
