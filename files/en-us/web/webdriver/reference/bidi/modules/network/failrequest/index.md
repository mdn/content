---
title: "`network.failRequest` command"
short-title: failRequest
slug: Web/WebDriver/Reference/BiDi/Modules/network/failRequest
page-type: webdriver-command
browser-compat: webdriver.bidi.network.failRequest
sidebar: webdriver
---

The `network.failRequest` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`network`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network) module causes a network error for a request that the browser blocked because it matched an [intercept](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#intercepts).

## Syntax

```json-nolint
{
  "method": "network.failRequest",
  "params": {
    "request": "b9e201af-6475-4bea-a174-51a8290f8087"
  }
}
```

### Parameters

The `params` field contains:

- `request`
  - : A string that contains the ID of the blocked [request](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#requests).
    Request IDs are in the `request` field of the `request` object in [`network`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#events) events, such as [`network.beforeRequestSent`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/beforeRequestSent).

### Return value

The `result` field in the response is an empty object (`{}`).

### Errors

- [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument)
  - : Thrown in any of the following cases:
    - A required parameter is missing or has an invalid type.
    - The request is blocked in the `authRequired` phase.
- `no such request`
  - : No blocked request with the ID specified in `request` is found in the session, for example because the request was already resumed.

## Description

The `network.failRequest` command ends a request blocked in the `beforeRequestSent` or `responseStarted` [phase](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#intercept_phases).
A request blocked in the `authRequired` phase can't be failed: the command returns an `invalid argument` error, and the request stays blocked.
To go on without providing credentials, use [`network.continueWithAuth`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/continueWithAuth) with the `cancel` action, which gives the page the server's response, such as a `401` status.

The command causes the browser to fail the request with a network error.
Whatever made the request gets a network error: for example, a {{domxref("Window/fetch", "fetch()")}} call rejects with a {{jsxref("TypeError")}}.
A request failed in the `beforeRequestSent` phase never reaches the server.
In the `responseStarted` phase, the server has already responded, and the browser discards the response.

If the client is subscribed to receive [`network.fetchError`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/fetchError) for the request, it also receives the event when `network.failRequest` fails the request.

## Examples

### Failing a request before it's sent

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection), an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new), and a [subscription](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/subscribe) to [`network.beforeRequestSent`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/beforeRequestSent), [`network.fetchError`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/fetchError), and [`network.responseStarted`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/responseStarted).

Assume also that you added two intercepts using [`network.addIntercept`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/addIntercept), which returned their intercept IDs.
The browser uses the first intercept to block requests for `https://example.com/api/items` in the `beforeRequestSent` phase.
It uses the second intercept (as shown in the next example) to block requests for `https://example.com/api/cart` in the `responseStarted` phase.

Suppose you want to check how the page handles a list of items that fails to load.
When the page requests the list from `https://example.com/api/items` with `fetch()`, the browser blocks the request and sends the following event (only some of the fields are shown):

```json
{
  "type": "event",
  "method": "network.beforeRequestSent",
  "params": {
    "context": "93ee5bd6-d256-4608-a002-9a8995cc0e5f",
    "intercepts": ["7a721ad7-7a58-4b0c-b4c0-d7d80051cd25"],
    "isBlocked": true,
    "navigation": null,
    "redirectCount": 0,
    "request": {
      "method": "GET",
      "request": "b9e201af-6475-4bea-a174-51a8290f8087",
      "url": "https://example.com/api/items"
    },
    "timestamp": 1792058890156
  }
}
```

Send the following message to fail the request, using the request ID from the `network.beforeRequestSent` event:

```json
{
  "id": 1,
  "method": "network.failRequest",
  "params": {
    "request": "b9e201af-6475-4bea-a174-51a8290f8087"
  }
}
```

The browser responds with an empty `result` object:

```json
{
  "id": 1,
  "type": "success",
  "result": {}
}
```

The browser fails the request before sending it.
It sends a `network.fetchError` event for the request, which can arrive before or after the response to the `network.failRequest` command (only some of the fields are shown):

```json
{
  "type": "event",
  "method": "network.fetchError",
  "params": {
    "context": "93ee5bd6-d256-4608-a002-9a8995cc0e5f",
    "errorText": "NS_ERROR_ABORT",
    "isBlocked": false,
    "navigation": null,
    "redirectCount": 0,
    "request": {
      "method": "GET",
      "request": "b9e201af-6475-4bea-a174-51a8290f8087",
      "url": "https://example.com/api/items"
    },
    "timestamp": 1792058890157
  }
}
```

In the page, the `fetch()` call for `/api/items` rejects with a `TypeError`.

### Failing a request after the response started

Using the same connection, session, subscriptions, and second intercept as in the first example, suppose the page requests the cart with `fetch()`, and the server responds.
When the response headers arrive, the browser blocks the request and sends the following event (only some of the fields are shown):

```json
{
  "type": "event",
  "method": "network.responseStarted",
  "params": {
    "context": "93ee5bd6-d256-4608-a002-9a8995cc0e5f",
    "intercepts": ["ecc57375-44cc-46f8-abfd-f3f1c5489f71"],
    "isBlocked": true,
    "navigation": null,
    "redirectCount": 0,
    "request": {
      "method": "GET",
      "request": "37cf22b4-f399-4450-828d-d54fce56004e",
      "url": "https://example.com/api/cart"
    },
    "response": {
      "status": 200,
      "statusText": "OK",
      "url": "https://example.com/api/cart"
    },
    "timestamp": 1792058890161
  }
}
```

Even though the server has responded, you can fail the request.
Send the following message, using the request ID from the `network.responseStarted` event:

```json
{
  "id": 2,
  "method": "network.failRequest",
  "params": {
    "request": "37cf22b4-f399-4450-828d-d54fce56004e"
  }
}
```

The browser confirms that the command succeeded and responds with an empty `result` object.
It discards the server's response and sends a [`network.fetchError`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/fetchError) event for the request.
The page's `fetch()` call for `/api/cart` rejects with a `TypeError`, as in the first example.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`network.addIntercept`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/addIntercept) command
- [`network.continueRequest`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/continueRequest) command
- [`network.fetchError`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/fetchError) event
