---
title: "NotRestoredReasonDetails: reason property"
short-title: reason
slug: Web/API/NotRestoredReasonDetails/reason
page-type: web-api-instance-property
status:
  - experimental
browser-compat: api.NotRestoredReasonDetails.reason
---

{{APIRef("Performance API")}}{{SeeCompatTable}}

The **`reason`** read-only property of the
{{domxref("NotRestoredReasonDetails")}} interface returns a string describing a reason that the page was blocked from using the back/forward cache ({{Glossary("bfcache")}}).

## Value

A string.

There are many different reasons why blocking could occur, and browsers can choose to implement their own specific reasons for blocking, based on how they operate. Developers should avoid depending on specific wording for reasons and be prepared to handle new reasons being added and deleted.

The initial values listed in the specification are:

- `"fetch"`
  - : While unloading, a fetch initiated by the current document (e.g., via {{domxref("Window/fetch", "fetch()")}}) was canceled while ongoing. As a result, the page was not in a stable state that could be stored in the bfcache.
- `"lock"`
  - : While unloading, held locks and lock requests were terminated, so the page was not in a stable state that could be stored in the bfcache.
- `"masked"`
  - : The exact reason is hidden for privacy purposes. This value can mean one of the following:
    - The current document has children contained in a cross-origin {{htmlelement("iframe")}}, and they prevented storage in the bfcache.
    - The current Document could not be stored in the bfcache for user agent-specific reasons.
- `"navigation-failure"`
  - : The original navigation that created the current document errored, and storing the resulting error document in the bfcache was prevented.
- `"parser-aborted"`
  - : The current document never finished its initial HTML parsing, and storing the unfinished document in the bfcache was prevented.
- `"websocket"` {{experimental_inline}}
  - : While unloading, an open [WebSocket](/en-US/docs/Web/API/WebSockets_API) connect was shut down, so the page was not in a stable state that could be stored in the bfcache.

In addition, the specification lists the following user agent-specific blocking reasons. Browsers may choose to report these instead of `"masked"`:

- `"audio-capture"`
  - : The document requested audio capture permission by calling {{domxref("MediaDevices.getUserMedia()")}} with audio.
- `"background-work"`
  - : The document requested background work by calling {{domxref("SyncManager.register()")}}, {{domxref("PeriodicSyncManager.register()")}}, or {{domxref("BackgroundFetchManager.fetch()")}}.
- `"broadcastchannel-message"`
  - : While the page was stored in the bfcache, a {{domxref("BroadcastChannel")}} connection on the page received a message and a `message` event was fired.
- `"idbversionchangeevent"`
  - : The document had a pending {{domxref("IDBVersionChangeEvent")}} while unloading.
- `"idledetector"`
  - : The document had an active {{domxref("IdleDetector")}} while unloading.
- `"keyboardlock"`
  - : While unloading, keyboard lock was still active because {{domxref("Keyboard.lock()")}} was called.
- `"mediastream"`
  - : A {{domxref("MediaStreamTrack")}} was in the `live` state while unloading.
- `"midi"`
  - : The document requested MIDI permission by calling {{domxref("Navigator.requestMIDIAccess()")}}.
- `"modals"`
  - : User prompts were shown while unloading.
- `"navigating"`
  - : While unloading, loading was still ongoing, so the document was not in a state that could be stored in the bfcache.
- `"navigation-canceled"`
  - : The navigation request was canceled by calling {{domxref("Window.stop()")}}, so the page was not in a state that could be stored in the bfcache.
- `"non-trivial-browsing-context-group"`
  - : The browsing context group of the document had more than one top-level browsing context.
- `"otpcredential"`
  - : The document created an {{domxref("OTPCredential")}}.
- `"outstanding-network-request"`
  - : While unloading, the document had outstanding network requests, so it was not in a state that could be stored in the bfcache.
- `"paymentrequest"`
  - : The document had an active {{domxref("PaymentRequest")}} while unloading.
- `"pictureinpicturewindow"`
  - : The document had an active {{domxref("PictureInPictureWindow")}} while unloading.
- `"plugins"`
  - : The document contained plugins.
- `"request-method-not-get"`
  - : The document was created from an HTTP request whose method was not {{httpmethod("GET")}}.
- `"response-auth-required"`
  - : The document was created from an HTTP response that required HTTP authentication.
- `"response-cache-control-no-cache"`
  - : The document was created from an HTTP response whose {{httpheader("Cache-Control")}} header included the `no-cache` directive.
- `"response-cache-control-no-store"`
  - : The document was created from an HTTP response whose {{httpheader("Cache-Control")}} header included the `no-store` directive.
- `"response-keep-alive"`
  - : The document was created from an HTTP response that contained a {{httpheader("Keep-Alive")}} header.
- `"response-scheme-not-http-or-https"`
  - : The document was created from a response whose URL's scheme was not `http` or `https`.
- `"response-status-not-ok"`
  - : The document was created from an HTTP response whose status was not in the range 200–299.
- `"rtc"`
  - : While unloading, an {{domxref("RTCPeerConnection")}} or {{domxref("RTCDataChannel")}} was shut down, so the page was not in a state that could be stored in the bfcache.
- `"rtc-used-with-cache-control-no-store"`
  - : The document was created from an HTTP response whose {{httpheader("Cache-Control")}} header included the `no-store` directive, and it created an {{domxref("RTCPeerConnection")}} or {{domxref("RTCDataChannel")}}, which might be used to receive sensitive information.
- `"sensors"`
  - : The document requested sensor access.
- `"serviceworker-added"`
  - : The document started to be controlled by a {{domxref("ServiceWorker")}} while the page was in the bfcache.
- `"serviceworker-claimed"`
  - : The document's active service worker was claimed while the page was in the bfcache.
- `"serviceworker-postmessage"`
  - : The document's active service worker received a message while the page was in the bfcache.
- `"serviceworker-version-activated"`
  - : A new version of the document's active service worker was activated while the page was in the bfcache.
- `"serviceworker-unregistered"`
  - : The registration of the document's active service worker was unregistered while the page was in the bfcache.
- `"sharedworker"`
  - : The document was an owner of a {{domxref("SharedWorkerGlobalScope")}}. Browsers that support the bfcache for documents using shared workers can report the more specific `"sharedworker-message"` or `"sharedworker-with-no-active-client"` reasons instead.
- `"sharedworker-message"`
  - : While the page was stored in the bfcache, it received a message from a {{domxref("SharedWorkerGlobalScope")}} that the document is an owner of.
- `"sharedworker-with-no-active-client"`
  - : The document was an owner of a {{domxref("SharedWorkerGlobalScope")}} that is not actively needed.
- `"smartcardconnection"`
  - : The document had an active `SmartCardConnection` while unloading.
- `"speechrecognition"`
  - : The document had an active {{domxref("SpeechRecognition")}} while unloading.
- `"storageaccess"`
  - : The document requested storage access permission by using the [Storage Access API](/en-US/docs/Web/API/Storage_Access_API).
- `"unload-listener"`
  - : The document registered an event listener for the [`unload`](/en-US/docs/Web/API/Window/unload_event) event, which prevents bfcache usage. This serves as a useful warning, as `unload` is deprecated. See [usage notes](/en-US/docs/Web/API/Window/unload_event#usage_notes) for more information.
- `"video-capture"`
  - : The document requested video capture permission by calling {{domxref("MediaDevices.getUserMedia()")}} with video.
- `"webhid"`
  - : The document called {{domxref("HID.requestDevice()")}}.
- `"webshare"`
  - : The document called {{domxref("Navigator.share()")}}.
- `"websocket-used-with-cache-control-no-store"`
  - : The document was created from an HTTP response whose {{httpheader("Cache-Control")}} header included the `no-store` directive, and it created a {{domxref("WebSocket")}} connection, which might be used to receive sensitive information.
- `"webtransport"`
  - : While unloading, an open {{domxref("WebTransport")}} connection was shut down, so the page was not in a state that could be stored in the bfcache.
- `"webtransport-used-with-cache-control-no-store"`
  - : The document was created from an HTTP response whose {{httpheader("Cache-Control")}} header included the `no-store` directive, and it created a {{domxref("WebTransport")}} connection, which might be used to receive sensitive information.
- `"webxrdevice"`
  - : The document created an {{domxref("XRSystem")}}.

Browsers may also report other reasons that are not listed in the specification. For example, Chromium-based browsers may report:

- `"related-active-contents"`
  - : The page was opened from another page that still has a reference to this page, for example using "duplicate tab" functionality.

## Examples

See [Monitoring bfcache blocking reasons](/en-US/docs/Web/API/Performance_API/Monitoring_bfcache_blocking_reasons) for examples.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Monitoring bfcache blocking reasons](/en-US/docs/Web/API/Performance_API/Monitoring_bfcache_blocking_reasons)
- {{domxref("PerformanceNavigationTiming.notRestoredReasons")}}
