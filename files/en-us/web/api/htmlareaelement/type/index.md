---
title: "HTMLAreaElement: type property"
short-title: type
slug: Web/API/HTMLAreaElement/type
page-type: web-api-instance-property
browser-compat: api.HTMLAreaElement.type
---

{{ApiRef("HTML DOM")}}

The **`type`** property of the {{domxref("HTMLAreaElement")}} interface is a string that indicates the MIME type of the linked resource.

It reflects the [`type`](/en-US/docs/Web/HTML/Reference/Elements/area#type) attribute of the {{HTMLElement("area")}} element.

This information is a hint for scripts and other tools. Browsers do not use it to determine the actual type of the linked resource.

Only set the `type` attribute if the `<area>` element also has an [`href`](/en-US/docs/Web/HTML/Reference/Elements/area#href) attribute.

## Value

A string containing the MIME type, or the empty string (`""`) if the attribute is not specified.

## Example

### Styling a link based on the area's type

In this example, an image map contains an `<area>` element that links to a PDF. JavaScript reads the area's `type` property and uses it to style a visible link to the same resource differently.

#### HTML

```html
<map name="resource-map">
  <area
    id="pdf-area"
    shape="default"
    href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    type="application/pdf"
    alt="Open the PDF report" />
</map>

<img
  usemap="#resource-map"
  src="/shared-assets/images/examples/mdn-info.png"
  width="260"
  height="260"
  alt="MDN infographic with a clickable area linking to a PDF" />

<p>
  <a
    id="resource-link"
    href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf">
    Open linked resource
  </a>
</p>
```

#### CSS

```css
#resource-link {
  display: inline-block;
  padding: 0.5rem 0.75rem;
  border: 1px solid currentColor;
  border-radius: 0.25rem;
}

#resource-link.pdf {
  border-color: #b45309;
  background-color: #fef3c7;
  color: #78350f;
  font-weight: bold;
}
```

#### JavaScript

```js
const area = document.querySelector("#pdf-area");
const resourceLink = document.querySelector("#resource-link");

resourceLink.href = area.href;

if (area.type === "application/pdf") {
  resourceLink.classList.add("pdf");
  resourceLink.textContent = `Open PDF (${area.type})`;
}
```

#### Result

The image contains a clickable area that links to the PDF. The visible link below it is styled differently when the script detects the `application/pdf` value through the area's `type` property.

{{EmbedLiveSample("Styling a link based on the area's type")}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("HTMLAnchorElement.type")}}
- {{HTMLElement("area")}}
