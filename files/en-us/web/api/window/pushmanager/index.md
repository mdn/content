---
title: "Window: pushManager property"
short-title: pushManager
slug: Web/API/Window/pushManager
page-type: web-api-instance-property
browser-compat: api.Window.pushManager
---

{{APIRef("Push API")}}{{SecureContext_Header}}

The **`pushManager`** read-only property of the {{domxref("Window")}} interface returns a reference to a {{domxref("PushManager")}} object for managing push subscriptions without registering a service worker.

A push subscription created through this property belongs to the root of the page's origin, `/`, rather than to a service worker registration. A push message sent to it can only be handled if it's a [declarative push message](/en-US/docs/Web/API/Push_API#declarative_push_messages): the browser shows the notification that the message describes. Other push messages sent to the subscription are dropped, unless a service worker is registered with the scope `/`.

The subscription is shared with a service worker registered with the scope `/`, so {{domxref("ServiceWorkerRegistration.pushManager")}} of that registration returns the same subscription. Unlike subscriptions of other service worker registrations, it isn't removed when a service worker is unregistered.

## Value

A {{domxref("PushManager")}} object.

## Examples

### Subscribing without a service worker

This example subscribes to push messages from the page itself, with no service worker, and sends the subscription to the application server. The server can then send declarative push messages to the subscription's endpoint. The `applicationServerKey` variable holds the application server's public key.

```js
const subscribeButton = document.querySelector("#subscribe");

subscribeButton.addEventListener("click", async () => {
  const subscription = await window.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey,
  });

  await fetch("/push-subscriptions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(subscription),
  });
});
```

The subscription is created when the user clicks a button, because [`subscribe()` calls should be made in response to a user gesture](/en-US/docs/Web/API/PushManager/subscribe#responding_to_user_gestures).

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Push API](/en-US/docs/Web/API/Push_API)
- {{domxref("ServiceWorkerRegistration.pushManager")}}
- {{domxref("Notification.navigate")}}
