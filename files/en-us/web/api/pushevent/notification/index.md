---
title: "PushEvent: notification property"
short-title: notification
slug: Web/API/PushEvent/notification
page-type: web-api-instance-property
status:
  - experimental
browser-compat: api.PushEvent.notification
---

{{APIRef("Push API")}}{{SeeCompatTable}}{{SecureContext_Header}}{{AvailableInWorkers("service")}}

The **`notification`** read-only property of the {{domxref("PushEvent")}} interface returns a {{domxref("Notification")}} object describing the notification of a [declarative push message](/en-US/docs/Web/API/Push_API#declarative_push_messages), or `null`.

A declarative push message carries its own notification, which the browser shows without involving a service worker. When the message sets `mutable` to `true`, the browser first fires a {{domxref("ServiceWorkerGlobalScope/push_event", "push")}} event at the service worker, with the notification in this property. If the service worker calls {{domxref("ServiceWorkerRegistration.showNotification()")}} while handling the event, that notification is shown instead. Otherwise, the browser shows the notification from the message.

## Value

A {{domxref("Notification")}} object, or `null` if the push message isn't a declarative push message with `mutable` set to `true`.

## Examples

### Updating a declarative notification

This service worker shows an updated version of the notification of a declarative push message, with the number of unread messages appended to the body. The `getUnreadCount()` function stands for code that reads the count, for example from [IndexedDB](/en-US/docs/Web/API/IndexedDB_API).

```js
self.addEventListener("push", (event) => {
  const notification = event.notification;
  if (!notification) {
    return;
  }

  event.waitUntil(
    getUnreadCount().then((count) =>
      self.registration.showNotification(notification.title, {
        body: `${notification.body} (${count} unread)`,
        navigate: notification.navigate,
        tag: notification.tag,
        icon: notification.icon,
      }),
    ),
  );
});
```

If `getUnreadCount()` rejects, the browser shows the notification from the push message as it is.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Push API](/en-US/docs/Web/API/Push_API)
- {{domxref("PushEvent.data")}}
