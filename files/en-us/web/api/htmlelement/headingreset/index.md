---
title: "HTMLElement: headingReset property"
short-title: headingReset
slug: Web/API/HTMLElement/headingReset
page-type: web-api-instance-property
browser-compat: api.HTMLElement.headingReset
---

{{APIRef("HTML DOM")}}

The **`headingReset`** property of the {{domxref("HTMLElement")}} interface represents whether the element stops the heading offsets of its ancestor elements from applying to the [heading elements](/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) inside it.

It reflects the value of the [`headingreset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingreset) HTML global attribute.

## Value

A boolean value.

The property is `true` if the element has the `headingreset` attribute, and `false` otherwise.
Setting it to `true` adds the attribute, and setting it to `false` removes it.

## Description

Resetting heading offsets is useful for content that isn't part of the structure of the surrounding document, such as a {{htmlelement("dialog")}}, a popover, or markup inserted from another source.
The headings in that content are then not affected by offsets from the page around it, wherever the content is placed in the page.

Setting the property from script is useful when your code creates or moves that content and can't know where in the page it will end up.
For example, a [custom element](/en-US/docs/Web/API/Web_components/Using_custom_elements) that builds a dialog in its [shadow DOM](/en-US/docs/Web/API/Web_components/Using_shadow_DOM) can set `headingReset` on the dialog.
Without the reset, the dialog's headings would pick up offsets from the page around the custom element.
This is because the browser adds up heading offsets across the boundary between a shadow DOM and the page.

When `headingReset` is `true`, the offsets set on ancestor elements with the [`headingoffset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset) attribute don't apply to the headings inside the element.
An offset set on the element itself still applies.

## Examples

### Resetting heading offsets for a panel

This example uses a checkbox to turn `headingReset` on and off for a panel.

#### HTML

The section has a `headingoffset` of `2`, so the `<h1>` heading inside the panel starts at a [computed heading level](/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset#description) of 3.

```html
<section headingoffset="2">
  <h1>Section title</h1>
  <div id="panel">
    <h1>Panel title</h1>
  </div>
</section>
<label>
  <input type="checkbox" id="reset" />
  Reset heading offsets for the panel
</label>
<pre id="log"></pre>
```

#### JavaScript

When the checkbox changes, the code sets `headingReset` on the panel to match the checkbox, and then logs the property value and whether the panel has the `headingreset` attribute.

```js
const panel = document.getElementById("panel");
const checkbox = document.getElementById("reset");
const log = document.getElementById("log");

function logReset() {
  log.textContent = `headingReset: ${panel.headingReset}\n`;
  log.textContent += `has headingreset attribute: ${panel.hasAttribute("headingreset")}`;
}

if ("headingReset" in panel) {
  checkbox.addEventListener("change", () => {
    panel.headingReset = checkbox.checked;
    logReset();
  });

  logReset();
} else {
  log.textContent = "headingReset is not supported in this browser.";
}
```

#### Result

Select the checkbox to stop the section's offset from applying to the panel.
The panel title's computed heading level then changes from 3 to 1, and you should see it change size.

{{EmbedLiveSample("Resetting heading offsets for a panel", "100%", 250)}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("HTMLElement.headingOffset")}}
- [`headingreset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingreset) HTML global attribute
- [`<h1>`–`<h6>`](/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) elements
