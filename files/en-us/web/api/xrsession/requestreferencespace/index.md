---
title: "XRSession: requestReferenceSpace() method"
short-title: requestReferenceSpace()
slug: Web/API/XRSession/requestReferenceSpace
page-type: web-api-instance-method
status:
  - experimental
browser-compat: api.XRSession.requestReferenceSpace
---

{{APIRef("WebXR Device API")}}{{SeeCompatTable}}{{SecureContext_Header}}

The **`requestReferenceSpace()`** method of the
{{DOMxRef("XRSession")}} interface returns a {{JSxRef("Promise")}} that resolves with
an instance of either {{DOMxRef("XRReferenceSpace")}}
or {{DOMxRef("XRBoundedReferenceSpace")}} as appropriate given the type of reference
space requested.

## Syntax

```js-nolint
requestReferenceSpace(referenceSpaceType)
```

### Parameters

- `type`
  - : A string specifying the type of reference space for which an instance is to be returned.
    The string must be one of the [reference space types](/en-US/docs/Web/API/XRReferenceSpace#reference_space_types): `bounded-floor`, `local`, `local-floor`, `unbounded`, or `viewer`.

### Return value

A {{JSxRef("Promise")}} that resolves with an {{DOMxRef("XRReferenceSpace")}} object, or an {{DOMxRef("XRBoundedReferenceSpace")}} object if `type` is `bounded-floor`.

### Exceptions

Rather than throwing true exceptions, `requestReferenceSpace()` rejects the
returned promise with a {{domxref("DOMException")}} whose name is found in the list
below:

- `NotSupportedError` {{domxref("DOMException")}}
  - : The requested reference space type was not enabled as a feature when the session was created, or isn't available for this device or session mode.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
