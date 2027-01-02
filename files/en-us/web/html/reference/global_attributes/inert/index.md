---
title: "`inert` HTML global attribute"
short-title: inert
slug: Web/HTML/Reference/Global_attributes/inert
page-type: html-attribute
browser-compat: html.global_attributes.inert
sidebar: htmlsidebar
---

The **`inert`** [global attribute](/en-US/docs/Web/HTML/Reference/Global_attributes) is a boolean attribute indicating that the element and all of its flat tree descendants become _inert_.

## Description

The `inert` attribute can be added to sections of content that should not be interactive — typical valid use cases are content behind an overlay or off-screen carousel pages.

You should use inertness with great care — making content inert when it is still meant to be discoverable can cause serious accessibility problems. When an element is inert, it along with all of the element's descendants, including normally interactive elements such as links, buttons, and form controls are disabled because they cannot receive focus or be clicked. Inert elements and their descendants also get removed from the tab order and accessibility tree.

> [!NOTE]
> Modal {{htmlelement("dialog")}}s generated with [`showModal()`](/en-US/docs/Web/API/HTMLDialogElement/showModal) escape inertness, meaning that they don't inherit inertness from their ancestors, but can be made inert by having the `inert` attribute explicitly set on themselves. No other element can escape inertness.

The following other features can be used to set an element and its descendants to an inert state:

- The CSS {{cssxref("interactivity")}} property.
- The {{domxref("HTMLElement.inert")}} DOM property.

### Inertness behavior list

Inert HTML elements and their flat tree descendants:

- Do not have {{domxref("Element/click_event", "click")}} events fired when clicked on.
- Cannot be focused and {{domxref("Element/focus_event", "focus")}} events cannot be fired on them.
- Are not searchable via browser find-in-page features (none of their content is found/matched).
- Disallow users from selecting text contained within their content — akin to using the CSS property {{cssxref("user-select")}} to disable text selection.
- Cannot have otherwise-editable content edited. This includes, for example, the contents of textual {{htmlelement("input")}} fields, and text elements with [`contenteditable`](/en-US/docs/Web/HTML/Reference/Global_attributes/contenteditable) set on them.
- Are hidden from assistive technologies as they are excluded from the accessibility tree.

## Accessibility concerns

Consider accessibility carefully when making content inert. Inert content is removed from the accessibility tree and can't be focused, so it is unavailable to people using assistive technologies such as screen readers, and can't be operated by keyboard users. Sighted users may still be able to see it, but can't interact with it, select its text, or find it using the browser's find-in-page feature.

When using inertness:

- Only make content inert if it is also visually hidden or obscured, for example, content behind an overlay or off-screen carousel pages. Don't make content inert if users need it to understand or operate the active parts of the page.
- Don't use inertness to make individual form controls inoperable. Use the [`disabled`](/en-US/docs/Web/HTML/Reference/Attributes/disabled) attribute instead; disabled controls can't be operated, but can still be discovered by assistive technology users. If a control also needs to remain focusable, use [`aria-disabled="true"`](/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled) and prevent its activation using JavaScript.
- Manage focus. If an element that has focus is about to become inert, first move focus to a logical place in the active content.
- If users can make the inert content active again, provide an accessible control for doing so outside the inert content.

By default, there is no visual indication that content is inert. If any inert content remains visible, clearly indicate which parts of the page are active and which are inert. Don't rely on visual styling alone: users may be zoomed in on a small part of the page, or unable to see it at all. Put any non-visual cues in the active content, because assistive technologies can't access cues inside inert content.

## Examples

### Basic `inert` usage

> [!WARNING]
> This example's purpose is merely to demonstrate the effect of `inert`, and isn't actually a good use case for this feature. If you want to make a button or input field inoperable, use a feature such as the [`disabled`](/en-US/docs/Web/HTML/Reference/Attributes/disabled) attribute instead. The inert state completely hides content from the accessibility tree, potentially making assistive technology users completely unaware of it. Content marked as disabled on the other hand won't currently be functional, but it can still be discovered by users of assistive technology.

In this example, the second {{htmlelement("div")}} and all of its descendants are made inert via the `inert` attribute:

```html
<div>
  <label for="button1">Button 1</label>
  <button id="button1">I am not inert</button>
</div>
<div inert>
  <label for="button2">Button 2</label>
  <button id="button2">I am inert</button>
</div>
```

{{ EmbedLiveSample('Examples', 560, 200) }}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- HTML {{HTMLElement("dialog")}} element
- {{domxref("HTMLElement.inert")}} DOM property
- CSS {{cssxref("interactivity")}} property
