---
title: "Origin: isSameOrigin() method"
short-title: isSameOrigin()
slug: Web/API/Origin/isSameOrigin
page-type: web-api-instance-method
browser-compat: api.Origin.isSameOrigin
---

{{APIRef("HTML DOM")}}{{AvailableInWorkers}}

The **`isSameOrigin()`** method of the {{domxref("Origin")}} interface checks whether this origin is the same origin as another `Origin` object.

For non-opaque origins, two origins are the same origin if their scheme, host, and port are identical. Opaque origins are the same origin only when they represent the same opaque origin.

## Syntax

```js-nolint
isSameOrigin(other)
```

### Parameters

- `other`
  - : An {{domxref("Origin")}} object to compare with this origin.

### Return value

A boolean value:

- `true` if the two origins are the same origin.
- `false` otherwise.

## Examples

### Comparing two origins

```js
const origin1 = Origin.from("https://example.com");
const origin2 = Origin.from("https://example.com");
const origin3 = Origin.from("http://example.com");

console.log(origin1.isSameOrigin(origin2)); // true
console.log(origin1.isSameOrigin(origin3)); // false
```

The scheme is part of an origin, so `http` and `https` origins are different.

### Comparing opaque origins

An opaque origin is the same origin as itself, but not as a separately created opaque origin:

```js
const origin1 = new Origin();
const origin2 = new Origin();

console.log(origin1.isSameOrigin(origin1)); // true
console.log(origin1.isSameOrigin(origin2)); // false
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
