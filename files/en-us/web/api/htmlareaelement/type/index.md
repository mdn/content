---
title: "HTMLAreaElement: type property"
short-title: type
slug: Web/API/HTMLAreaElement/type
page-type: web-api-instance-property
browser-compat: api.HTMLAreaElement.type
---

{{ApiRef("HTML DOM")}}

The **`type`** property of the {{domxref("HTMLAreaElement")}} interface is a string that indicates the {{Glossary("MIME type")}} of the linked resource.

It reflects the [`type`](/en-US/docs/Web/HTML/Reference/Elements/area#type) attribute of the {{HTMLElement("area")}} element.

The value is only a hint, and browsers don't act on it. Scripts and other tools can read it to tell readers what kind of file the link opens, such as a PDF rather than an HTML page.

Only set the `type` attribute if the `<area>` element also has an [`href`](/en-US/docs/Web/HTML/Reference/Elements/area#href) attribute.

## Value

A string containing the MIME type, or the empty string (`""`) if the attribute is not specified.

## Examples

### Labeling PDF links in an image map's text links

This example defines an infographic with clickable areas linking to the different areas of the MDN site, using an image and an image map.

The clickable areas of an image map are invisible, so next to the infographic we build a set of text links from the {{HTMLElement("area")}} elements of the image map.
To demonstrate the use of `type`, we check the value of the property and append "(PDF)" to the text links that open a PDF file.

#### HTML

The image map has an `<area>` element for each region of the infographic.
The HTTP area links to a PDF file, so it has a `type` of `application/pdf`.

```html
<map name="topics">
  <area
    shape="poly"
    coords="129,0,260,95,129,138"
    href="https://www.rfc-editor.org/rfc/rfc9110.pdf"
    type="application/pdf"
    alt="HTTP specification" />
  <area
    shape="poly"
    coords="260,96,209,249,130,138"
    href="https://developer.mozilla.org/en-US/docs/Web/HTML"
    alt="HTML" />
  <area
    shape="poly"
    coords="209,249,49,249,130,139"
    href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
    alt="JavaScript" />
  <area
    shape="poly"
    coords="48,249,0,96,129,138"
    href="https://developer.mozilla.org/en-US/docs/Web/API"
    alt="Web APIs" />
  <area
    shape="poly"
    coords="0,95,128,0,128,137"
    href="https://developer.mozilla.org/en-US/docs/Web/CSS"
    alt="CSS" />
</map>
```

The infographic image uses the image map through its `usemap` attribute.
The script fills in the empty list next to it, and uses the paragraph to report when the browser doesn't support the `type` property.

```html
<div class="container">
  <img
    usemap="#topics"
    src="/shared-assets/images/examples/mdn-info.png"
    width="260"
    height="260"
    alt="MDN infographic" />
  <div>
    <ul id="links"></ul>
    <p id="support"></p>
  </div>
</div>
```

#### CSS

```css
.container {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}
```

#### JavaScript

The script first checks whether the browser supports the `type` property.
If it doesn't, the script shows a note saying that PDF links won't be labeled.

```js
const support = document.querySelector("#support");

if (!("type" in HTMLAreaElement.prototype)) {
  support.textContent =
    "HTMLAreaElement.type is not supported in this browser, so PDF links are not labeled.";
}
```

The script then creates a link for each area, using the area's `alt` text as the link text.
If the area's `type` is `application/pdf`, it adds "(PDF)" to the link text.

```js
const map = document.querySelector('map[name="topics"]');
const list = document.querySelector("#links");

for (const area of map.areas) {
  const link = document.createElement("a");
  link.href = area.href;
  link.textContent = area.alt;
  if (area.type === "application/pdf") {
    link.textContent += " (PDF)";
  }

  const item = document.createElement("li");
  item.append(link);
  list.append(item);
}
```

#### Result

The list shows one link for each area of the image map, and the link to the HTTP specification ends with "(PDF)".
If your browser doesn't support the `type` property, the link isn't labeled, and a message says so.

{{EmbedLiveSample("Labeling PDF links in an image map's text links", "", 300)}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("HTMLAnchorElement.type")}} property
- {{domxref("HTMLLinkElement.type")}} property
- {{HTMLElement("area")}}
