---
title: Intl.Locale.prototype.variants
short-title: variants
slug: Web/JavaScript/Reference/Global_Objects/Intl/Locale/variants
page-type: javascript-instance-accessor-property
browser-compat: javascript.builtins.Intl.Locale.variants
sidebar: jsref
---

The **`variants`** accessor property of {{jsxref("Intl.Locale")}} instances returns the variants associated with this locale, as a string of dash (`-`) separated identifiers, sorted alphabetically.

## Description

Variants are a part of the main language ID. They select variants of a language that the (language, region, script) triple cannot differentiate. Usually, they represent the same language in different eras or different orthographies. For example, German has the `1901` and `1996` orthography variants, which are written as `de-1901` and `de-1996`; the "Early Modern English (1500-1700)" variant is written as `en-emodeng`. The subtag can contain multiple identifiers separated by dashes (`-`). These identifiers are technically unordered, although in practice they often have a semantic hierarchy—for example, the Resian dialect of Slovenian is written as `sl-rozaj`, and the San Giorgio/Bila dialect of Resian is written as `sl-rozaj-biske`. However, `Intl.Locale` canonicalizes the identifier, which sorts the variants alphabetically, so `sl-rozaj-biske` becomes `sl-biske-rozaj`.

The `variants` property's value is set at construction time, either through the part of the locale identifier after `region` or through the `variants` option of the {{jsxref("Intl/Locale/Locale", "Intl.Locale()")}} constructor. The latter takes priority if they are both present; if neither is present, the property has the value `undefined`.

The set accessor of `variants` is `undefined`. You cannot change this property directly.

## Examples

Like other locale subtags, the variants can be added to the {{jsxref("Intl.Locale")}} object via the locale string, or a configuration object argument to the constructor.

### Adding variants via the locale string

The variants, if present, are the last parts of a valid Unicode language identifier string, and can be added to the initial locale identifier string that is passed into the {{jsxref("Intl/Locale/Locale", "Intl.Locale()")}} constructor. Note that the variants are not a required part of a locale identifier.

```js
const locale = new Intl.Locale("sl-rozaj-biske");
console.log(locale.variants); // "biske-rozaj"
```

### Adding variants via the configuration object argument

The {{jsxref("Intl/Locale/Locale", "Intl.Locale()")}} constructor has an optional configuration object argument. Set the `variants` property of the configuration object to your desired variants, and then pass it into the constructor.

```js
const locale = new Intl.Locale("sl", { variants: "rozaj-biske" });
console.log(locale.variants); // "biske-rozaj"
```

### Canonicalization removing a variant

The Ålandic variant subtag `aaland`, as in `sv-aaland`, is canonicalized to the region subtag `AX`, as in `sv-AX`. If a region already exists, the variant subtag is dropped.

```js
const locale = new Intl.Locale("sv-aaland");
console.log(locale.baseName); // "sv-AX"
console.log(locale.variants); // undefined

const locale2 = new Intl.Locale("sv-FI-aaland");
console.log(locale2.baseName); // "sv-FI"
console.log(locale2.variants); // undefined
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{jsxref("Intl.Locale")}}
- [Unicode variant subtag](https://www.unicode.org/reports/tr35/#unicode_variant_subtag_validity) in the Unicode locale data markup language spec
- [IANA language subtag registry](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry)
