---
title: "`interactivity` CSS property"
short-title: interactivity
slug: Web/CSS/Reference/Properties/interactivity
page-type: css-property
status:
  - experimental
browser-compat: css.properties.interactivity
sidebar: cssref
---

{{seecompattable}}

The **`interactivity`** [CSS](/en-US/docs/Web/CSS) property specifies whether an element and its descendant nodes are set to be **inert**.

## Syntax

```css
/* Keyword values */
interactivity: auto;
interactivity: inert;

/* Global values */
interactivity: inherit;
interactivity: initial;
interactivity: revert;
interactivity: revert-layer;
interactivity: unset;
```

### Values

This property is specified as one of the following keyword values:

- `auto`
  - : Selected elements are in their default state in terms of inertness. This usually means that they are interactive, but this is [not always the case](#default_inertness). This is the default value.

- `inert`
  - : Selected elements and their descendants are inert.

## Description

The `interactivity` property can be used to set whether an element and its descendants are inert, meaning for example that the content isn't interactive or searchable, and is hidden from assistive technologies. See the HTML [`inert`](/en-US/docs/Web/HTML/Reference/Global_attributes/inert) attribute reference page for a detailed description of the inert state.

You should use inertness with great care — making content inert when it is still meant to be discoverable can cause serious accessibility problems. See [accessibility concerns](#accessibility_concerns) for guidance.

A typical valid use case for `interactivity: inert` is in paginated content (like carousels), when you only want the currently-visible page's content and controls to be interacted with. In such cases, unexpectedly focusing on an off-screen link or button could spoil the experience.

### How do HTML and CSS inertness interact?

If an element's inert state is specified both by HTML (the `inert` attribute, or an automatic browser setting) and CSS (the `interactive` property) at the same time, the CSS will have no effect — it cannot override the HTML's inertness.

For example, the following HTML element will always be inert until the `inert` attribute is removed; setting `interactive: auto` on it has no effect:

```html
<button inert>You can't press me</button>
```

```css
button {
  interactive: auto;
}
```

### Default inertness

Most elements are interactive by default, but this is not always the case:

- An element's ancestor may be set to an inert state, via the `interactive` property or the `inert` attribute.
- While a modal {{htmlelement("dialog")}} is displayed, the rest of the page is set to an inert state automatically.

## Formal definition

{{cssinfo}}

## Formal syntax

{{csssyntax}}

## Examples

### Basic `interactivity` usage

This example demonstrates basic usage of `interactivity`.

> [!WARNING]
> This example's purpose is merely to demonstrate the effect of `interactivity: inert`, and isn't actually a good use case for this feature. If you want to make a button or input field inoperable, use a feature such as the [`disabled`](/en-US/docs/Web/HTML/Reference/Attributes/disabled) attribute instead. The inert state completely hides content from the accessibility tree, potentially making assistive technology users completely unaware of it. Content marked as disabled on the other hand won't currently be functional, but it can still be discovered by users of assistive technology.

#### HTML

We include two {{htmlelement("input")}} elements:

```html live-sample___basic-interactivity
<p>
  <label>
    This input is interactive:
    <input type="text" name="one" value="editable" />
  </label>
</p>
<p>
  <label>
    This input is not interactive:
    <input
      type="text"
      name="two"
      value="Not editable or discoverable"
      class="inert" />
  </label>
</p>
```

#### CSS

We set the second `<input>` to be inert using `interactivity: inert`, meaning that it is not interactive (for example, focusable or editable) in supporting browsers:

```css live-sample___basic-interactivity
.inert {
  interactivity: inert;
  background-color: lightpink;
}
```

```css hidden live-sample___basic-interactivity
html {
  font-family: sans-serif;
}

input {
  width: 200px;
}

@supports not (interactivity: inert) {
  body::before {
    content: "Your browser does not support the interactivity property.";
    background-color: wheat;
    text-align: center;
    padding: 1rem 0;

    z-index: 1;
    position: fixed;
    inset: 25% 0 auto;
  }
}
```

#### Result

The output looks like this:

{{ EmbedLiveSample("basic-interactivity", "100%", "100") }}

### Exploring the effects of inertness

In this example we explore the effects of the `interactivity` property.

> [!WARNING]
> This example's purpose is merely to demonstrate the effect of `interactivity: inert`, and isn't actually a good use case for this feature. If you want to make a button or input field inoperable, use a feature such as the [`disabled`](/en-US/docs/Web/HTML/Reference/Attributes/disabled) attribute instead. The inert state completely hides content from the accessibility tree, potentially making assistive technology users completely unaware of it. Content marked as disabled on the other hand won't currently be functional, but it can still be discovered by users of assistive technology.

#### HTML

The markup features two {{htmlelement("p")}} elements, each of which contain a link. The second paragraph also has a class of `inert` set on it, and a child {{htmlelement("span")}} element with [`contenteditable`](/en-US/docs/Web/HTML/Reference/Global_attributes/contenteditable) set on it to make it editable:

```html-nolint live-sample___inertness-effects
<p>
  This paragraph is not
  <a
    href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert"
    >inert</a
  >. You should be able to select the text content, search for it using
  in-browser search features, and focus and click the link. There is a
  <code>click</code> event handler set on the paragraph that changes the border
  color for a second when it is clicked anywhere.
  <span contenteditable>This sentence has <code>contenteditable</code> set on
  it, so it is editable</span>.
</p>

<p class="inert">
  This paragraph is
  <a
    href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert"
    >inert</a
  >. You won't be able to select the text content, search for it using
  in-browser search features, focus and click the link, or issue
  <code>click</code> events on it (the border color won't change when it is
  clicked).
  <span contenteditable
    >This sentence has <code>contenteditable</code> set on it, but it is not
    editable because it is inert</span
  >.
</p>
```

#### CSS

We set the `interactivity` property on the second paragraph to a value of `inert`, making it inert:

```css live-sample___inertness-effects
.inert {
  interactivity: inert;
}

[contenteditable] {
  outline: 1px dashed lightblue;
}

.borderChanged {
  border-color: orange;
}
```

```css hidden live-sample___inertness-effects
body {
  font: 1.2em / 1.5 sans-serif;
}

p {
  border: 5px solid black;
  padding: 10px;
  width: 90%;
  margin: 20px auto;
}

@supports not (interactivity: inert) {
  body::before {
    content: "Your browser does not support the interactivity property.";
    background-color: wheat;
    text-align: center;
    padding: 1rem 0;

    z-index: 1;
    position: fixed;
    inset: 40% 0 auto;
  }
}
```

#### JavaScript

We set an event handler on each paragraph that toggles a class name when clicked, adding the classname then removing the class after two seconds:

```js live-sample___inertness-effects
const paras = document.querySelectorAll("p");

function tempBorderChange(e) {
  const targetPara = e.currentTarget;
  targetPara.classList.add("borderChanged");
  setTimeout(() => {
    targetPara.classList.remove("borderChanged");
  }, 2000);
}

for (para of paras) {
  para.addEventListener("click", tempBorderChange);
}
```

#### Result

{{ EmbedLiveSample("inertness-effects", "100%", "420") }}

Note how the second paragraph is inert; it therefore does not behave like the first paragraph. For example, the link cannot be clicked or focused, the text cannot be selected or searched, the `contenteditable` `<span>` is not editable, and `click` events do not register on it. It is also not discoverable via assistive technologies like screen readers.

### Setting off-screen elements to inert using a view timeline

This example shows horizontally-scrolling paginated content, with each page snapped to using [CSS Scroll Snap](/en-US/docs/Web/CSS/Guides/Scroll_snap), and the inertness controlled via a [scroll-driven animation](/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) that uses a [view progress timeline](/en-US/docs/Web/CSS/Reference/Properties/view-timeline-name). Content displayed in the {{glossary("scroll container")}} is interactive; it becomes inert when it moves out into the overflowing content.

#### HTML

The HTML consists of a top-level [heading](/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) and an [unordered list](/en-US/docs/Web/HTML/Reference/Elements/ul) with four [list items](/en-US/docs/Web/HTML/Reference/Elements/li), each containing the content for a separate page.

```html live-sample___offscreen-inert
<h1>Pagination interactivity demo</h1>
<ul>
  <li>
    <h2>Page 1</h2>
    <p>This is the first page of content.</p>
    <p><a href="#">A demo link</a>.</p>
    <p><button>Press me</button></p>
  </li>
  <li>
    <h2>Page 2</h2>
    <p>This is the second page of content.</p>
    <p><a href="#">A demo link</a>.</p>
    <p><button>Press me</button></p>
  </li>
  <li>
    <h2>Page 3</h2>
    <p>This is the third page of content.</p>
    <p><a href="#">A demo link</a>.</p>
    <p><button>Press me</button></p>
  </li>
  <li>
    <h2>Page 4</h2>
    <p>This is the fourth page of content.</p>
    <p><a href="#">A demo link</a>.</p>
    <p><button>Press me</button></p>
  </li>
</ul>
```

#### CSS

A {{cssxref("width")}} of `100vw` is set on the unordered list to make it as wide as the viewport. We add a fixed {{cssxref("height")}}, some {{cssxref("padding")}}, and an {{cssxref("overflow-x")}} value of `scroll` so overflowing content will scroll. Its child list items are laid out horizontally with {{cssxref("display", "display: flex")}}. This flex container is given a {{cssxref("scroll-snap-type")}} value of `x mandatory` to make it into a [scroll snap container](/en-US/docs/Glossary/Scroll_snap#scroll_snap_container). The `x` keyword causes the container's [snap targets](/en-US/docs/Glossary/Scroll_snap#snap_target) to be snapped horizontally. The `mandatory` keyword means that the container will always snap to a snap target at the end of a scrolling action.

```css live-sample___offscreen-inert
ul {
  width: 100vw;
  height: 250px;
  padding: 1vw;
  overflow-x: scroll;
  display: flex;
  gap: 1vw;
  scroll-snap-type: x mandatory;
}
```

Each list item has the following styles applied:

- A {{cssxref("flex")}} value of `0 0 98vw`, forcing each item to be as big as the scroll container minus the {{cssxref("gap")}} set on the list (see the `gap` declaration in the `ul` rule shown earlier). This also has the effect of centering each page inside the scroll container.
- A {{cssxref("scroll-snap-align")}} value of `center`, to cause the scroll container to snap to the center of each snap target.
- A {{cssxref("view-timeline")}} value of `--inner-change inline`, to declare the element as the subject of the `--inner-change` view progress timeline, and set that timeline to progress in the inline direction as it moves through its ancestor scroll container.
- An {{cssxref("animation-timeline")}} value with the same name as the {{cssxref("view-timeline-name")}}, as defined in the `view-timeline` shorthand, which means that the named view progress timeline will be used to control the progress of animations applied to the element.
- An {{cssxref("animation-name")}} and {{cssxref("animation-fill-mode")}} defining the animation applied to this element and its fill mode. The `both` value is required because you want the starting animation state to apply to the element before the animation starts, and the end animation state to apply to the element after the animation finishes. If the animation isn't persisted, the `interactivity: inert` declaration applied via the animation won't apply to list items when they are outside the scroll container.

```css live-sample___offscreen-inert
li {
  list-style-type: none;
  background-color: #eeeeee;
  border: 1px solid #dddddd;
  padding: 20px;

  flex: 0 0 98vw;

  scroll-snap-align: center;

  view-timeline: --inner-change inline;
  animation-timeline: --inner-change;
  animation-name: inert-change;
  animation-fill-mode: both;
}
```

Finally, the animation {{cssxref("@keyframes")}} are defined. `interactivity: inert` is set at positions `entry 0%` and `exit 100%` of the view timeline. Combined with the `animation-fill-mode: both` value, this means that the list items will be inert before the start and after the end of the view timeline, that is, when they are outside the scroll container. Between positions `entry 1%` and `exit 99%`, `interactivity: auto` is set on the list items, meaning they can be interacted with normally when they are inside the scroll container.

```css live-sample___offscreen-inert
@keyframes inert-change {
  entry 0%,
  exit 100% {
    interactivity: inert;
  }

  entry 1%,
  exit 99% {
    interactivity: auto;
  }
}
```

```css hidden live-sample___offscreen-inert
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: "Helvetica", "Arial", sans-serif;
}

h1 {
  text-align: center;
  margin: 0;
}

button {
  background-color: white;
}

@supports not (interactivity: inert) {
  body::before {
    content: "Your browser does not support the interactivity property.";
    background-color: wheat;
    text-align: center;
    padding: 2rem 0;

    z-index: 1;
    position: fixed;
    inset: 40% 0 auto;
  }
}
```

See the {{cssxref("animation-range")}} reference page for an explanation of the position values.

#### Result

Scroll the unordered list horizontally to see the pagination effect — each page snaps into view. Try tabbing between the links and the buttons; you'll find that only the ones on-screen are interactive and can be tabbed to.

{{ EmbedLiveSample("offscreen-inert", "100%", "320") }}

## Accessibility concerns

Consider accessibility carefully when making content inert. Inert content is removed from the accessibility tree and can't be focused, so it is unavailable to people using assistive technologies such as screen readers, and can't be operated by keyboard users. Sighted users may still be able to see it, but can't interact with it, select its text, or find it using the browser's find-in-page feature.

When using inertness:

- Only make content inert if it is also visually hidden or obscured, for example, content behind an overlay or off-screen carousel pages. Don't make content inert if users need it to understand or operate the active parts of the page.
- Don't use inertness to make individual form controls inoperable. Use the [`disabled`](/en-US/docs/Web/HTML/Reference/Attributes/disabled) attribute instead; disabled controls can't be operated, but can still be discovered by assistive technology users. If a control also needs to remain focusable, use [`aria-disabled="true"`](/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled) and prevent its activation using JavaScript.
- Manage focus. If an element that has focus is about to become inert, first move focus to a logical place in the active content.
- If users can make the inert content active again, provide an accessible control for doing so outside the inert content.

By default, there is no visual indication that content is inert. If any inert content remains visible, clearly indicate which parts of the page are active and which are inert. Don't rely on visual styling alone: users may be zoomed in on a small part of the page, or unable to see it at all. Put any non-visual cues in the active content, because assistive technologies can't access cues inside inert content.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- HTML [`inert`](/en-US/docs/Web/HTML/Reference/Global_attributes/inert) attribute
- {{domxref("HTMLElement.inert")}}
