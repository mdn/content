---
title: "`view-transition-group` CSS property"
short-title: view-transition-group
slug: Web/CSS/Reference/Properties/view-transition-group
page-type: css-property
status:
  - experimental
browser-compat: css.properties.view-transition-group
sidebar: cssref
---

{{SeeCompatTable}}

The **`view-transition-group`** [CSS](/en-US/docs/Web/CSS) property specifies the parent group of an element's view transition snapshot group, which allows {{cssxref("::view-transition-group()")}} pseudo-elements to be nested inside one another during a [view transition](/en-US/docs/Web/API/View_Transition_API), creating [nested view transition groups](/en-US/docs/Web/API/View_Transition_API/Using#nested_view_transition_groups), instead of all being direct children of {{cssxref("::view-transition")}}.

## Syntax

```css
/* Keyword values */
view-transition-group: contain;
view-transition-group: nearest;
view-transition-group: normal;

/* <custom-ident> values */
view-transition-group: my-custom-ident;
view-transition-group: another-value;

/* Global values */
view-transition-group: inherit;
view-transition-group: initial;
view-transition-group: revert;
view-transition-group: revert-layer;
view-transition-group: unset;
```

### Values

This property is specified as one of the following keyword values, or a `<custom-ident>`:

## Values

- `normal`
  - : The element's group is nested inside the group of its nearest ancestor that is a parent group, meaning one whose `view-transition-group` value is something other than `normal`. Ancestors whose value is `normal` are skipped. If there is no such ancestor, the group is a direct child of {{cssxref("::view-transition")}}. This is the default.
- `contain`
  - : The element's snapshot group becomes a parent group. The groups of its descendants that have a {{cssxref("view-transition-name")}} (and a `view-transition-group` value of `normal`) are nested inside it. The position of the element's own group in the pseudo-element tree isn't affected.
- `nearest`
  - : The element's snapshot group is nested inside the group of its nearest ancestor that has a `view-transition-name`, even if that ancestor's `view-transition-group` value is `normal`. The element's own group also becomes a parent group, as with `contain`.
- {{cssxref("custom-ident")}}
  - : The element's snapshot group is nested inside the group whose `view-transition-name` matches the `<custom-ident>`. The element's own group also becomes a parent group, as with `contain`.

## Description

By default, when a view transition runs, the user agent generates a {{cssxref("::view-transition-group()")}} pseudo-element for every visible element with a non-`none` {{cssxref("view-transition-name")}}, and all of these groups are direct children of {{cssxref("::view-transition")}}. This is a "flat" pseudo-element tree, which has the same structure whatever the nesting of the original elements in the DOM.

A flat tree means effects that rely on an element's descendants being children of it don't carry over into the transition. For example, say a `<section>` element has a `view-transition-name` and {{cssxref("overflow", "overflow: clip")}} set and contains descendants with their own `view-transition-name`s. The generated view transition tree would look something like this:

```plain
::view-transition
├─ ::view-transition-group(root)
│  ...
├─ ::view-transition-group(section-group)
│  └─ ::view-transition-image-pair(section-group)
│     ├─ ::view-transition-old(section-group)
│     └─ ::view-transition-new(section-group)
├─ ::view-transition-group(descendant-group-1)
│  └─ ::view-transition-image-pair(descendant-group-1)
│     ├─ ::view-transition-old(descendant-group-1)
│     └─ ::view-transition-new(descendant-group-1)
├─ ::view-transition-group(descendant-group-2)
   ...
```

The section will clip its descendants in the live page. During view transitions however, the descendant's groups are siblings of the section's group. The section group therefore can't clip the descendant groups, so they all animate separately, which is probably not what you want.

The same problem applies to other effects that operate on a tree of content, such as other clipping effects like {{cssxref("clip-path")}}, {{cssxref("opacity")}}, {{cssxref("mask-image")}}, {{cssxref("filter")}}, and 3D [transforms](/en-US/docs/Web/CSS/Guides/Transforms).

The `view-transition-group` property solves this problem by letting you nest view transition groups. Setting `view-transition-group: contain` on an element makes its group a parent group, and the groups of its descendants that have a `view-transition-name` are nested inside it instead of being direct children of `::view-transition`. The nested groups are placed inside a {{cssxref("::view-transition-group-children()")}} pseudo-element that is a sibling of the parent group's `:view-transition-image-pair()`.

For example, applying `view-transition-group: contain` to the `<section>` element would cause the generated view transition tree to update to this:

```plain
::view-transition
├─ ::view-transition-group(root)
│  ...
└─ ::view-transition-group(section-group)
   ├─ ::view-transition-group-children(section-group)
   │  ├─ ::view-transition-group(descendant-group-1)
   │  │  └─ ::view-transition-image-pair(descendant-group-1)
   │  │     ├─ ::view-transition-old(descendant-group-1)
   │  │     └─ ::view-transition-new(descendant-group-1)
   │  └─ ::view-transition-group(descendant-group-2)
   │     ...
   │
   └─ ::view-transition-image-pair(section-group)
      ├─ ::view-transition-old(section-group)
      └─ ::view-transition-new(section-group)
```

You can then style `::view-transition-group-children()` to apply effects to all of the nested groups at once, for example, applying `overflow: clip` to it clips the nested groups to the parent group.

> [!NOTE]
> When using view transition groups, if the parent group element has an `overflow` value other than `none` set on it, you must also set the `overflow` value explicitly on the corresponding `::view-transition-group-children()` pseudo-element for it to take effect during view transitions. This happens automatically when using [element-scoped view transitions](/en-US/docs/Web/API/View_Transition_API/Using_element-scoped), but not plain view transition groups.

You can also control nesting from the descendants:

- Setting `nearest` nests an element's group inside the group of its nearest ancestor with a `view-transition-name`, even if that ancestor's `view-transition-group` value is `normal`.
- Setting a `<custom-ident>` nests it inside the group with that name, which allows an element to nest inside a group other than its nearest ancestor's.
- The default `normal` value causes the group to be nested inside the group of its nearest ancestor that is a parent group, meaning one whose `view-transition-group` value is something other than `normal`. Ancestors whose value is `normal` are skipped. If there is no such ancestor, the group is a direct child of {{cssxref("::view-transition")}}. A group with this value doesn't nest its `normal` descendants, but it can still contain groups that target it with `nearest` or a `<custom-ident>`.

## Formal definition

{{cssinfo}}

## Formal syntax

{{csssyntax}}

## Examples

### Comparison of `view-transition-group` values

Our [view-transition-group value comparison example](https://mdn.github.io/dom-examples/view-transitions/view-transition-groups-value-comparison/) ([source code](https://github.com/mdn/dom-examples/tree/main/view-transitions/view-transition-groups-value-comparison)) demonstrates the effect of different `view-transition-group` values on nested view transition groups.

#### HTML

We have three nested levels of container {{htmlelement("div")}} elements, which we've given `class` values of `outer`, `middle`, and `inner`. Inside the `inner` container we have three more `<div>` elements, each with a `class` of `chip` plus a `class` that describes what `view-transition-group` will be set on it: `normal`, `nearest`, or a `<custom-ident>` of `outer` to match the outer container's `view-transition-name`.

```html
<div class="outer">
  <p>view-transition-name: outer<br />view-transition-group: contain</p>
  <div class="middle">
    <p>view-transition-name: middle<br />view-transition-group: contain</p>
    <div class="inner">
      <p>
        view-transition-name: inner<br />view-transition-group: normal (default)
      </p>
      <div class="chip normal">
        view-transition-group: normal<br />Nested in the nearest ancestor group
        that contains: "middle"
      </div>
      <div class="chip nearest">
        view-transition-group: nearest<br />Nested in the nearest ancestor
        group: "inner"
      </div>
      <div class="chip custom-ident">
        view-transition-group: outer (a custom ident)<br />Nested in the "outer"
        ancestor group
      </div>
    </div>
  </div>
</div>
```

#### CSS

The container `<div>`s are styled as follows. Each one has a `view-transition-name` that matches its `class` name. The outer and middle `<div>`s have a `view-transition-group` value of `contain` set, meaning that they are parent groups, and the default place for groups with a `view-transition-group` value of `normal` to nest. The inner `<div>` has no explicit `view-transition-group` set, meaning that it will not be a parent for `view-transition-group: normal` groups, but it can still be targeted for example with `nearest`.

```css
.outer {
  width: 28rem;
  font-size: 0.7rem;
  background: #ddf;
  view-transition-name: outer;
  view-transition-group: contain;
}

.middle {
  background: #bbf;
  view-transition-name: middle;
  view-transition-group: contain;
}

.inner {
  background: #99f;
  view-transition-name: inner;
}
```

The three `chip` `<div>`s are given `view-transition-name` values, and `view-transition-group` values that specify where their groups will be nested:

- The `.normal` chip has `normal` set, so will be nested in the nearest ancestor group with `view-transition-group: contain`, which is created on the `.middle` `<div>`.
- The `.nearest` chip has `nearest` set, so will be nested in the nearest ancestor group, which is created on the `.inner` `<div>`.
- The `.custom-ident` chip has a `<custom-ident>` of `outer` set, so will be nested in the ancestor group with `view-transition-name: outer`, which is created on the `.outer` `<div>`.

```css
.normal {
  view-transition-name: chip-normal;
  view-transition-group: normal;
}

.nearest {
  view-transition-name: chip-nearest;
  view-transition-group: nearest;
}

.custom-ident {
  view-transition-name: chip-custom-ident;
  view-transition-group: outer;
}
```

The {{cssxref("::view-transition-group-children()")}} pseudo-element of each parent group has {{cssxref("overflow", "overflow: clip")}} set, which clips the nested groups inside it:

```css
::view-transition-group-children(*) {
  overflow: clip;
}
```

Each of the `chip` `<div>` elements is animated to slide to the right and back. Each one is clipped at the edge of the box it is nested in, as defined by its `view-transition-group` value. Note that the animation is applied to `::view-transition-image-pair()`, not the groups — each `chip` slides while its group stays in place, and the parent's clipping cuts it off.

```css
::view-transition-image-pair(chip-normal),
::view-transition-image-pair(chip-nearest),
::view-transition-image-pair(chip-custom-ident) {
  animation: slide 6s ease-in-out;
}

@keyframes slide {
  35%,
  65% {
    transform: translateX(9rem);
  }
}
```

#### Result

Run our [view-transition-group value comparison](https://mdn.github.io/dom-examples/view-transitions/view-transition-groups-value-comparison/) example in a supporting browser.

- The first `chip` is clipped by the `middle` container: It has `view-transition-group: normal` set, and so will be nested in the nearest ancestor group that has `view-transition-group: contain` set.
- The second `chip` is clipped by the `inner` container: It has `view-transition-group: nearest` set, and so will be nested in the nearest ancestor group, even though that group's `view-transition-group` value is `normal`.
- The third `chip` is clipped by the `outer` container: It has `view-transition-group: outer` set (a `<custom-ident>`), and so will be nested in the group with the `view-transition-name` value matching that `<custom-ident>`.

### A `view-transition-group` example

Our [view-transition-group example](https://mdn.github.io/dom-examples/view-transitions/view-transition-groups-example/) ([source code](https://github.com/mdn/dom-examples/tree/main/view-transitions/view-transition-groups-example)) demonstrates more of a real-world use of `view-transition-group`. It features a staggered view transition — an outer container grows, an inner text box then slides into view, and the `overflow: clip` applied to the outer group's nested groups container clips the inner content.

#### HTML

Our example includes a {{htmlelement("section")}} with class `panel`, which contains a {{htmlelement("p")}} with class `details`: when opened, the `panel` grows and the `details` slide into view. We also include a {{htmlelement("button")}} element to toggle the panel open and closed, and a checkbox to turn transition group nesting on and off so you can compare and contrast, but we've hidden those for brevity.

```html
<section class="panel">
  <h2>Panel</h2>
  <p class="details">
    This paragraph slides in from below. With nesting on, it is clipped by the
    panel. With nesting off, it is drawn over the page outside the panel.
  </p>
</section>
```

#### CSS

We give the `panel`, `details`, and the `<h2>` inside the `panel` their own `view-transition-name` values. We give the `panel` a set {{cssxref("height")}} of `4rem` when collapsed and `9rem` when expanded (we'll add the `expanded` class using JavaScript later on) and set its {{cssxref("overflow")}} to `hidden`. Also of note here is that we set {{cssxref("display", "display: none")}} on the `details` when the `panel` doesn't also have a class of `expanded` — this is to make sure you can't see any of the `details` box when the panel is collapsed.

```css
.panel {
  view-transition-name: panel;
  height: 4rem;
  border-radius: 1rem;
  overflow: hidden;
  background: #dde;
}

.panel.expanded {
  height: 9rem;
}

.panel h2 {
  view-transition-name: heading;
  margin: 0;
  padding: 1rem;
}

.details {
  view-transition-name: details;
  margin: 0;
  padding: 1rem;
  background: #aac;
}

.panel:not(.expanded) .details {
  display: none;
}
```

Next, we deal with the group nesting. We set `view-transition-group: contain` on the `panel` to turn it into a parent group. The other groups (`heading` and `details`) will be nested inside it when the view transition is happening. Next, we set `view-transition-group` back to `normal` when a class of `flat` is set on an ancestor of `panel` — this will be done using JavaScript when the checkbox is unchecked, so you can compare nested transition group behavior to flat transition group behavior. Finally, we set {{cssxref("overflow", "overflow: clip")}} and {{cssxref("border-radius", "border-radius: 1rem")}} on the `::view-transition-group-children(panel)` pseudo-element to contain the `details` animation inside it.

```css
.panel {
  view-transition-group: contain;
}

.flat .panel {
  view-transition-group: normal;
}

::view-transition-group-children(panel) {
  overflow: clip;
  border-radius: 1rem;
}
```

Next, we animate the `panel`, growing it when the `growing` class is set on the `<html>` element, and shrinking it when the `shrinking` class is set. The `::view-transition-group(panel)` pseudo-element itself has the panel background and animation details set on it, so we don't need the `::view-transition-image-pair(panel)` pseudo-element; we therefore set it to `display: none`.

```css
::view-transition-group(panel) {
  background: #dde;
  border-radius: 1rem;
  animation-duration: 0.6s;
  animation-timing-function: ease-in-out;
}

::view-transition-image-pair(panel) {
  display: none;
}

@keyframes grow {
  from {
    height: 4rem;
  }
  to {
    height: 9rem;
  }
}

@keyframes shrink {
  from {
    height: 9rem;
  }
  to {
    height: 4rem;
  }
}

.growing::view-transition-group(panel) {
  animation-name: grow;
}

.shrinking::view-transition-group(panel) {
  animation-name: shrink;
}
```

Finally, we animate the `details` element, sliding out the `::view-transition-old(details)` pseudo-element and sliding in the `::view-transition-new(details)` pseudo-element:

```css
::view-transition-new(details) {
  animation: slide-in 0.6s ease 0.3s both;
}

::view-transition-old(details) {
  animation: slide-out 0.6s ease both;
}

@keyframes slide-in {
  from {
    transform: translateY(200px);
  }
}

@keyframes slide-out {
  to {
    transform: translateY(200px);
  }
}
```

#### JavaScript

We start by getting references to the `:root` (`<html>`) element, the `nest` checkbox that turns the group nesting on and off, the `toggle` button that opens and closes the panel, and the `panel` element itself. We then use feature detection code to display an "unsupported" banner in browsers that don't support `view-transition-group`:

```js
const root = document.documentElement;
const nest = document.getElementById("nest");
const toggle = document.getElementById("toggle");
const panel = document.querySelector(".panel");

if (!CSS.supports("view-transition-group", "contain")) {
  document.getElementById("unsupported").style.display = "block";
}
```

Next, we set a `change` event handler on the checkbox so that when it is checked or unchecked, it removes or adds the `flat` class from the `<html>` element to control whether the view transition groups are nested or flat.

```js
nest.addEventListener("change", () => {
  root.classList.toggle("flat", !nest.checked);
});
```

Finally, we add a `click` event handler to the button. When pressed, it checks whether the `expanded` class is set on the panel. If it isn't, the panel is about to open, so it sets a class of `growing` on the `<html>` element. If it is, it sets `shrinking` instead. It then defines a function called `update()` that toggles the `expanded` class on the `panel`, and passes it as a callback to {{domxref("Document.startViewTransition()")}} to start off the transition process.

```js
toggle.addEventListener("click", () => {
  const growing = !panel.classList.contains("expanded");

  // Tell the CSS which direction we're going in
  root.classList.toggle("growing", growing);
  root.classList.toggle("shrinking", !growing);

  const update = () => {
    panel.classList.toggle("expanded");
  };

  if (!document.startViewTransition) {
    update();
    return;
  }
  document.startViewTransition(update);
});
```

#### Result

Run our [view-transition-group example](https://mdn.github.io/dom-examples/view-transitions/view-transition-groups-example/) in a supporting browser.

- With the checkbox checked, press the button a few times and note how the inner animation is clipped inside the outer box, due to the nested view transition groups.
- Uncheck the checkbox, and press the button again. Because the view transition groups are now flat, the inner animation is no longer clipped by the outer container, which makes the content appear outside the panel.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("view-transition-name")}}
- {{cssxref("::view-transition-group()")}}
- {{cssxref("::view-transition-group-children()")}}
- [View Transition API](/en-US/docs/Web/API/View_Transition_API)
- [Using the View Transition API](/en-US/docs/Web/API/View_Transition_API/Using) guide
- [Prevent clipping issues (and more) in view transitions by using nested view transition groups](https://developer.chrome.com/docs/css-ui/view-transitions/nested-view-transition-groups) on developer.chrome.com (2025)
