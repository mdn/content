---
title: UserActivation
slug: Web/API/UserActivation
page-type: web-api-interface
browser-compat: api.UserActivation
---

{{APIRef("HTML DOM")}}

The **`UserActivation`** interface provides information about whether a user is currently interacting with the page or has interacted with it (or with a previous page on the same origin) at some point.

This API is only available in the window context and not exposed to workers.

## Instance properties

- {{domxref("UserActivation.hasBeenActive")}} {{ReadOnlyInline}}
  - : Indicates whether the current window has sticky user activation.
- {{domxref("UserActivation.isActive")}} {{ReadOnlyInline}}
  - : Indicates whether the current window has transient user activation.

## Description

An object of this type is accessed via the {{domxref("navigator.userActivation")}} property, and can be used to query information about a window's user activation state.

A user activation implies either that the user is currently interacting with the page or that they have interacted with it at some point (or, in the case of sticky activation, with a previous page on the same origin).
User activation can be triggered by a button click, pointer touch, or some other user interaction with the page.
See [Features gated by user activation](/en-US/docs/Web/Security/Defenses/User_activation) for more information and a list of APIs that require user activation.

A window has two kinds of user activation state: transient activation and sticky activation.

### Transient activation

{{Glossary("Transient activation")}} indicates that the user is _currently_ interacting with the page.
It's reported by {{domxref("UserActivation.isActive")}}.

### Sticky activation

{{Glossary("Sticky activation")}} indicates that the user has interacted with the page at least once since it loaded, or that the activation was carried over from the previous page in the same tab or frame.
It's reported by {{domxref("UserActivation.hasBeenActive")}}, which can therefore be `true` even if the user hasn't interacted with the current page.

Sticky activation is carried over to a page when it:

- is navigated to from another page on the same {{Glossary("Origin", "origin")}}, for example when the user follows a link.
- is reloaded.
- is navigated to by moving back or forward in the session history from a page on the same origin.

It isn't carried over when:

- the page is on a different origin
- the page was first opened from the browser's own controls (such as the address bar or a bookmark), or by a page on a different origin (unless it's being reloaded)
- the navigation was redirected through a different origin

## Examples

### Checking if a user gesture was recently performed

Use {{domxref("navigator.userActivation")}} to access the `UserActivation` object, and then {{domxref("UserActivation.isActive")}} to check whether the user is currently interacting with the page ({{Glossary("Transient activation")}}).

```js
if (navigator.userActivation.isActive) {
  // proceed to request playing media, for example
}
```

### Checking if a user gesture was ever performed

Use {{domxref("UserActivation.hasBeenActive")}} to check whether the user has ever interacted with the page ({{Glossary("Sticky activation")}}).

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

- {{domxref("navigator.userActivation")}}
- [Features gated by user activation](/en-US/docs/Web/Security/Defenses/User_activation)
