---
title: "Origin: Origin() constructor"
short-title: Origin()
slug: Web/API/Origin/Origin
page-type: web-api-constructor
browser-compat: api.Origin.Origin
---

{{APIRef("HTML DOM")}}{{AvailableInWorkers}}

The **`Origin()`** constructor creates a new `Origin` object with a unique opaque origin.

Each call creates a distinct opaque origin, even when multiple objects are created in the same document.

## Syntax

```js-nolint
new Origin()
```

### Parameters

None.

### Return value

A new `Origin` object representing a unique opaque origin.

## Examples

### Creating an opaque origin

This example creates an `Origin` object and checks whether its origin is opaque:

```js
const origin = new Origin();

console.log(origin.opaque); // true
```

Each call to `new Origin()` creates a different opaque origin:

```js
const origin1 = new Origin();
const origin2 = new Origin();

console.log(origin1.isSameOrigin(origin2)); // false
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
