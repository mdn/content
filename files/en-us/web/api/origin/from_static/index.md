---
title: "Origin: from() static method"
short-title: from()
slug: Web/API/Origin/from_static
page-type: web-api-static-method
browser-compat: api.Origin.from_static
---

{{APIRef("HTML DOM")}}{{AvailableInWorkers}}

The **`Origin.from()`** static method creates an `Origin` object from a value whose origin can be extracted by the platform.

For example, you can pass a URL string or a {{domxref("URL")}} object. The method returns an `Origin` object representing that origin.

## Syntax

```js-nolint
Origin.from(value)
```

### Parameters

- `value`
  - : The value from which to extract an origin. This can be a URL string or an object for which the platform defines an origin-extraction operation.

### Return value

An `Origin` object representing the extracted origin.

### Exceptions

- `TypeError`
  - : Thrown if the value does not support origin extraction, or if a string does not represent a valid URL.

## Examples

### Creating an origin from a URL string

```js
const origin = Origin.from("https://example.com/path");

console.log(origin.isSameOrigin(Origin.from("https://example.com")));
```

The path is not part of the origin, so both values represent the same origin.

### Creating an origin from a URL object

```js
const url = new URL("https://example.com/page");
const origin = Origin.from(url);

console.log(origin.isSameOrigin(Origin.from("https://example.com")));
```

### Handling an invalid value

```js
try {
  Origin.from("not a valid URL");
} catch (error) {
  console.log(error instanceof TypeError); // true
}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
