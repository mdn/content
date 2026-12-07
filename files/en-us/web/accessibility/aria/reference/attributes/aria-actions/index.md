---
title: "ARIA: aria-actions attribute"
short-title: aria-actions
slug: Web/Accessibility/ARIA/Reference/Attributes/aria-actions
page-type: aria-attribute
sidebar: accessibilitysidebar
---

The global `aria-actions` attribute allows you to expose secondary functions within a composite control to screen reader users as actions when they focus on the main control. This can result in improved discoverability and user experience — a complex control can have its functions presented granularly by the screen reader but still be presented as a single tab stop.

## Description

Several modern UI patterns involve a control or widget that is considered as a single entity (for example, in terms of focus) but which has "secondary actions" that can be performed on it. Examples include the close button on a tab, a delete button on a shopping list app, or edit and delete buttons on an address book entry.

For example, we might have a shopping list item represented by an {{htmlelement("li")}} with two buttons inside it, one button representing the shopping item that can be focused to perform the primary action (for example, check the item off the list once it's in your shopping trolley), and another button to delete the item if you no longer want to buy it.

```html
<ul>
  <li id="item">
    <button>Milk</button>
    <button aria-label="Delete item">×</button>
  </li>

  ...
</ul>
```

This makes sense to a sighted user, but enabling such controls to be discovered by assistive technology (AT) in a sensible way is challenging. The buttons are announced as two separate entities by a screen reader, and their relationship is not made particularly clear.

We can improve this situation using the `aria-actions` attribute:

```html
<ul>
  <li id="item">
    <button aria-actions="delete-button another-action">Milk</button>
    <button id="delete-button" tabindex="-1" aria-label="Delete item">×</button>
    <button id="another-action" tabindex="-1" ...>...</button>
  </li>

  ...
</ul>
```

We give each control that represents a secondary action an ID, and then reference the IDs in a space-separated list in the primary control's `aria-actions` attribute. We also set a [`tabindex`](/en-US/docs/Web/HTML/Reference/Global_attributes/tabindex) of `-1` so that the secondary controls are not focusable except through script. The result of this is that a screen reader will announce the primary control when focused before saying that it has actions available. VoiceOver for example will make these available in its Actions menu, and selecting an action will have the same effect as clicking its associated button.

You have to use JavaScript to program the button click functionality and provide some kind of alternative keyboard accessibility for the secondary actions, but this is achievable.

The examples in this article use {{htmlelement("button")}} controls, but you can use pretty much any interactive element to represent the primary and secondary action controls, including links, form inputs, and arbitrary markup with roles such as [`button`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/button_role), [`checkbox`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/checkbox_role), or [`link`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/link_role).

The controls need to be siblings. The association won't work if they are nested inside one another, or in different parts of the DOM tree.

You can return an array of references to the elements representing a control's secondary actions (as referenced in its `aria-actions` attribute) using the {{domxref("Element.ariaActionsElements")}} property.

## Values

- `<string>`
  - : The value is string containing one or more space-separated values representing the IDs of the controls that are secondary actions to the primary control the attribute is set on.

## Associated roles

Any role representing an interactive control, such as `button`, `checkbox`, or `link`.

## Examples

### Basic usage

This example presents two basic shopping item controls, each with a secondary delete action, showing how the secondary actions can be associated with the primary controls and exposed by AT.

#### HTML

We have a list. Each item contains two buttons. The first one in each case is the primary control. It has an `aria-actions` attribute set on it containing the second one's `id` attribute to associate the two together. The second button represents the first button's secondary control; it additionally has a `class` set on it so all the secondary controls can be selected together, a `tabindex` of `-1` to stop it being focused by normal tab controls, and an `aria-label` to describe its purpose to AT users.

```html live-sample___basic-usage
<ul>
  <li id="item1">
    <button aria-actions="delete-button2">Milk</button>
    <button
      class="delete"
      id="delete-button2"
      tabindex="-1"
      aria-label="Delete item">
      ×
    </button>
  </li>
  <li id="item2">
    <button aria-actions="delete-button1">Bread</button>
    <button
      class="delete"
      id="delete-button1"
      tabindex="-1"
      aria-label="Delete item">
      ×
    </button>
  </li>
</ul>
```

#### CSS

We remove the default {{cssxref("border")}} from each button, and define a `deleted` class selector that strikes through any text it is applied to and colors it red.

```css live-sample___basic-usage
button {
  border: none;
}

.deleted {
  color: red;
  text-decoration: solid line-through 2px;
}
```

#### JavaScript

We get references to all the buttons then add a `click` event handler to each one. In each case, activating the delete button toggles the `deleted` class on the primary action button, changing its style so that it "deletes" and "undeletes", and focuses it.

```js live-sample___basic-usage
const deleteBtns = document.querySelectorAll(".delete");

deleteBtns.forEach((btn) => {
  const firstBtn = btn.previousElementSibling;
  btn.addEventListener("click", () => {
    firstBtn.classList.toggle("deleted");
    firstBtn.focus();
  });
});
```

#### Result

{{embedlivesample("basic-usage", "100%", "150")}}

Try clicking one of the delete buttons to show how the delete styling is toggled on and off. Now test the example with a screen reader — focus one of the primary controls and note how the screen reader announces that actions are available. When you open the Actions menu for the primary control, you will see the delete action appear under the secondary control button's `aria-label` text — "Delete item".

The primary control doesn't actually do anything in this case — this is fine for the demo, as the point is to demonstrate exposing the secondary actions.

### A shopping list app with aria actions

This example builds on the previous one, presenting a working shopping list app with a mouse, keyboard, and AT-accessible delete action provided for each shopping item.

#### HTML

The shopping list HTML is similar to the previous example, except that we will generate each list item dynamically with JavaScript. Additionally, we have a {{htmlelement("form")}} containing a text {{htmlelement("input")}} to enter new shopping items, a heading, and some text instructions.

```html live-sample___shopping-list
<h1>Shopping list</h1>

<form>
  <label>New item <input required /></label>
  <button>Add</button>
</form>

<p>
  Tab to an item, then press Enter to toggle bought, or Delete to remove it.
</p>

<ul></ul>
```

#### CSS

We've hidden the CSS for this example for brevity — understanding it isn't essential to understanding how the `aria-actions` functionality works. You can see the full source code in MDN Playground by clicking the "Play" button in the live example (see the [result](#result_2) section).

```css hidden live-sample___shopping-list
:root {
  font-family: sans-serif;
}
body {
  max-width: 30rem;
  margin: 2rem auto;
  padding: 0 1rem;
}
ul {
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
}
.bought {
  color: #1a7f37;
}
.status {
  position: absolute;
  left: -9999px;
}
form input,
form button {
  font: inherit;
  padding: 0.3rem 0.6rem;
}
form button {
  color: #fff;
  background: #1a56db;
  border: 0;
  border-radius: 4px;
  cursor: pointer;
}
li button {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
}
.item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0;
  text-align: left;
}
.item::before {
  content: "";
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
  line-height: 1;
  border: 1px solid currentColor;
  border-radius: 3px;
}
.bought .item::before {
  content: "✓" / "";
}
.delete {
  color: GrayText;
}
.delete::before {
  content: "×" / "";
  font-size: 1.25rem;
}
```

#### JavaScript

We start by getting references to the `<form>`, `<input>`, and `<ul>` elements, and defining a `count` variable that will iterate as each new shopping item is created so we can give them unique IDs:

```js live-sample___shopping-list
const form = document.querySelector("form");
const input = document.querySelector("input");
const list = document.querySelector("ul");
let count = 0;
```

Next, we add a `submit` handler to our `<form>`. Inside, we call `preventDefault()` on the event object to stop the form submitting, create a unique `id` value, and increment the `count` variable. We then insert a new list item inside the `<ul>` with two buttons. The primary action button is given an `aria-actions` attribute containing the ID and an [`aria-description`](/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-description) to describe to AT users what the button does. The primary button also contains two {{htmlelement("span")}} elements — `name` contains the shopping item name, and `status` contains a status message informing AT users whether the item has been bought or not.

The secondary button is given a `class` of `delete`, an `id` equal to the ID (associating it with the primary action as a secondary action), a `tabindex` of `-1` to remove standard keyboard focus, and a descriptive `aria-label`.

Finally for the `submit` handler, we insert the value entered into the form `<input>` into the name `<span>`, and empty the `<input>` value ready for the next item to be entered.

```js live-sample___shopping-list
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = `item-${count++}`;
  list.insertAdjacentHTML(
    "beforeend",
    `
        <li>
          <button class="item" aria-actions="${id}-delete"
                  aria-description="Press Enter to toggle bought status">
            <span class="name"></span>
            <span class="status">not bought</span>
          </button>
          <button class="delete" id="${id}-delete" tabindex="-1" aria-label="Delete item"></button>
        </li>`,
  );
  list.lastElementChild.querySelector(".name").textContent = input.value;
  input.value = "";
});
```

Next, we define two utility functions:

- `toggle()` adds or removes a `class` of `bought` on the current `<li>` for styling purposes, and toggles the `status` `<span>`'s text content between "bought" and "not bought".
- `remove()` tries to find an adjacent sibling to the current `<li>`, and if so, focuses it, before deleting the current `<li>` from the DOM.

```js live-sample___shopping-list
function toggle(li) {
  const bought = li.classList.toggle("bought");
  li.querySelector(".status").textContent = bought ? "bought" : "not bought";
}

function remove(li) {
  const next = li.nextElementSibling ?? li.previousElementSibling;
  next?.querySelector(".item").focus();
  li.remove();
}
```

Finally, we program the click and keyboard controls for the list items. We first add a `click` listener that checks whether the `delete` button was specifically clicked, and if so, runs `remove()` to delete the current `<li>`. If the `item` button was clicked instead, we run `toggle()` to toggle it between "bought" and "not bought" status. We then add a `keydown` handler that runs `remove()` to delete the current `<li>` if Delete/Backspace are pressed.

```js live-sample___shopping-list
list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (e.target.closest(".delete")) remove(li);
  else if (e.target.closest(".item")) toggle(li);
});

list.addEventListener("keydown", (e) => {
  if (!e.target.matches(".item")) return;
  if (e.key === "Delete" || e.key === "Backspace")
    remove(e.target.closest("li"));
});
```

#### Result

{{embedlivesample("shopping-list", "100%", "400")}}

Add a few items to the shopping list and try the items' functionality out. Note how:

- An item can be toggled between bought and not bought by clicking it or focusing it and pressing Enter.
- An item can be deleted by clicking its delete button, focusing it and pressing Delete/Backspace, or focusing it and activating the "Delete item" action.

## Specifications

{{Specifications}}

## See also

- {{domxref("Element.ariaActionsElements")}}
