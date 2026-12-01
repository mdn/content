---
title: CSSPseudoElement
slug: Web/API/CSSPseudoElement
page-type: web-api-interface
status:
  - experimental
browser-compat: api.CSSPseudoElement
---

{{APIRef}}{{SeeCompatTable}}

The **`CSSPseudoElement`** interface represents a [pseudo-element](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements).

Instances of this interface may be obtained by calling {{DOMxRef("Element.pseudo()")}} or {{DOMxRef("CSSPseudoElement.pseudo()")}}.

## Instance properties

- {{DOMxRef("CSSPseudoElement.element")}} {{Experimental_Inline}} {{ReadOnlyInline}}
  - : Returns the ultimate originating {{DOMxRef("Element")}} of the pseudo-element.
- {{DOMxRef("CSSPseudoElement.parent")}} {{Experimental_Inline}} {{ReadOnlyInline}}
  - : Returns the immediate originating element of the pseudo-element.
- {{DOMxRef("CSSPseudoElement.selectorText")}} {{Experimental_Inline}} {{ReadOnlyInline}}
  - : Returns the selector text used to select the pseudo-element.
- {{DOMxRef("CSSPseudoElement.type")}} {{Experimental_Inline}} {{ReadOnlyInline}}
  - : Returns the type of pseudo-element.

## Instance methods

- {{DOMxRef("CSSPseudoElement.pseudo()")}} {{experimental_inline}}
  - : Returns a `CSSPseudoElement` instance representing a specific [nested pseudo-element](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements#nesting_pseudo-elements)

## Description

The **`CSSPseudoElement`** interface represents a [pseudo-element](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements). You can retrieve a representation of a pseudo-element attached to a DOM element using the {{DOMxRef("Element.pseudo()")}} method, or a representation of a [nested pseudo-element](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements#nesting_pseudo-elements) (for example, the `::marker` in `::before::marker`) using the {{DOMxRef("CSSPseudoElement.pseudo()")}} method.

The {{DOMxRef("CSSPseudoElement.type")}} property returns a string representing the type of the pseudo-element, whereas the {{DOMxRef("CSSPseudoElement.selectorText")}} property returns the exact selector used to select it. This is the same in most cases, but may differ in cases where the selector takes an argument (for example, `::scroll-button()` versus `::scroll-button(left)`).

Currently supported types are:

- {{cssxref("::after")}}
- {{cssxref("::before")}}
- {{cssxref("::marker")}}

The {{DOMxRef("CSSPseudoElement.element")}} and {{DOMxRef("CSSPseudoElement.parent")}} properties sound similar, but they have a difference in functionality:

- The `element` property always returns an {{domxref("Element")}}: A reference to the ultimate originating element of the pseudo-element or nested pseudo-element.
- The `parent` property returns a reference to the pseudo-element's _immediate_ originating element: This can be either an {{DOMxRef("Element")}}, or a `CSSPseudoElement` in the case of a [nested pseudo-element](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements#nesting_pseudo-elements).

## Examples

### Basic example using Element.pseudo

Give the following HTML:

```html
<p>This paragraph is <q>Great</q>.</p>
```

We can log the `element` and `type` of the `CSSPseudoElement` object representing the {{htmlelement("q")}} element's `::before` pseudo-element using the following script:

```js
const element = document.querySelector("q");
const cssPseudoElement = element.pseudo("::before");
console.log(cssPseudoElement.element); // [object HTMLQuoteElement]
console.log(cssPseudoElement.type); // ::before
```

It is fair to say that the `CSSPseudoElement` represents the opening quotation mark, as modern browsers tend to automatically add quotation marks around text inside a `<q>` element.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{DOMxRef("Element.pseudo()")}}
- {{DOMxRef("Web Animations API", "", "", "true")}}
- {{DOMxRef("Element.animate()")}}
- [CSS pseudo-elements](/en-US/docs/Web/CSS/Guides/Pseudo-elements) module
