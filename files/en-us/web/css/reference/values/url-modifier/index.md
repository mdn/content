---
title: "`<url-modifier>` CSS type"
short-title: <url-modifier>
slug: Web/CSS/Reference/Values/url-modifier
page-type: css-type
browser-compat:
  - css.types.url.cross-origin
  - css.types.url.integrity
  - css.types.url.referrer-policy
  - css.types.param
spec-urls:
  - https://drafts.csswg.org/css-values-4/#url-modifiers
  - https://drafts.csswg.org/css-values-5/#request-url-modifiers
  - https://drafts.csswg.org/css-link-params/#url-modifiers
sidebar: cssref
---

The **`<url-modifier>`** [CSS](/en-US/docs/Web/CSS) [data type](/en-US/docs/Web/CSS/Reference/Values/Data_types) represents a modifier that changes how a {{cssxref("url_value", "&lt;url&gt;")}} is interpreted, or how the resource it points to is requested. URL modifiers are added after the URL string in a {{cssxref("url_function", "url()")}} or `src()` function.

## Syntax

```css
/* Request URL modifiers */
url("image.png" cross-origin(anonymous))
url("font.woff2" integrity("sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC"))
url("image.png" referrer-policy(no-referrer))

/* Link parameters */
url("icon.svg" param(--color, red))

/* Multiple modifiers */
url("image.png" cross-origin(anonymous) referrer-policy(origin))
```

### Values

A `<url-modifier>` is one of the following functions:

- `cross-origin()`
  - : Makes the browser request the resource using [CORS](/en-US/docs/Web/HTTP/Guides/CORS). Accepts one of the following keywords:
    - `anonymous`
      - : Credentials, such as cookies, are only sent if the resource is on the same origin as the document.
    - `use-credentials`
      - : Credentials are always sent, even if the resource is on a different origin.
- `integrity()`
  - : Accepts a {{cssxref("string")}} containing [Subresource Integrity](/en-US/docs/Web/Security/Defenses/Subresource_Integrity) metadata, which is a hash of the expected content of the resource. The resource is only used if its content matches the hash.
- `referrer-policy()`
  - : Accepts a keyword that sets the [referrer policy](/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy) used when requesting the resource: `no-referrer`, `no-referrer-when-downgrade`, `same-origin`, `origin`, `strict-origin`, `origin-when-cross-origin`, `strict-origin-when-cross-origin`, or `unsafe-url`.
- {{cssxref("param()")}}
  - : Sets a [link parameter](/en-US/docs/Web/CSS/Reference/Properties/link-parameters) for this URL only.

## Description

URL modifiers let you control how a resource referenced in CSS is requested, in the same way that HTML attributes control how resources referenced in HTML are requested. For example, the `cross-origin()`, `integrity()`, and `referrer-policy()` modifiers correspond to the [`crossorigin`](/en-US/docs/Web/HTML/Reference/Attributes/crossorigin), [`integrity`](/en-US/docs/Web/HTML/Reference/Attributes/integrity), and [`referrerpolicy`](/en-US/docs/Web/HTML/Reference/Elements/img#referrerpolicy) HTML attributes. These three modifiers are known as _request URL modifiers_.

### Using URL modifiers

URL modifiers are written after the URL string, separated by spaces. A URL can have any number of modifiers:

<!-- prettier-ignore-start -->
```css
.hero {
  background-image: url("https://example.com/hero.jpg" cross-origin(anonymous) referrer-policy(no-referrer));
}
```
<!-- prettier-ignore-end -->

URL modifiers can only be used when the URL is a quoted string inside a `url()` or `src()` function. They can't be used with an unquoted URL, such as `url(image.png)`, or with a URL written as a bare string, such as in `@import "style.css"`.

### Requesting resources with CORS

By default, most resources referenced in CSS, such as background images, are requested without [CORS](/en-US/docs/Web/HTTP/Guides/CORS). Fonts are an exception: they're always requested using CORS. With `cross-origin()`, the browser makes a CORS request instead. If the resource is on a different origin, the server must allow the request using the {{httpheader("Access-Control-Allow-Origin")}} response header. Otherwise, the resource fails to load.

The integrity of a resource on a different origin can only be checked if the resource is requested using CORS. If you use `integrity()` with a resource on a different origin, such as a background image, also use `cross-origin()`.

### Link parameters

The {{cssxref("param()")}} modifier sets a link parameter, which an external resource, such as an SVG image, can use to style its content. Unlike the {{cssxref("link-parameters")}} property, which sets link parameters for every URL used on an element, `param()` only applies to the URL it's added to. This lets you use the same resource several times on an element with different parameters.

## Formal syntax

{{csssyntax}}

## Examples

### Checking the integrity of an image

In this example, the browser only uses the background image if its content matches the hash given in `integrity()`. Because the image is on a different origin, `cross-origin()` is used to request it using CORS, which is required for the integrity check.

<!-- prettier-ignore-start -->
```css
.hero {
  background-image: url("https://images.example.com/hero.jpg" cross-origin(anonymous) integrity("sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC"));
}
```
<!-- prettier-ignore-end -->

If the image's content doesn't match the hash, for example because it was changed on the server, the image isn't used.

### Not sending a referrer

In this example, the browser doesn't send a {{httpheader("Referer")}} header when requesting the background image, so the image server can't tell which page requested it.

<!-- prettier-ignore-start -->
```css
.banner {
  background-image: url("https://images.example.com/banner.jpg" referrer-policy(no-referrer));
}
```
<!-- prettier-ignore-end -->

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("url_value", "&lt;url&gt;")}}
- {{cssxref("url_function", "url()")}}
- {{cssxref("param()")}}
- {{cssxref("link-parameters")}}
- [Subresource Integrity](/en-US/docs/Web/Security/Defenses/Subresource_Integrity)
- [Cross-Origin Resource Sharing (CORS)](/en-US/docs/Web/HTTP/Guides/CORS)
