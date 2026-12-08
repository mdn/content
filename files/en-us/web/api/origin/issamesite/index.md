---
title: "Origin: isSameSite() method"
short-title: isSameSite()
slug: Web/API/Origin/isSameSite
page-type: web-api-instance-method
browser-compat: api.Origin.isSameSite
---

{{APIRef("HTML DOM")}}{{AvailableInWorkers}}

The **`isSameSite()`** method of the {{domxref("Origin")}} interface checks whether this origin belongs to the same site as another `Origin` object.

Two non-opaque origins are same-site if they have the same scheme and registrable domain. If a host has no registrable domain, the hosts must match exactly. Ports are ignored.

Opaque origins are same-site only when they represent the same opaque origin.

## Syntax

```js-nolint
isSameSite(other)
```

### Parameters

- `other`
  - : An {{domxref("Origin")}} object to compare with this origin.

### Return value

A boolean value:

- `true` if the two origins are same-site.
- `false` otherwise.

## Examples

### Comparing origins from different subdomains

Two origins with the same scheme and registrable domain are same-site, even when their hosts differ:

```js
const origin1 = Origin.from("https://example.com");
const origin2 = Origin.from("https://shop.example.com");

console.log(origin1.isSameSite(origin2)); // true
console.log(origin1.isSameOrigin(origin2)); // false
```

### Comparing origins with different ports

Ports are ignored when comparing sites:

```js
const origin1 = Origin.from("https://example.com:8080");
const origin2 = Origin.from("https://example.com:9090");

console.log(origin1.isSameSite(origin2)); // true
console.log(origin1.isSameOrigin(origin2)); // false
```

### Comparing origins with different schemes

The scheme is part of a site, so an HTTP origin and an HTTPS origin are not same-site:

```js
const origin1 = Origin.from("https://example.com");
const origin2 = Origin.from("http://example.com");

console.log(origin1.isSameSite(origin2)); // false
```

### Comparing opaque origins

An opaque origin is same-site with itself, but not with a separately created opaque origin:

```js
const origin1 = new Origin();
const origin2 = new Origin();

console.log(origin1.isSameSite(origin1)); // true
console.log(origin1.isSameSite(origin2)); // false
```

## Security considerations

Same-site does not mean same-origin. Use same-origin checks when enforcing origin-based security restrictions. Same-site checks should not be used as a replacement for the same-origin policy.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
