---
title: "Element: ariaActionsElements property"
short-title: ariaActionsElements
slug: Web/API/Element/ariaActionsElements
page-type: web-api-instance-property
browser-compat: api.Element.ariaActionsElements
---

{{APIRef("DOM")}}

The **`ariaActionsElements`** property of the {{domxref("Element")}} interface is used to get or set an array of references to the elements representing a control's secondary actions, as referenced in its [`aria-actions`](/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-actions) attribute.

## Value

An array containing one or more `Element` references, or `undefined` if the element's `aria-actions` attribute doesn't contain any references to valid secondary action controls.

## Examples

### Basic usage

In the following HTML, we have two list items, each containing two buttons. In each case, we assign a delete button as a secondary action to the main shopping item button. This is done by referencing the delete button's `id` inside the main button's `aria-actions` attribute.

```html
<ul>
  <li id="item1">
    <button class="main" aria-actions="delete-button1">Milk</button>
    <button
      class="delete"
      id="delete-button1"
      tabindex="-1"
      aria-label="Delete item">
      ×
    </button>
  </li>
  <li id="item2">
    <button class="main" aria-actions="delete-button2">Bread</button>
    <button
      class="delete"
      id="delete-button2"
      tabindex="-1"
      aria-label="Delete item">
      ×
    </button>
  </li>
</ul>
```

We can now return references to the elements representing each main button's secondary action using `ariaActionsElements`, like this:

```js
const btn = document.querySelector(".main");

console.log(btn.ariaActionsElements[0]);
// <button class="delete" id="delete-button1" tabindex="-1" aria-label="Delete item">×</button>
```

We can also set new secondary actions like so:

```js
btn.ariaActionsElements = [controlElem1, controlElem2];
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`aria-actions`](/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-actions)
