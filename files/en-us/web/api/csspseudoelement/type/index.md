---
title: "CSSPseudoElement: type property"
short-title: type
slug: Web/API/CSSPseudoElement/type
page-type: web-api-instance-property
status:
  - experimental
browser-compat: api.CSSPseudoElement.type
---

{{APIRef}}{{SeeCompatTable}}

The **`type`** read-only property of the {{DOMxRef("CSSPseudoElement")}} interface returns the type of the pseudo-element as a string.

## Value

A string representing the type of pseudo-element represented by the `CSSPseudoElement`. Possible values are:

- {{cssxref("::after")}}
- {{cssxref("::before")}}
- {{cssxref("::marker")}}

## Examples

### Basic usage

The example below demonstrates the relationship between `CSSPseudoElement.type` and {{DOMxRef("Element.pseudo()")}}.

Given the following HTML:

```html
<p>This paragraph is <q>Great</q>.</p>
```

The following script gets references to the {{htmlelement("q")}} element, the `CSSPseudoElement` object returned by invoking `pseudo("::after")` on the `<q>` element, and the value contained by the `CSSPseudoElement` object's `type` property. Comparing the `::after` pseudo-element selector passed to `pseudo()` with the `type` property shows that they are equal — the `type` property contains the pseudo-element selector text used to return the `CSSPseudoElement` object.

```js
const myElement = document.querySelector("q");
const mySelector = "::after";
const cssPseudoElement = myElement.pseudo(mySelector);
const typeOfPseudoElement = cssPseudoElement.type;

console.log(mySelector === typeOfPseudoElement); // Outputs true
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{DOMxRef("Element.pseudo()")}}
- {{DOMxRef("CSSPseudoElement.pseudo()")}}
- [List of pseudo-elements](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements#alphabetical_index)
