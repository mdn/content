---
title: "HTMLInstallElement: manifestId property"
short-title: manifestId
slug: Web/API/HTMLInstallElement/manifestId
page-type: web-api-instance-property
status:
  - experimental
browser-compat: api.HTMLInstallElement.manifestId
---

{{APIRef("HTML DOM")}}{{SeeCompatTable}}

The **`manifestId`** property of the {{domxref("HTMLInstallElement")}} interface gets and sets the ID of the [progressive web app (PWA)](/en-US/docs/Glossary/Progressive_web_apps) to be installed.

It reflects the value of the `<install>` [`manifestId`](/en-US/docs/Web/HTML/Reference/Elements/install#manifestId) attribute.

## Value

A string representing the ID of the PWA to be installed.

If the `manifestId` attribute is set on the element, this property is a string representing the URL of the web app manifest. The property value is always an absolute URL: if the attribute value is given as a relative URL, it is resolved relative to the base URL of the current document.

If the `manifestId` attribute is not set on this element, then this value is `null`.

## Examples

### Basic usage

Consider the following `<install>` element:

```html
<install manifest="manifest.json" manifestId="https://example.com/index.html">
  Install this app
</install>
```

We could log the `manifest` and `manifestId` like this (the logs shown in comments assume that the site's base URL is `https://example.com`):

```js
const installElem = document.querySelector("install");
console.log(installElem.manifest);
// https://example.com/manifest.json
console.log(installElem.manifestId);
// https://example.com/index.html
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("HTMLInstallElement.manifest", "manifest")}} property
- {{htmlelement("install")}} element
  - [`manifestId`](/en-US/docs/Web/HTML/Reference/Elements/install#manifestid) attribute
