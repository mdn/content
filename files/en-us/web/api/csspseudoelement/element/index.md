---
title: "CSSPseudoElement: element property"
short-title: element
slug: Web/API/CSSPseudoElement/element
page-type: web-api-instance-property
status:
  - experimental
browser-compat: api.CSSPseudoElement.element
---

{{APIRef}}{{SeeCompatTable}}

The **`element`** read-only property of the {{DOMxRef("CSSPseudoElement")}} interface returns a reference to the ultimate originating element of the pseudo-element.

This differs from the {{DOMxRef("CSSPseudoElement.parent")}} property, which returns a reference to the pseudo-element's _immediate_ originating element: This can be either an {{DOMxRef("Element")}}, or a `CSSPseudoElement` in the case of a [nested pseudo-element](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements#nesting_pseudo-elements).

## Value

An {{DOMxRef("Element")}} representing the pseudo-element's ultimate originating parent element.

## Examples

### Basic usage

The example below demonstrates the relationship between `CSSPseudoElement.element` and {{DOMxRef("Element.pseudo()")}}.

Given the following HTML:

```html
<p>This paragraph is <q>Great</q>.</p>
```

The following script gets references to the {{htmlelement("q")}} element, the `CSSPseudoElement` object returned by invoking `pseudo("::after")` on the `<q>` element, and the object contained by the `CSSPseudoElement` object's `element` property. Comparing the `<q>` element object with the `element` property shows that they are equal — the `<q>` element _is_ the `CSSPseudoElement`'s originating element.

```js
const myElement = document.querySelector("q");
const cssPseudoElement = myElement.pseudo("::after");
const originatingElement = cssPseudoElement.element;

console.log(myElement === originatingElement); // Outputs true
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{DOMxRef("CSSPseudoElement.parent")}}
- {{DOMxRef("CSSPseudoElement.pseudo()")}}
- {{DOMxRef("Element.pseudo()")}}
