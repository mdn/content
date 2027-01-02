---
title: "Origin: opaque property"
short-title: opaque
slug: Web/API/Origin/opaque
page-type: web-api-instance-property
browser-compat: api.Origin.opaque
---

{{APIRef("HTML DOM")}}{{AvailableInWorkers}}

The **`opaque`** read-only property of the {{domxref("Origin")}} interface indicates whether the origin represented by the `Origin` object is opaque.

An opaque origin has no scheme, host, or port.

## Value

A boolean value:

- `true` if the origin is opaque.
- `false` otherwise.

## Examples

### Checking whether an origin is opaque

```js
const opaqueOrigin = new Origin();
const regularOrigin = Origin.from("https://example.com");

console.log(opaqueOrigin.opaque); // true
console.log(regularOrigin.opaque); // false
```

A URL with a scheme that produces an opaque origin can also be used:

```js
const dataOrigin = Origin.from("data:text/html,Hello");

console.log(dataOrigin.opaque); // true
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
