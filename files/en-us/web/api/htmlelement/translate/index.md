---
title: "HTMLElement: translate property"
short-title: translate
slug: Web/API/HTMLElement/translate
page-type: web-api-instance-property
browser-compat: api.HTMLElement.translate
---

{{APIRef("HTML DOM")}}

The **`translate`** property of the {{domxref("HTMLElement")}} interface indicates whether an element's attribute values and the values of its {{domxref("Text")}} node children are to be translated when the page is localized, or whether to leave them unchanged.

It reflects the value of the [`translate`](/en-US/docs/Web/HTML/Reference/Global_attributes/translate) HTML global attribute.

`translate` is independent of {{domxref("HTMLElement.lang")}} (the [`lang`](/en-US/docs/Web/HTML/Reference/Global_attributes/lang) HTML global attribute): `translate` indicates whether content should be translated when a page is localized, whereas `lang` declares the language of the content for assistive technologies, spellcheckers, and other language-aware software. Setting `translate` does not replace a language declaration.

## Value

A boolean value that is `true` if an element's attribute values and the values of its {{domxref("Text")}} node children are to be translated when the page is localized, `false` otherwise.

## Examples

### Toggling translation via script

The following example shows how to enable or disable translation via script:

```html
<div>
  <span>The content may always be translated: </span>
  <span translate="yes">El contenido será traducido</span>
</div>
<div>
  <span id="translate-label">The content may be translated:</span>
  <span id="translate-element" translate="no">
    El contenido puede ser traducido.
  </span>
</div>
<input id="translate-controller" type="checkbox" /> Enable translation
```

```js
const label = document.getElementById("translate-label");
const element = document.getElementById("translate-element");
const controller = document.getElementById("translate-controller");

controller.addEventListener("change", (e) => {
  if (controller.checked) {
    element.translate = true;
    label.innerText = "The content may be translated:";
  } else {
    element.translate = false;
    label.innerText = "The content may not be translated:";
  }
});
```

{{EmbedLiveSample("Toggling_translation_via_script", 600, 200)}}

### Using `translate` alongside `lang`

When a sentence includes a product name or proper noun in another language, use `lang` to declare its language and `translate="no"` to indicate that translation tools should leave it untranslated:

```html
<p lang="zh">
  请安装
  <span id="product-name" lang="en" translate="no">Open Data Kit</span> 以继续。
</p>
```

```js
const product = document.getElementById("product-name");

console.log(product.lang); // "en"
console.log(product.translate); // false
```

Here, `translate="no"` advises localization tools not to translate `"Open Data Kit"`, while `lang="en"` still identifies the phrase as English for software that relies on language metadata. Keep in mind that `translate` is a hint and individual translation tools may handle it differently.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`translate`](/en-US/docs/Web/HTML/Reference/Global_attributes/translate) HTML global attribute
- {{domxref("HTMLElement.lang")}}
- [`lang`](/en-US/docs/Web/HTML/Reference/Global_attributes/lang) HTML global attribute
