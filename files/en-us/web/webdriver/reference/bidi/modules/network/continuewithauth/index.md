---
title: "`network.continueWithAuth` command"
short-title: continueWithAuth
slug: Web/WebDriver/Reference/BiDi/Modules/network/continueWithAuth
page-type: webdriver-command
browser-compat: webdriver.bidi.network.continueWithAuth
sidebar: webdriver
---

The `network.continueWithAuth` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`network`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network) module resumes a request that matched an [intercept](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#intercepts) and that the browser blocked when the server asked for authentication.
The client can provide credentials, continue the request without them, or let the browser handle the challenge itself.

## Syntax

```json-nolint
/* With required parameters */
{
  "method": "network.continueWithAuth",
  "params": {
    "action": "cancel",
    "request": "b9e201af-6475-4bea-a174-51a8290f8087"
  }
}

/* With required and optional parameters */
{
  "method": "network.continueWithAuth",
  "params": {
    "action": "provideCredentials",
    "credentials": {
      "password": "secret",
      "type": "password",
      "username": "admin"
    },
    "request": "b9e201af-6475-4bea-a174-51a8290f8087"
  }
}
```

### Parameters

The `params` field contains:

- `action`
  - : A string that specifies how the browser answers the authentication challenge.
    It can take one of the following values:
    - `cancel`: The browser doesn't send credentials, and the request goes on with the server's response, such as a response with the `401` status.
    - `default`: The browser doesn't use credentials from the client and handles the challenge itself, for example by asking the person using the browser for credentials.
    - `provideCredentials`: The browser sends the request again with the credentials specified in the [`credentials`](#credentials) field.
- `credentials` {{optional_inline}}
  - : An object that specifies the credentials to send.
    It is required when the [`action`](#action) field is `provideCredentials`.
    It contains the following fields:
    - `password`
      - : A string that contains the password.
    - `type`
      - : A string that specifies the type of credentials.
        It must be `password`.
    - `username`
      - : A string that contains the username.
- `request`
  - : A string that contains the ID of the blocked [request](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#requests).
    Request IDs are in the `request` field of the `request` object in [`network`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#events) events, such as [`network.authRequired`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/authRequired).

### Return value

The `result` field in the response is an empty object (`{}`).

### Errors

- [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument)
  - : Thrown in any of the following cases:
    - A required parameter is missing, or a parameter has an invalid type.
    - `action` is not `cancel`, `default`, or `provideCredentials`.
    - `action` is `provideCredentials` and `credentials` is missing.
    - The `type` field in the `credentials` object is not `password`.
    - The request is blocked in a phase other than `authRequired`.
- `no such request`
  - : No blocked request with the ID specified in `request` is found in the session, for example because the request was already resumed.

## Description

Use `network.continueWithAuth` for a request blocked in the `authRequired` [phase](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#intercept_phases), which is when its `network.authRequired` event has `isBlocked` set to `true`.
For a request blocked in another phase, the command returns an `invalid argument` error.
With this or any other `invalid argument` error, the request stays blocked and unchanged.

In the `authRequired` phase, you can also provide credentials with [`network.continueResponse`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/continueResponse).
For the other commands that resume a request in this phase, see [Authentication](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#authentication).

With `provideCredentials`, the browser sends the request again with the credentials.
If the server rejects them and asks again, you receive another `network.authRequired` event with the same request ID.
The browser blocks the request again until you answer it.

With `cancel`, the request completes with the server's response.
The page receives the response that asked for authentication, such as a `401` status and its body.

## Examples

### Providing credentials

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection), an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new), and a [subscription](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/subscribe) to [`network.authRequired`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/authRequired).

Assume also that you added an intercept for the `authRequired` phase using [`network.addIntercept`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/addIntercept).
The intercept matches requests for `https://example.com/admin/` and `https://example.com/api/admin/stats`.

You then navigated a tab to `https://example.com/admin/` using [`browsingContext.navigate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/navigate).
The server asked for a username and password for the realm `Shop admin`.
The browser blocked the request and sent a `network.authRequired` event.

Send the following message to continue the request with a username and password, using the request ID from the `network.authRequired` event:

```json
{
  "id": 2,
  "method": "network.continueWithAuth",
  "params": {
    "action": "provideCredentials",
    "credentials": {
      "password": "secret",
      "type": "password",
      "username": "admin"
    },
    "request": "b9e201af-6475-4bea-a174-51a8290f8087"
  }
}
```

The browser responds with an empty `result` object:

```json
{
  "id": 2,
  "type": "success",
  "result": {}
}
```

The browser sends the request again with the credentials, and the tab loads the admin page.
The response to `browsingContext.navigate` arrives once the request continues.

### Going on without credentials

Use the same connection, session, subscription, and intercept as in the first example.
Suppose you want to check how the page handles a request that isn't authorized.

The page called `fetch("/api/admin/stats")`, and the server asked for credentials for another realm, `Shop API`.
The browser blocked the request and sent a `network.authRequired` event.

Send the following message to continue the request without credentials, using the request ID from the `network.authRequired` event:

```json
{
  "id": 3,
  "method": "network.continueWithAuth",
  "params": {
    "action": "cancel",
    "request": "37cf22b4-f399-4450-828d-d54fce56004e"
  }
}
```

The browser responds with an empty `result` object:

```json
{
  "id": 3,
  "type": "success",
  "result": {}
}
```

The page's `fetch()` call for `/api/admin/stats` receives the server's response, with the `401` status and the body `Unauthorized`.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`network.authRequired`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/authRequired) event
- [`network.addIntercept`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/addIntercept) command
- [`network.continueResponse`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/continueResponse) command
- [HTTP authentication](/en-US/docs/Web/HTTP/Guides/Authentication) guide
