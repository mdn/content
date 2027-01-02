---
title: Back/forward cache (bfcache)
slug: Web/Performance/Guides/bfcache
page-type: guide
sidebar: performancesidebar
---

The **back/forward cache** (**bfcache**) is a browser optimization that may store a complete snapshot of a page in memory when a user navigates away from it. If the user later returns to the page through their session history, for example by pressing the browser's Back button, the browser can restore the snapshot instead of loading the page again. This makes returning to the page feel nearly instant.

This guide explains how the bfcache works, how it differs from the HTTP cache, what can prevent a page from being stored in it, and how to design pages that work well with it.

## Session history and the bfcache

Each browser tab has a _session history_: the list of pages the user has visited in that tab. Moving to an entry that is already in this list is called _history traversal_. It happens when:

- The user presses the browser's Back or Forward button, or uses an equivalent gesture or keyboard shortcut.
- A script calls {{domxref("History.back()")}}, {{domxref("History.forward()")}}, or {{domxref("History.go()")}}.
- A script calls {{domxref("Navigation.back()")}}, {{domxref("Navigation.forward()")}}, or {{domxref("Navigation.traverseTo()")}}.

The bfcache is only used for history traversal between documents. Following a link, submitting a form, entering a URL, or reloading the page doesn't use the bfcache, even if the destination is a page that the user has visited before.

## How the bfcache works

When a user navigates away from a page, the browser may store the entire page state in memory, including:

- The full DOM tree
- The JavaScript heap
- Pending timers, promises, and other tasks, which are paused
- Loaded resources (images, stylesheets, scripts)

When the user returns to the page through history traversal, the browser restores this snapshot if it is available. Paused tasks resume, the scroll position is preserved, and form inputs retain their values. No network requests are necessary to reconstruct the page.

To find out whether a page may be stored in the bfcache, or was restored from it, examine the {{domxref("PageTransitionEvent/persisted", "persisted")}} property of the {{domxref("PageTransitionEvent")}} object that is passed into the {{domxref("Window/pagehide_event", "pagehide")}} or {{domxref("Window/pageshow_event", "pageshow")}} event handler, respectively:

```js
window.addEventListener("pagehide", (event) => {
  if (event.persisted) {
    console.log("The page may be stored in the bfcache");
  }
});

window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    console.log("The page was restored from the bfcache");
  }
});
```

Even if a page is stored in the bfcache, it won't always be restored from there: browsers may evict the page after a certain time, or once a certain number of pages have been stored, or for other browser-specific reasons.

## The bfcache versus the HTTP cache

Both the bfcache and the [HTTP cache](/en-US/docs/Web/HTTP/Guides/Caching) make it faster to load content that was accessed recently, but they work at different levels. The HTTP cache stores individual responses, which can be reused by any request for the same resource, and the browser still has to parse and render the page. The bfcache stores a whole page that has already been rendered, and is only used for history traversal.

For developers, the most important difference is validation. You can use response headers such as {{httpheader("Cache-Control")}} and {{httpheader("ETag")}} to control how long a response in the HTTP cache can be reused, and when it must be revalidated with the server. Most of these controls don't apply to the bfcache.

[RFC 9111 Section 6](https://httpwg.org/specs/rfc9111.html#history.lists) makes this distinction explicit: HTTP cache directives do not necessarily apply to history mechanisms like the bfcache. A history mechanism can display a previous representation even if it has expired according to HTTP cache rules. For example, sending a `Cache-Control: no-cache` response header will not prevent the browser from using the bfcache for the page.

However, some browsers may treat the [`Cache-Control: no-store`](/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control#no-store) directive as a signal to exclude the page from the bfcache. See the [`no-store`](#cache-control_no-store) section later in this article.

### Stale content after restoration

Because the bfcache restores a snapshot without revalidation, the page may show outdated content. For example, if a user adds an item to a shopping cart on page B and then presses the Back button to return to page A (the product listing), the cart count in page A's header might be stale.

To handle this, listen for the `pageshow` event and update stale data when the page is restored from the bfcache:

```js
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    // Page was restored from the bfcache: refresh dynamic content
    updateCartCount();
  }
});
```

Note that restoring pages from the bfcache can also affect analytics: if a page is frequently restored from the bfcache rather than reloaded, pageview counts may drop because the initial page load event does not fire again. Some analytics providers handle this automatically, but others require you to send a new pageview in the `pageshow` handler, as shown above.

## What blocks the bfcache

In this section we'll describe some of the criteria browsers use to exclude pages from the bfcache.

### `Cache-Control: no-store`

The `Cache-Control: no-store` response header is intended for sensitive content that should not be stored in any cache, such as pages that show a logged-in user's personal or financial details. Because of this, most browsers don't store pages served with `no-store` in the bfcache.

For example, suppose a user checks their bank account on a shared computer, logs out, and leaves the tab open. If the account page could be restored from the bfcache, the next person to use the computer could press the Back button and see the account details, even though the user has logged out.

If your page does not contain sensitive content, prefer `Cache-Control: no-cache`, which forces the HTTP cache to revalidate the response but doesn't block the bfcache.

> [!NOTE]
> Chrome [allows `no-store` pages to use the bfcache in limited cases](https://developer.chrome.com/docs/web-platform/bfcache-ccns), but many sites do not meet those criteria and other browsers do not behave in the same way, so you should only use `no-store` for content that is genuinely sensitive.
>
> In Chrome, a `no-store` page is not stored in the bfcache if it makes a {{domxref("Window/fetch", "fetch()")}} or {{domxref("XMLHttpRequest")}} request whose response is served with `Cache-Control: no-store`, because Chrome [treats such responses as potentially sensitive](https://developer.chrome.com/docs/web-platform/bfcache-ccns#sensitive_data). Such requests often come from third-party scripts, so review whether they need `no-store`.

### `unload` event listeners

In some browsers, pages that register an [`unload`](/en-US/docs/Web/API/Window/unload_event) handler are not stored in the bfcache:

- Firefox does not store these pages, except on iOS, where it behaves like Safari.
- Safari and Chrome can store these pages, but do not run the listener. Chrome has [deprecated the `unload` event](https://developer.chrome.com/docs/web-platform/deprecating-unload), and sites can opt out of this behavior using the [`unload`](/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy/unload) directive of the {{httpheader("Permissions-Policy")}} header.

Use the `pagehide` event instead of `unload`. It fires whenever the user navigates away from the page, whether or not the page is going to be stored in the bfcache, and listening for it does not block the bfcache:

```js
window.addEventListener("pagehide", (event) => {
  // Clean up before the user leaves the page
});
```

### Open connections

Pages with active connections may be excluded from the bfcache. This includes:

- Open [IndexedDB](/en-US/docs/Web/API/IndexedDB_API) connections
- Open {{domxref("WebSocket")}} or [WebRTC](/en-US/docs/Web/API/WebRTC_API) connections (Chrome and Safari do not block the bfcache for open WebSockets, but other browsers do)
- In-progress `fetch()` or `XMLHttpRequest` requests

To avoid blocking the bfcache, close connections in the `pagehide` event. If the page is restored from the bfcache, open them again in the `pageshow` event.

Don't rely on `pageshow` to open the connection when the page first loads, because it only fires after the {{domxref("Window/load_event", "load")}} event. Instead, open the connection as you normally would, and check `event.persisted` so that the `pageshow` handler only runs when the page is restored:

```js
let socket = null;

function connect() {
  socket = new WebSocket("wss://example.com/socket");
  socket.addEventListener("message", (event) => {
    console.log(event.data);
  });
}

// Open the connection when the page first loads
connect();

// Close the connection when the user leaves the page
window.addEventListener("pagehide", () => {
  socket.close();
});

// Open a new connection if the page is restored from the bfcache
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    connect();
  }
});
```

### Other blocking conditions

Browsers may also exclude pages in other situations, for example if there is a pending permission prompt, or because of the activity of some browser extensions. The exact conditions vary by browser and version. See [Blocking reasons](/en-US/docs/Web/API/Performance_API/Monitoring_bfcache_blocking_reasons#blocking_reasons) for a list of reasons that browsers can report.

### A note on `beforeunload`

Listening for the {{domxref("Window/beforeunload_event", "beforeunload")}} event does not block the bfcache in modern browsers, but it did in some older versions. It's still best to add the listener only while it is needed, such as when the user has unsaved changes, and to remove it afterwards:

```js
function onBeforeUnload(event) {
  event.preventDefault();
}

// Call this when the user makes a change
function onUnsavedChanges() {
  window.addEventListener("beforeunload", onBeforeUnload);
}

// Call this when the changes have been saved
function onChangesSaved() {
  window.removeEventListener("beforeunload", onBeforeUnload);
}
```

## Monitoring bfcache usage

As described in [How the bfcache works](#how_the_bfcache_works), the `persisted` property of the `pageshow` event tells you whether a page was restored from the bfcache.

In [browsers that support it](/en-US/docs/Web/API/PerformanceNavigationTiming/notRestoredReasons#browser_compatibility), use the {{domxref("PerformanceNavigationTiming/notRestoredReasons", "notRestoredReasons")}} property of the {{domxref("PerformanceNavigationTiming")}} interface to find out why a page was not restored from the bfcache. In a `pageshow` event handler:

```js
window.addEventListener("pageshow", (event) => {
  if (!event.persisted) {
    const entry = performance.getEntriesByType("navigation")[0];
    console.log("Not restored reasons:", entry.notRestoredReasons);
  }
});
```

See also [Monitoring bfcache blocking reasons](/en-US/docs/Web/API/Performance_API/Monitoring_bfcache_blocking_reasons).

You can also test whether a page can be restored from the bfcache using the **Back/forward cache** section of the **Application** panel in Chrome DevTools.

## Best practice summary

To make the best use of the bfcache and handle restorations correctly:

- **Replace `unload` with `pagehide`**: Both events are unreliable (especially on mobile) but only `unload` can block the bfcache.
- **Only use `Cache-Control: no-store` for sensitive content**: For other pages, use `no-cache` instead or even a short caching period.
- **Update stale content in `pageshow`**: Check `event.persisted` and refresh any data that may have changed.
- **Close and reopen connections**: Tear down IndexedDB, WebSocket, and other connections in `pagehide`; re-establish them in `pageshow` if `event.persisted` is `true`.
- **Avoid `beforeunload` unless needed**: Only add `beforeunload` conditionally (e.g., when the user has unsaved changes), and remove it when it's no longer needed.

## See also

- {{Glossary("bfcache")}} glossary entry
- {{domxref("Window/pageshow_event", "pageshow")}} event
- {{domxref("Window/pagehide_event", "pagehide")}} event
- [HTTP caching](/en-US/docs/Web/HTTP/Guides/Caching)
- [Monitoring bfcache blocking reasons](/en-US/docs/Web/API/Performance_API/Monitoring_bfcache_blocking_reasons)
- [Back and forward cache](https://web.dev/articles/bfcache) on web.dev
- [RFC 9111 Section 6: Relationship to Applications and Other Caches](https://httpwg.org/specs/rfc9111.html#history.lists)
