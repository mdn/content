---
title: CSSImageValue
slug: Web/API/CSSImageValue
page-type: web-api-interface
browser-compat: api.CSSImageValue
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`CSSImageValue`** interface of the [CSS Typed Object Model API](/en-US/docs/Web/API/CSS_Typed_OM_API) represents values for CSS properties that take an {{cssxref("image")}} value, such as {{cssxref("background-image")}}, {{cssxref("list-style-image")}}, or {{cssxref("border-image-source")}}.

{{InheritanceDiagram}}

## Instance properties

None.

## Static methods

_Inherits methods from its parent interface, {{DOMxRef("CSSStyleValue")}}._

## Instance methods

_Inherits methods from its parent interface, {{DOMxRef("CSSStyleValue")}}._

## Description

A `CSSImageValue` represents an {{cssxref("image")}} value, such as `url("cat.png")`.
Images that aren't specified with the {{cssxref("url_function", "url()")}} function, such as gradients, are represented by a plain {{domxref("CSSStyleValue")}} instead.

`CSSImageValue` doesn't have a constructor.
You can get a `CSSImageValue` in the following ways:

- Parse a string, such as `'url("cat.png")'`, with {{domxref("CSSStyleValue/parse_static", "CSSStyleValue.parse()")}}.
- Read a property that has a value such as `url("cat.png")` from an element's {{domxref("HTMLElement.attributeStyleMap", "attributeStyleMap")}} or {{domxref("Element.computedStyleMap", "computedStyleMap()")}}, or from a style rule's {{domxref("CSSStyleRule.styleMap", "styleMap")}}.

If a `CSSImageValue` represents an image with a relative URL, it usually contains the URL as it was written.
If you read the value from `computedStyleMap()`, it contains the absolute URL instead.
In a style sheet file, relative URLs are resolved using the location of the file.
In `<style>` elements and inline styles, they are resolved using the document's base URL.
A URL that is only a fragment, such as `url("#icon")`, always stays as it was written.

If you set a value with a relative URL somewhere else, such as in an inline style or in another document, the URL is resolved again and can point to a different image.
A value read from `computedStyleMap()` has an absolute URL, so it points to the same image wherever you set it.

A `CSSImageValue` doesn't have any properties that describe the image, such as its size or URL.
To get the CSS text of the value, including the URL, call {{domxref("CSSStyleValue.toString()", "toString()")}}.

To set a CSS property using a `CSSImageValue`, pass it to {{domxref("StylePropertyMap.set()")}}.

## Examples

### Reading the URL of an image

This example sets the {{cssxref("background-image")}} of an element to an image with a relative URL, then reads the value from `attributeStyleMap` and `computedStyleMap()`.
It logs the type and CSS text of each value.
The CSS text includes the URL.
The output assumes that the document is at `https://example.com/`.

```js
const box = document.createElement("div");
box.style.backgroundImage = 'url("cat.png")';
document.body.append(box);

const inlineImage = box.attributeStyleMap.get("background-image");
console.log(inlineImage.constructor.name); // "CSSImageValue"
console.log(inlineImage.toString()); // 'url("cat.png")'

const computedImage = box.computedStyleMap().get("background-image");
console.log(computedImage.constructor.name); // "CSSImageValue"
console.log(computedImage.toString()); // 'url("https://example.com/cat.png")'
```

### Setting an image

This example parses an image value and then uses it to set the {{cssxref("list-style-image")}} of a list.

```js
const list = document.createElement("ul");
const image = CSSStyleValue.parse("list-style-image", 'url("star.png")');

list.attributeStyleMap.set("list-style-image", image);
console.log(list.style.listStyleImage); // 'url("star.png")'
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
