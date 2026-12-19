---
title: Push API
slug: Web/API/Push_API
page-type: web-api-overview
browser-compat:
  - api.PushEvent
  - api.PushMessageData
---

{{DefaultAPISidebar("Push API")}}{{AvailableInWorkers}}

The **Push API** gives web applications the ability to receive messages pushed to them from a server, whether or not the web app is in the foreground, or even currently loaded, on a user agent. This lets developers deliver asynchronous notifications and updates to users that opt in, resulting in better engagement with timely new content.

## Push concepts and usage

> [!WARNING]
> When implementing PushManager subscriptions, it is vitally important that you protect against CSRF/XSRF issues in your app. See the following articles for more information:
>
> - [Cross-Site Request Forgery (CSRF) Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
> - [Preventing CSRF and XSRF Attacks](https://blog.codinghorror.com/preventing-csrf-and-xsrf-attacks/)

An app subscribes to push messages using {{domxref("PushManager.subscribe()")}}. The {{domxref("PushManager")}} is available from an active [service worker](/en-US/docs/Web/API/Service_Worker_API) registration, through {{domxref("ServiceWorkerRegistration.pushManager")}}. A page can also subscribe without a service worker, through {{domxref("Window.pushManager")}}, and receive [declarative push messages](#declarative_push_messages).

The resulting {{domxref("PushSubscription")}} includes all the information that the application needs to send a push message: an endpoint and the encryption key needed for sending data.

The service worker will be started as necessary to handle incoming push messages, which are delivered to the {{domxref("ServiceWorkerGlobalScope.push_event", "onpush")}} event handler. This allows apps to react to push messages being received, for example, by displaying a notification (using {{domxref("ServiceWorkerRegistration.showNotification()")}}.)

Each subscription is unique to a service worker registration. A subscription created through `Window.pushManager` is unique to the page's origin. The endpoint for the subscription is a unique [capability URL](https://w3ctag.github.io/capability-urls/): knowledge of the endpoint is all that is necessary to send a message to your application. The endpoint URL therefore needs to be kept secret, or other applications might be able to send push messages to your application.

Activating a service worker to deliver a push message can result in increased resource usage, particularly of the battery. Different browsers have different schemes for handling this, there is currently no standard mechanism. Firefox allows a limited number (quota) of push messages to be sent to an application, although Push messages that generate notifications are exempt from this limit. The limit is refreshed each time the site is visited. In Chrome there are no limits.

### Declarative push messages

A declarative push message is a push message whose payload is a JSON object in a format the browser understands. The browser shows the notification that the message describes, so no service worker is needed to display it. The browser checks every incoming push message for this format. A message that doesn't match it, for example because `navigate` is missing, is handled as a regular push message.

```json
{
  "web_push": 8030,
  "notification": {
    "title": "Ada emailed ‘London’",
    "lang": "en-US",
    "dir": "ltr",
    "body": "Did you hear about the tube strikes?",
    "navigate": "https://email.example/message/12"
  }
}
```

The JSON object has the following members:

- `web_push`
  - : The number `8030`, which identifies the payload as a declarative push message.
- `notification`
  - : An object describing the notification. Its `title` member is the notification's title, and its `navigate` member is the URL opened when the user clicks the notification. Both are required. The other members are optional, and match the options of the {{domxref("Notification.Notification", "Notification()")}} constructor: `dir`, `lang`, `body`, `tag`, `image`, `icon`, `badge`, `timestamp`, `renotify`, `silent`, `requireInteraction`, `data` and `actions`. Each object in `actions` requires `action`, `title` and `navigate` members, and can have an `icon`. Members of the wrong type are ignored. So are actions that miss a required member. Relative URLs are resolved against the subscription's scope.
- `mutable` {{optional_inline}}
  - : A boolean. When `true`, the browser fires a {{domxref("ServiceWorkerGlobalScope/push_event", "push")}} event at the service worker, if there is one, with the notification in {{domxref("PushEvent.notification")}}. The service worker can then show a different notification. Defaults to `false`.

When a service worker is registered, a declarative push message only fires a `push` event if `mutable` is `true`. A service worker can still handle regular push messages sent to the same subscription.

## Interfaces

- {{domxref("PushEvent")}}
  - : Represents a push action, sent to the [global scope](/en-US/docs/Web/API/ServiceWorkerGlobalScope) of a {{domxref("ServiceWorker")}}. It contains information sent from an application to a {{domxref("PushSubscription")}}.
- {{domxref("PushManager")}}
  - : Provides a way to receive notifications from third-party servers, as well as request URLs for push notifications.
- {{domxref("PushMessageData")}}
  - : Provides access to push data sent by a server, and includes methods to manipulate the received data.
- {{domxref("PushSubscription")}}
  - : Provides a subscription's URL endpoint, and allows unsubscribing from a push service.
- {{domxref("PushSubscriptionOptions")}}
  - : Represents the options associated with the push subscription.

## Service worker additions

The following additions to the [Service Worker API](/en-US/docs/Web/API/Service_Worker_API) have been specified in the Push API spec to provide an entry point for using Push messages. They also monitor and respond to push and subscription change events.

- {{domxref("ServiceWorkerRegistration.pushManager")}} {{ReadOnlyInline}}
  - : Returns a reference to the {{domxref("PushManager")}} interface for managing push subscriptions including subscribing, getting an active subscription, and accessing push permission status. This is the entry point into using Push messaging.
- {{domxref("ServiceWorkerGlobalScope.push_event", "onpush")}}
  - : An event handler fired whenever a {{domxref("ServiceWorkerGlobalScope/push_event", "push")}} event occurs; that is, whenever a server push message is received.
- {{domxref("ServiceWorkerGlobalScope.pushsubscriptionchange_event", "onpushsubscriptionchange")}}
  - : An event handler fired whenever a {{domxref("ServiceWorkerGlobalScope/pushsubscriptionchange_event", "pushsubscriptionchange")}} event occurs; for example, when a push subscription has been invalidated, or is about to be invalidated (e.g., when a push service sets an expiration time.)

## Extensions to other interfaces

- {{domxref("Window.pushManager")}} {{ReadOnlyInline}}
  - : Returns a reference to the {{domxref("PushManager")}} interface for managing push subscriptions without a service worker. Push messages sent to these subscriptions are shown as notifications when they're [declarative push messages](#declarative_push_messages).

## Examples

Mozilla's [ServiceWorker Cookbook](https://github.com/mdn/serviceworker-cookbook) contains many useful Push examples.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Sending VAPID identified WebPush Notifications via Mozilla's Push Service](https://blog.mozilla.org/services/2016/08/23/sending-vapid-identified-webpush-notifications-via-mozillas-push-service/)
- [Push notifications overview](https://web.dev/articles/push-notifications-overview)
- [Service Worker API](/en-US/docs/Web/API/Service_Worker_API)
