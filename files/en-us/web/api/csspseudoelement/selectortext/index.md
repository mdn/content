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

A string representing the normalized text of the selector used to select the pseudo-element.

## Description

The `selectorText` property provides a way to access the normalized selector text that identifies the pseudo-element. This is often the same as the text returned by the {{DOMxRef("CSSPseudoElement.type")}} property. For example, if the pseudo-element represented by `CSSPseudoElement` is `::before`, then its `type` and `selectorText` will both equal `::before`.

However, if the represented pseudo-element takes an argument, `type` returns only the pseudo-element name, while `selectorText` includes the argument. For example, if `CSSPseudoElement` represents a {{cssxref("::view-transition-group()")}} with its argument set to `header`, its `type` will equal `::view-transition-group()` but its `selectorText` will equal `::view-transition-group(header)`.

For some pseudo-elements, the argument that `selectorText` reports can be written in physical or logical terms depending on how the `CSSPseudoElement` was created. For example, the {{cssxref("::scroll-button()")}} pseudo-element can take physical values such as `left` and `right`, and logical values such as `inline-start` and `inline-end`.

- If the author creates the `CSSPseudoElement` object by calling {{DOMxRef("Element.pseudo()")}}, `selectorText` reflects the form they specified, whether physical or logical.
- If the browser creates it, for example, as an event or animation target, `selectorText` always uses a logical direction, such as `::scroll-button(inline-start)`. The following code snippet detects a click on the next scroll button:
  ```js
  carousel.addEventListener("click", (event) => {
    if (event.pseudoTarget?.selectorText === "::scroll-button(inline-end)") {
      // the user clicked the "next" scroll button
    }
  });
  ```

Physical directions depend on the writing mode and direction. `::scroll-button(left)` for example selects the button at the inline-start side in left-to-right text, but the inline-end side in right-to-left text. Two `CSSPseudoElement` objects with different `selectorText` values may therefore refer to the same button, and the same `selectorText` can refer to different buttons in different writing modes.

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
