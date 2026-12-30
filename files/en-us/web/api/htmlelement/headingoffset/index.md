---
title: "HTMLElement: headingOffset property"
short-title: headingOffset
slug: Web/API/HTMLElement/headingOffset
page-type: web-api-instance-property
browser-compat: api.HTMLElement.headingOffset
---

{{APIRef("HTML DOM")}}

The **`headingOffset`** property of the {{domxref("HTMLElement")}} interface represents the number of levels by which the element increases the [computed heading level](/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset#description) of the [heading elements](/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) inside it.

It reflects the value of the [`headingoffset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset) HTML global attribute.

## Value

A number between `0` and `8`, inclusive.

The property returns `0` if the attribute is missing or its value can't be parsed as a non-negative integer.
If the attribute value is a number greater than `8`, the property returns `8`.

When you set the property, the attribute is set to the given number, even if that number is greater than `8`.
If the number is negative, the attribute is set to `0` instead.
Reading the property afterwards still returns at most `8`.

## Description

Heading offsets let you write reusable content, such as a card or an article, with an `<h1>` for its main heading.
An offset on an element around the content then lets you use it at any depth in a page, effectively renumbering its headings.
Each heading's renumbered level is its computed heading level.
This computed heading level sets the default styles for the headings, and is used for matching headings with the {{cssxref(":heading_function", ":heading()")}} pseudo-class and for the heading level that {{Glossary("screen reader", "screen readers")}} report.

Setting the property from script is useful when your code inserts that content into the page.
For example, a script that adds an article after an `<h2>` heading can set `headingOffset` to `2` on the article's container, so that the article's `<h1>` becomes a level 3 heading.

The `headingOffset` value is the offset set on this element (it is not the computed heading level).

For a description of how the browser adds up offsets to get the computed heading level of each heading, see the [`headingoffset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset) attribute.

## Examples

### Changing the heading offset of a section

In this example, two buttons increase and reset the heading offset of a {{htmlelement("section")}} element.
Each time the offset changes, the example logs both the property value and the attribute value.

#### HTML

The section contains an `<h1>` heading, which starts at a computed heading level of 1.

```html
<section id="section">
  <h1>Section title</h1>
</section>
<button id="increase">Increase offset</button>
<button id="reset">Reset offset</button>
<pre id="log"></pre>
```

#### JavaScript

The `logOffset()` function writes the current `headingOffset` value and the value of the `headingoffset` attribute to the log.
The "Increase offset" button adds `1` to `headingOffset`, and the "Reset offset" button sets it to `0`.

```js
const section = document.getElementById("section");
const log = document.getElementById("log");

function logOffset() {
  log.textContent = `headingOffset: ${section.headingOffset}\n`;
  log.textContent += `headingoffset attribute: ${section.getAttribute("headingoffset")}`;
}

if ("headingOffset" in section) {
  document.getElementById("increase").addEventListener("click", () => {
    section.headingOffset += 1;
    logOffset();
  });

  document.getElementById("reset").addEventListener("click", () => {
    section.headingOffset = 0;
    logOffset();
  });

  logOffset();
} else {
  log.textContent = "headingOffset is not supported in this browser.";
}
```

#### Result

Click the "Increase offset" button to increase the computed heading level of the `<h1>` heading.
The heading gets smaller as its level increases, because the browser's default font size for a heading depends on its computed heading level.
The HTML specification's default styles give headings at levels 6 to 9 the same font size, so the heading stops getting smaller after five clicks.

After eight clicks, the property returns `8`.
Clicking again sets the attribute to `9`, because the code adds `1` to the current value of `8`.
The property still returns `8`, because the value it returns is never greater than `8`.

{{EmbedLiveSample("Changing the heading offset of a section", "100%", 250)}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("HTMLElement.headingReset")}}
- [`headingoffset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset) HTML global attribute
- [`<h1>`–`<h6>`](/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) elements
