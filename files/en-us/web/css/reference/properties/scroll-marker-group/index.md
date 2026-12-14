---
title: "`scroll-marker-group` CSS property"
short-title: scroll-marker-group
slug: Web/CSS/Reference/Properties/scroll-marker-group
page-type: css-property
status:
  - experimental
browser-compat: css.properties.scroll-marker-group
sidebar: cssref
---

{{seecompattable}}

The **`scroll-marker-group`** [CSS](/en-US/docs/Web/CSS) property controls whether a {{glossary("scroll container")}} element has a {{cssxref("::scroll-marker-group")}} pseudo-element generated. If present, the property also specifies whether the scroll marker group should be placed `before` _or_ `after` the contents of the scroll group container in the default visual and tab order, and can optionally specify the behavior of the scroll marker group.

> [!NOTE]
> To create a scroll marker group container from an existing element that contains a set of {{htmlelement("a")}} elements, use the {{cssxref("scroll-target-group")}} property. Read about the [differences in behavior](/en-US/docs/Web/CSS/Reference/Properties/scroll-target-group#differences_between_scroll-target-group_and_scroll-marker-group) between the two.

## Syntax

```css
/* One value */
scroll-marker-group: before;
scroll-marker-group: after;
scroll-marker-group: none;

/* Two values */
scroll-marker-group: before links;
scroll-marker-group: after tabs;

/* Global values */
scroll-marker-group: inherit;
scroll-marker-group: initial;
scroll-marker-group: revert;
scroll-marker-group: revert-layer;
scroll-marker-group: unset;
```

### Values

This property is specified as either the keyword `none`, or a position keyword (`before` or `after`) optionally followed by a mode keyword (`links` or `tabs`).

- `after`
  - : A {{cssxref("::scroll-marker-group")}} pseudo-element is generated as a sibling of the scroll container's child DOM elements, immediately preceding them, and any generated {{cssxref("::scroll-button()")}} pseudo-elements. It appears at the end of the container's tab order and layout box order (but not DOM structure).

- `before`
  - : A `::scroll-marker-group` pseudo-element is generated as a sibling of the scroll container's child DOM elements, immediately preceding them, and any generated {{cssxref("::scroll-button()")}} pseudo-elements. The scroll marker group appears at the start of the container's tab order and layout box order.

- `links`
  - : The generated `::scroll-marker-group` behaves like a [navigation](#links_2) component. If only the `before` or `after` keyword is specified, the mode defaults to `links`.

- `none`
  - : No `::scroll-marker-group` pseudo-element will be generated on the element. This is the default value.

- `tabs`
  - : The generated `::scroll-marker-group` behaves like a [tablist](#tabs_2) component.

> [!NOTE]
> As an accessibility best practice, match the visual rendering position of the scroll marker group container with the tab order. When positioning the marker group at the start of the content with styles applied to {{cssxref("::scroll-marker-group")}}, put it at the beginning of the tab order using `before`. When positioning the group at the end of the content, put it at the end of the tab order using `after`.

## Formal definition

{{cssinfo}}

## Formal syntax

{{csssyntax}}

## Description

When [creating CSS carousels](/en-US/docs/Web/CSS/Guides/Overflow/Carousels), the `scroll-marker-group` property is used to specify whether an associated {{glossary("scroll container")}} has a {{cssxref("::scroll-marker-group")}} pseudo-element generated, and if so, where it is generated and how it behaves.

The default value of `scroll-marker-group` is `none`, which means no `::scroll-marker-group` is generated. If you set its value to the `before` or `after` keyword, a `::scroll-marker-group` will be generated and placed `before` _or_ `after` the contents of the scroll group container in the default visual and tab order, respectively.

The `scroll-marker-group` property also accepts a second, optional, mode keyword, which specifies how the `::scroll-marker-group` will behave. This can be one of the following:

- `links`: For page navigation
  - : The generated group behaves like a navigation component. Specifically, it behaves like a {{htmlelement("nav")}} element, with the `::scroll-marker-group` pseudo-element having a role of [`navigation`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/navigation_role), and the contained {{cssxref("::scroll-marker")}} pseudo-elements having a role of [`link`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/link_role). Notable behavior includes:
    - The sequential content items inside the scroll container keep their default roles. They are general content items that are navigated to using the scroll marker group.
    - Each `::scroll-marker` is a separate tab stop — they are tabbed to individually to focus them.
    - To jump to a content item, its corresponding `::scroll-marker` needs to be activated (that is, clicked, or focused followed by pressing the <kbd>Return</kbd> key).
    - When a `::scroll-marker` is activated, the sequential focus starting point is moved to the corresponding content item. This means that the next time you press tab, the focus will move to the first focusable element inside that content item.
- `tabs`: For tabbed content
  - : The generated group and its associated content items behave like a tablist component, following the [WAI-ARIA APG Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/). The `::scroll-marker-group` pseudo-element has a role of [`tablist`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/tablist_role), the contained `::scroll-marker` pseudo-elements have a role of [`tab`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/tab_role), and the associated content items have a role of [`tabpanel`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/tabpanel_role).

    > [!NOTE]
    > If the associated content items are {{cssxref("::column")}} pseudo-elements, the `tabpanel` role is given to the `::column`'s originating element.

    Notable behavior includes:
    - The `::scroll-marker-group` is tabbed to as a single tab stop. Once it is focused, the contained `::scroll-marker` pseudo-elements are moved between using the left and right (or up and down) cursor keys.
    - When you use the cursor keys to move beyond either end of the `::scroll-marker` list, focus will move to the opposite end of the list.
    - When you move to a new `::scroll-marker`, the corresponding content item (`tabpanel`) is automatically moved to in the scroll container — it becomes the **active** `tabpanel`.
    - The non-active `tabpanel`s become inert (see the [`inert`](/en-US/docs/Web/HTML/Reference/Global_attributes/inert) attribute) — they are hidden from the accessibility tree, and their descendants become non-focusable.

If only the `before` or `after` keyword is specified, the mode defaults to `links`.

## Examples

See [Creating CSS carousels](/en-US/docs/Web/CSS/Guides/Overflow/Carousels) for full examples that use the `scroll-marker-group` property.

### Placement of the scroll markers

In this example, we demonstrate the three values of the `scroll-marker-group` property.

#### HTML

We have a basic HTML {{htmlelement("ul")}} list with several {{htmlelement("li")}} list items.

```html hidden live-sample___placement
<fieldset>
  <legend>Select <code>scroll-marker-group</code> value:</legend>
  <label><input type="radio" name="p" value="before" />before</label>
  <label><input type="radio" name="p" value="after" checked />after</label>
  <label><input type="radio" name="p" value="none" />none</label>
</fieldset>
```

```html live-sample___placement
<ul>
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
  <li>Item 4</li>
  <li>Item 5</li>
  <li>Item 6</li>
  <li>Item 7</li>
  <li>Item 8</li>
</ul>
```

#### CSS

We convert our `<ul>` into a carousel by setting the {{cssxref("display")}} to `flex`, creating a single, non-wrapping row of `<li>` elements. The {{cssxref("overflow-x")}} property is set to `auto`, meaning if the items overflow their container on the x-axis, the content will scroll horizontally. We then convert the `<ul>` into a [scroll-snap container](/en-US/docs/Glossary/Scroll_snap#scroll_snap_container), ensuring that items always snap into place when the container is scrolled with a {{cssxref("scroll-snap-type")}} value of `mandatory`.

We create a scroll marker group container with the `scroll-marker-group` property, placing the group after all the content. In the rendered example, we'll provide a set of radio buttons that allow you to change the `scroll-marker-group` value between `after`, `before`, and `none`, so you can see the effect of each.

```css live-sample___placement
ul {
  display: flex;
  gap: 4vw;
  padding-left: 0;
  margin: 32px 0;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;

  scroll-marker-group: after;
}
```

Next, we style the `<li>` elements, using the {{cssxref("flex")}} property to make them `33%` of the width of the container. The {{cssxref("scroll-snap-align")}} value of `start` makes the left-hand side of the left-most visible item snap to the left edge of the container when the content is scrolled.

```css live-sample___placement
li {
  list-style-type: none;
  background-color: #eeeeee;
  flex: 0 0 33%;
  scroll-snap-align: start;
  text-align: center;
  line-height: 5;
}
```

We then use the {{cssxref("::scroll-marker")}} pseudo-element to create a square marker for each list item with a red border, and apply styles to the {{cssxref("::scroll-marker-group")}} pseudo-element to lay out the scroll markers in a row with a `0.2em` gap between each one.

```css live-sample___placement
li::scroll-marker {
  content: " ";
  border: 1px solid red;
  height: 1em;
  width: 1em;
}

::scroll-marker-group {
  display: flex;
  gap: 0.2em;
}
```

Finally, to ensure good user experience, we style the marker of the currently-scrolled element differently from the others, targeting the marker with the {{cssxref(":target-current")}} pseudo-class.

```css live-sample___placement
::scroll-marker:target-current {
  background: red;
}
```

```css hidden live-sample___placement
fieldset {
  width: 20em;
}

label {
  font-family: monospace;
  display: block;
}

:has([value="before"]:checked) ul {
  scroll-marker-group: before;
}
:has([value="after"]:checked) ul {
  scroll-marker-group: after;
}

:has([value="none"]:checked) ul {
  scroll-marker-group: none;
}
```

#### Result

{{EmbedLiveSample("placement", "100%", "300")}}

Change the `scroll-marker-group` value and note the placement of the scroll marker group container with each one. Check out how the keyboard tabbing order is different for `before` versus `after`, and note how the group disappears when the value is set to `none`.

### Comparison of different mode values

In this example, we demonstrate how the `scroll-marker-group` mode keywords `links` and `tabs` affect the behavior of the generated `::scroll-marker-group`.

#### HTML

The HTML has a similar structure to the previous example — a list of links. This time, we've included some more content in the list items, including a couple of interactive elements in each.

```html hidden live-sample___behavior-comparison
<fieldset>
  <legend>Select <code>scroll-marker-group</code> mode value:</legend>
  <label><input type="radio" name="p" value="links" checked />links</label>
  <label><input type="radio" name="p" value="tabs" />tabs</label>
</fieldset>
```

```html live-sample___behavior-comparison
<ul>
  <li>
    <h2>Content 1</h2>
    <p>This is some content, with a <a href="#">link</a>.</p>
    <p>Here is a <button>button</button></p>
  </li>
  <li>
    <h2>Content 2</h2>
    <p>This is some more content, with a <a href="#">link</a>.</p>
    <p>Here is a <button>button</button></p>
  </li>
  <li>
    <h2>Content 3</h2>
    <p>Wow, even more content! And another <a href="#">link</a>!</p>
    <p>Here is a <button>button</button></p>
  </li>
  <li>
    <h2>Content 4</h2>
    <p>Moooar, moooooooooooar. With a <a href="#">link</a>.</p>
    <p>Here is a <button>button</button></p>
  </li>
</ul>
```

#### CSS

We create a carousel using the same technique as in the previous example. This time, we create a scroll marker group container using `scroll-marker-group: before links`, placing the group `before` all the content and setting its `mode` to `links`. In the rendered example, we'll provide a set of radio buttons that allow you to change the `scroll-marker-group` mode between `links` and `tabs`, so you can see the effect of each.

```css live-sample___behavior-comparison
ul {
  display: flex;
  padding-left: 0;
  margin: 32px 32px 0;
  border: 3px solid gray;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;

  scroll-marker-group: before links;
}
```

The `<li>` styling is also similar to the previous example, except that this time we use `flex: 0 0 100%` to make the items span the full width of the container, giving the appearance of a slideshow.

```css live-sample___behavior-comparison
li {
  list-style-type: none;
  background-color: #eeeeee;
  flex: 0 0 100%;
  scroll-snap-align: start;
  text-align: center;
}
```

This time, we use {{cssxref("border-radius")}} to make the `::scroll-marker` pseudo-elements round, give them a gray {{cssxref("border")}}, and center them inside their containing `::scroll-marker-group`. We also give the `:target-current` marker a gray background so you can see which one is currently targeted.

```css live-sample___behavior-comparison
li::scroll-marker {
  content: " ";
  border: 2px solid gray;
  height: 1em;
  width: 1em;
  border-radius: 50%;
}

::scroll-marker-group {
  display: flex;
  justify-content: center;
  gap: 0.4em;
}

::scroll-marker:target-current {
  background: gray;
}
```

```css hidden live-sample___behavior-comparison
fieldset {
  width: 20em;
  margin-bottom: 12px;
}

label {
  font-family: monospace;
  display: block;
}

:has([value="links"]:checked) ul {
  scroll-marker-group: before links;
}
:has([value="tabs"]:checked) ul {
  scroll-marker-group: before tabs;
}
```

#### Result

{{EmbedLiveSample("behavior-comparison", "100%", "300")}}

Interact with the scroll markers with the mode set to the default `links` value and observe the behavior. You should note that each one is tabbed to separately, and you need to activate a scroll marker to actually show the corresponding content page. Note also that, when a scroll marker is activated, the focus position jumps to the start of the shown content item — tabbing again will focus the item's link. At this point, if you tab a few more times, you'll notice that focus jumps between the links and buttons across all the content items.

Now change the mode to `tabs` and try again. This time you'll see that the whole scroll marker group is tabbed to as a single entity, and you can then move between the markers using the cursor keys; the content items are shown automatically as each marker is moved to. Note also that, when you tab away from the scroll marker group to the content items, only the link and button on the shown item can be tabbed to. The hidden interactive elements are inactive, and can't be focused until their content items are shown using the group.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("scroll-target-group")}}
- {{cssxref("::scroll-button()")}}
- {{cssxref("::scroll-marker-group")}}
- {{cssxref("::scroll-marker")}}
- {{cssxref(":target-current")}}
- {{cssxref(":target-before")}}
- {{cssxref(":target-after")}}
- [Creating CSS carousels](/en-US/docs/Web/CSS/Guides/Overflow/Carousels)
- [CSS overflow](/en-US/docs/Web/CSS/Guides/Overflow) module
- [CSS Carousel Gallery](https://chrome.dev/carousel/) via chrome.dev (2025)
