---
title: "HTMLGeolocationElement: invalidReason property"
short-title: invalidReason
slug: Web/API/HTMLGeolocationElement/invalidReason
page-type: web-api-instance-property
status:
  - experimental
browser-compat: api.HTMLGeolocationElement.invalidReason
---

{{APIRef("Navigation API")}}{{SeeCompatTable}}

The **`invalidReason`** read-only property of the {{domxref("HTMLGeolocationElement")}} interface returns an enumerated value representing the reason that the associated {{htmlelement("geolocation")}} element is invalid, if that is the case. When a `<geolocation>` element is invalid (see [invalidation and blocking](/en-US/docs/Web/HTML/Guides/Permission_elements#validation_and_blocking)), it is prevented from functioning.

You can query the {{domxref("HTMLGeolocationElement.isValid")}} property to check whether the `<geolocation>` element is valid or not, and detect when `invalidReason` or `isValid` change using the {{domxref("HTMLGeolocationElement.validationstatuschange_event", "validationstatuschange")}} event.

## Value

An enumerated value representing an [invalid reason](/en-US/docs/Web/HTML/Guides/Permission_elements#invalid_reasons), or the empty string (`""`) if the element is valid.

## Examples

### Invalidation due to too many elements on a page

If we include four `<geolocation>` elements in a page:

```html
<geolocation></geolocation>
<geolocation></geolocation>
<geolocation></geolocation>
<geolocation></geolocation>
```

They will not function, and their `invalidReason` properties will return `unsuccessful_registration`. The maximum allowable number of `<geolocation>` elements on a page is three.

### Exploring invalid reasons

In our [Exploring invalid reasons example](https://mdn.github.io/dom-examples/geolocation-element/exploring-invalid-reasons/) ([source code](https://github.com/mdn/dom-examples/tree/main/geolocation-element/exploring-invalid-reasons)), you can see some of the different ways in which a `<geolocation>` element can be invalid.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{htmlelement("geolocation")}} element
