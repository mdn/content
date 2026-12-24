---
title: Origin
slug: Web/API/Origin
page-type: web-api-interface
browser-compat: api.Origin
---

{{APIRef("HTML DOM")}}{{AvailableInWorkers}}

The **`Origin`** interface represents the origin of a resource. It provides methods to check whether two origins are the same origin or belong to the same site.

A non-opaque origin consists of a scheme, host, and port. An opaque origin does not have these components.

You can create an `Origin` object using the {{domxref("Origin.Origin", "Origin()")}} constructor or the {{domxref("Origin.from_static", "Origin.from()")}} static method.

## Constructor

- {{domxref("Origin.Origin", "Origin()")}}
  - : Creates a new `Origin` object with a unique opaque origin.

## Static methods

- {{domxref("Origin.from_static", "from()")}}
  - : Creates an `Origin` object from a value that supports origin extraction.

## Instance properties

- {{domxref("Origin.opaque", "opaque")}} {{ReadOnlyInline}}
  - : Indicates whether the origin is opaque.

## Instance methods

- {{domxref("Origin.isSameOrigin", "isSameOrigin()")}}
  - : Checks whether this origin is the same origin as another `Origin` object.

- {{domxref("Origin.isSameSite", "isSameSite()")}}
  - : Checks whether this origin is the same site as another `Origin` object.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
