---
title: "`network` module"
short-title: network
slug: Web/WebDriver/Reference/BiDi/Modules/network
page-type: listing-page
browser-compat: webdriver.bidi.network
sidebar: webdriver
---

The **`network`** module contains commands and events for monitoring and controlling the browser's network requests and responses.

## Requests

In WebDriver BiDi, each network request the browser makes has a request ID.
This includes requests for a page or its subresources, such as stylesheets and scripts, as well as requests made by a script using {{domxref("Window/fetch", "fetch()")}}.
Every event in the `network` module that relates to the request includes this ID in the `request` field of its `request` object.
You can use this ID to match events that belong to the same request.

A request that loads a document into a [context](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#contexts) as part of a navigation has a navigation ID.
This includes the request for a navigation started with [`browsingContext.navigate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/navigate).
This ID matches the navigation ID of the [`browsingContext`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#events) events for the same navigation, such as [`browsingContext.navigationStarted`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/navigationStarted).
Requests for the document's subresources have a `navigation` value of `null`.

## Request lifecycle

To receive the events, subscribe to them with [`session.subscribe`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/subscribe).
As a request goes ahead, the browser sends the following events in order:

1. [`network.beforeRequestSent`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/beforeRequestSent) fires before the browser sends the request over the network or before it handles the request using its cache.
2. [`network.responseStarted`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/responseStarted) fires when the browser has received the response headers.
3. [`network.responseCompleted`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/responseCompleted) fires when the browser has received the whole response body.

If the server asks for authentication, the browser also sends [`network.authRequired`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/authRequired) after `network.responseStarted`.
If the request fails at any point, for example because the host can't be reached or because the page aborts the request while the body is arriving, the browser sends [`network.fetchError`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/fetchError).
This is the last event in the request's lifecycle.

When the server responds with a redirect, the browser sends `network.responseStarted` and `network.responseCompleted` for the redirect response, and then `network.beforeRequestSent` for the new URL.
All the events for the original URL and the new URL have the same request ID, and the `redirectCount` field increases by one with each redirect.

## Intercepts

An intercept is a rule the browser uses to block a matching request or its response at a chosen phase in the [request lifecycle](#request_lifecycle).
Depending on the phase, the client can inspect the blocked request or its response, change it before resuming the request, or fail the request.
Add one with [`network.addIntercept`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/addIntercept), which returns an intercept ID, and remove it with [`network.removeIntercept`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/removeIntercept).

The browser matches requests to an intercept by the configured phases and optionally by URL patterns and the [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) the requests come from.
The browser blocks a matching request only if the session is [subscribed](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/subscribe) to receive the event for that phase from the request's context.
When it does, the event for that phase has `isBlocked` set to `true` and includes the matching intercept IDs in its payload.
The browser then waits until the client sends one of the commands for that phase.

### Intercept phases

A phase is a point in the request lifecycle at which the browser can block a matching request or its response.

The following table lists the events and the commands available for each phase:

| Phase               | When the request is blocked                     | Event                                                                                                     | Commands that resume or end the request                                                                                                                                                                                                                                                                                 |
| ------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `beforeRequestSent` | Before the browser sends the request            | [`network.beforeRequestSent`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/beforeRequestSent) | [`network.continueRequest`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/continueRequest), [`network.failRequest`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/failRequest), [`network.provideResponse`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/provideResponse)             |
| `responseStarted`   | After the browser receives the response headers | [`network.responseStarted`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/responseStarted)     | [`network.continueResponse`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/continueResponse), [`network.failRequest`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/failRequest), [`network.provideResponse`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/provideResponse)           |
| `authRequired`      | When the server asks for authentication         | [`network.authRequired`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/authRequired)           | [`network.continueResponse`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/continueResponse), [`network.continueWithAuth`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/continueWithAuth), [`network.provideResponse`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/provideResponse) |

A command for another phase returns an `invalid argument` error, and the request stays blocked.
A request can be blocked again in a later phase, by the same intercept or by another one.

### Intercept lifetime

Intercepts belong to the session that adds them.
Removing an intercept doesn't release the requests it has already blocked.
When the session ends, the browser resumes every request the session blocked.

## Data collectors

`network` events describe requests and responses, but they don't include their bodies.
To retrieve bodies, add a data collector with [`network.addDataCollector`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/addDataCollector), which makes the browser keep the bodies of requests, responses, or both.
The collector collects bodies of requests from all [contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#contexts), or only from the specified [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) or [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts).
A collector for top-level contexts also collects bodies from their child contexts, such as iframes.
It doesn't collect a body larger than the maximum size that you specify.

The collector doesn't collect the bodies of requests that completed before it was added.
It might not collect the bodies of requests already in progress, so add the collector before the requests start.

To retrieve a body, send [`network.getData`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/getData) with the request ID from a `network` event, such as [`network.responseCompleted`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/responseCompleted), and whether you want the request or the response body.

A collected body stays available until every collector that collected it releases it, unless the browser discards it to make room (see below).
A collector releases a body in any of the following cases:

- You send [`network.disownData`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/disownData), or `network.getData` with the collector's ID and `disown` set to `true`.
- You remove the collector with [`network.removeDataCollector`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/removeDataCollector).
- The session that added the collector ends, for example with [`session.end`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/end). Collectors belong to the session that adds them.

Once no collector keeps a body, the browser deletes it, and `network.getData` returns a `no such network data` error for it.

The browser also limits the total size of the bodies it keeps for all sessions together.
The limit depends on the browser.
When a new body doesn't fit, the browser discards bodies collected earlier until there's room, and `network.getData` returns an `unavailable network data` error for them.

## Commands

- [`network.addDataCollector`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/addDataCollector)
- [`network.addIntercept`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/addIntercept)
- [`network.continueRequest`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/continueRequest)
- [`network.disownData`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/disownData)
- [`network.failRequest`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/failRequest)
- [`network.getData`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/getData)
- [`network.removeDataCollector`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/removeDataCollector)
- [`network.removeIntercept`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/removeIntercept)
- [`network.setCacheBehavior`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/setCacheBehavior)
- [`network.setExtraHeaders`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/setExtraHeaders)

## Events

- [`network.beforeRequestSent`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/beforeRequestSent)
- [`network.fetchError`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/fetchError)
- [`network.responseCompleted`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/responseCompleted)
- [`network.responseStarted`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/responseStarted)

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
