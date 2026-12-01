---
title: "UserActivation: hasBeenActive property"
short-title: hasBeenActive
slug: Web/API/UserActivation/hasBeenActive
page-type: web-api-instance-property
browser-compat: api.UserActivation.hasBeenActive
---

{{APIRef("HTML DOM")}}

The read-only **`hasBeenActive`** property of the {{domxref("UserActivation")}} interface indicates whether the current window has {{Glossary("sticky activation","sticky user activation")}}.

## Value

A boolean.

## Description

The value is `true` if the user has interacted with the page since it loaded, or if sticky activation was carried over from the previous page in the same tab or frame.
This means `hasBeenActive` can be `true` even if the user hasn't interacted with the current page.
For more information, see [Sticky activation](/en-US/docs/Web/API/UserActivation#sticky_activation) in {{domxref("UserActivation")}}.

## Examples

### Checking if a user gesture was ever performed

Use the `hasBeenActive` property to check whether the page has sticky activation.

```js
if (navigator.userActivation.hasBeenActive) {
  // proceed with auto-playing an animation, for example
}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("UserActivation")}}
- {{domxref("UserActivation.isActive")}}
- [Features gated by user activation](/en-US/docs/Web/Security/Defenses/User_activation)
