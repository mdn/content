---
title: "`network.addIntercept` command"
short-title: addIntercept
slug: Web/WebDriver/Reference/BiDi/Modules/network/addIntercept
page-type: webdriver-command
browser-compat: webdriver.bidi.network.addIntercept
sidebar: webdriver
---

The `network.addIntercept` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`network`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network) module adds an [intercept](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#intercepts), a rule the browser uses to block matching requests at specified phases.

## Syntax

```json-nolint
/* With required parameters */
{
  "method": "network.addIntercept",
  "params": {
    "phases": ["beforeRequestSent"]
  }
}

/* With required and optional parameters */
{
  "method": "network.addIntercept",
  "params": {
    "contexts": ["93ee5bd6-d256-4608-a002-9a8995cc0e5f"],
    "phases": ["beforeRequestSent"],
    "urlPatterns": [
      {
        "type": "pattern",
        "pathname": "/api/items"
      }
    ]
  }
}
```

### Parameters

The `params` field contains:

- `contexts` {{optional_inline}}
  - : An array of one or more context ID strings, each identifying a [top-level context](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) whose requests the intercept can match.
    Requests from child contexts of those top-level contexts, such as iframes, can also match.
    Context IDs are returned by commands such as [`browsingContext.getTree`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/getTree).

    If not specified, the intercept can match requests regardless of the context.

- `phases`
  - : An array of one or more strings that specify the phases at which the intercept can block a request.
    Each value can be one of the following:
    - `authRequired`: The browser blocks the request when the server asks for authentication.
      At this point, the browser emits the [`network.authRequired`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/authRequired) event.
    - `beforeRequestSent`: The browser blocks the request before sending it.
      At this point, the browser emits the [`network.beforeRequestSent`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/beforeRequestSent) event.
    - `responseStarted`: The browser blocks the request after receiving the response headers.
      At this point, the browser emits the [`network.responseStarted`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/responseStarted) event.
- `urlPatterns` {{optional_inline}}
  - : An array of objects, each specifying a pattern against which request URLs are compared.
    The intercept matches a request whose URL matches any of the patterns.
    If not specified or if the array is empty, the intercept matches every URL.

    Each object contains a [`type`](#type) field that determines the other fields the object can contain:
    - `hostname` {{optional_inline}}
      - : A string that contains the host name to match, such as `example.com`.
        It can't be empty, contain `/`, `?`, or `#`, or contain `:` outside square brackets, so it can't include a port.
        It can't be specified when [`protocol`](#protocol) is `file`.
        This field applies when the [`type`](#type) field is `pattern`.
    - `pathname` {{optional_inline}}
      - : A string that contains the path to match, such as `/api/items`.
        It can't contain `?` or `#`.
        This field applies when the [`type`](#type) field is `pattern`.
    - `pattern`
      - : A string that contains the URL to match, such as `https://example.com/api/items`.
        It must be an absolute URL.
        A request matches only if its URL has the same protocol, host, port, path, and query.
        This field is required when the [`type`](#type) field is `string`.
    - `port` {{optional_inline}}
      - : A string that contains the port to match, such as `8080`.
        It can contain only digits and can't be empty.
        This field applies when the [`type`](#type) field is `pattern`.
    - `protocol` {{optional_inline}}
      - : A string that contains the URL scheme to match, without the colon, such as `https`.
        It can contain only ASCII letters, digits, `+`, `-`, and `.`, and can't be empty.
        This field applies when the [`type`](#type) field is `pattern`.
    - `search` {{optional_inline}}
      - : A string that contains the query to match, with or without the leading `?`, such as `page=2`.
        It can't contain `#`.
        This field applies when the [`type`](#type) field is `pattern`.
    - `type`
      - : A string that specifies how the pattern is written.
        It can take one of the following values:
        - `pattern`: The pattern is split into the [`hostname`](#hostname), [`pathname`](#pathname), [`port`](#port), [`protocol`](#protocol), and [`search`](#search) fields.
          A request matches if its URL matches every field that is specified: a field that isn't specified matches any value.
        - `string`: The pattern is a URL in the [`pattern`](#pattern) field.

    In every field, the characters `(`, `)`, `*`, `{`, and `}` must be escaped with a backslash (`\`), written as `\\` in JSON.
    There are no wildcards.
    An escaped `*` matches a literal asterisk.
    For example, `"pathname": "/api/items\\*"` matches the path `/api/items*`.

### Return value

The `result` object in the response contains the following field:

- `intercept`
  - : A string that contains the ID of the [intercept](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#intercepts).
    When the browser blocks a request that matches the intercept, the corresponding [network event](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#events) includes this ID in its `intercepts` field.
    Use this ID with the [`network.removeIntercept`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/removeIntercept) command to remove the intercept.

### Errors

- [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument)
  - : Thrown in any of the following cases:
    - A required parameter is missing, or a parameter has an invalid type.
    - `phases` is empty.
    - A value in `phases` is not `authRequired`, `beforeRequestSent`, or `responseStarted`.
    - `contexts` is specified but empty.
    - A context specified in `contexts` is not a top-level context.
    - A URL pattern is invalid, for example a `pattern` that is not an absolute URL, a field that contains an unescaped `(`, `)`, `*`, `{`, or `}`, a `hostname` that includes a port, or a `hostname` with the `file` protocol.
- `no such frame`
  - : No context with an ID specified in `contexts` is found.

## Description

The client adds an intercept to its session to set the criteria the browser uses to match requests.
The browser can block any number of matching requests, at the phases specified for the intercept.
Depending on the phase, the client can resume a blocked request, change the request or its response before resuming it, or fail it.

### Conditions for blocking requests

A request matches the intercept when all of the following are true:

- The request reaches one of the [`phases`](#phases).
- The request URL matches one of the [`urlPatterns`](#urlpatterns).
  If the intercept has no URL patterns defined, any URL can match.
- The request comes from one of the [`contexts`](#contexts) or a child of one of those contexts.
  If the intercept doesn't specify any `contexts`, the request can match regardless of context.

The browser blocks a matching request only if the session is [subscribed](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/subscribe) to receive the event for that phase from the request's context.
For example, to block a request in the `beforeRequestSent` phase, the session must be subscribed to the `network.beforeRequestSent` event.
Adding an intercept doesn't subscribe the session to any event.
Without the subscription, the browser doesn't block the request.

A `string` pattern matches only URLs with the same protocol, host, port, path, and query.
For example, `https://example.com/api/items` doesn't match `https://example.com/api/items?page=2`.
To match a path with any query string, use a URL pattern of type `pattern` without the `search` field.
A pattern that specifies only `pathname` matches that path on any host, as shown in the [second example](#blocking_requests_for_a_path_in_one_tab).

### How to handle blocked requests

When the browser blocks a matching request, the event for that phase has `isBlocked` set to `true`, and its `intercepts` field lists the IDs of the matching intercepts.
The browser doesn't continue the request until the client sends one of the commands for its phase or the session ends.
For example, in the `beforeRequestSent` phase, these commands include [`network.continueRequest`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/continueRequest) and [`network.failRequest`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/failRequest).
See the [Intercepts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network#intercepts) section for the commands that can resume a request in each phase.
If more than one intercept matches, one command resumes the request.

An intercept belongs to the session that adds it.
It stays in effect until it's removed by a [`network.removeIntercept`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/removeIntercept) command or until the session ends.
When the session ends, the browser resumes every request that the session blocked.

## Examples

### Blocking requests for a URL

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection), an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new), and a [subscription](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/subscribe) to [`network.beforeRequestSent`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/beforeRequestSent).

Assume also that a tab is open, showing the page you're testing.
You got its context ID using [`browsingContext.getTree`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/getTree).

Suppose the page loads a list of items from `https://example.com/api/items` with {{domxref("Window/fetch", "fetch()")}}, and you want to hold the request while you check how the page looks before the list arrives.
Send the following message to add an intercept to block requests for that URL before the browser sends them (the [`beforeRequestSent`](#phases) phase):

```json
{
  "id": 1,
  "method": "network.addIntercept",
  "params": {
    "phases": ["beforeRequestSent"],
    "urlPatterns": [
      {
        "type": "string",
        "pattern": "https://example.com/api/items"
      }
    ]
  }
}
```

The browser confirms that it added the intercept and responds with the intercept ID:

```json
{
  "id": 1,
  "type": "success",
  "result": {
    "intercept": "7a721ad7-7a58-4b0c-b4c0-d7d80051cd25"
  }
}
```

With the intercept in place, the browser blocks the page's request for `https://example.com/api/items` and sends a `network.beforeRequestSent` event with `isBlocked` set to `true` and the intercept's ID in `intercepts` (only some of the fields are shown):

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
    "timestamp": 1792059953207
  }
}
```

The page's `fetch()` call doesn't settle while the request is blocked.
When you're ready, send the following message to resume the request without changing it:

```json
{
  "id": 2,
  "method": "network.continueRequest",
  "params": {
    "request": "b9e201af-6475-4bea-a174-51a8290f8087"
  }
}
```

The browser responds with an empty `result` object and sends the request:

```json
{
  "id": 2,
  "type": "success",
  "result": {}
}
```

The `fetch()` call then receives the response.

### Blocking requests for a path in one tab

Use the same connection, session, subscription, and tab as in the first example.
Suppose you want to block requests for `/api/items` from that tab, regardless of the query string.
For example, the new intercept should block requests to `https://example.com/api/items?page=2`, which is a URL that the first example's intercept pattern doesn't match.
Send the following message to add an intercept that blocks those requests only in that tab:

```json
{
  "id": 3,
  "method": "network.addIntercept",
  "params": {
    "contexts": ["93ee5bd6-d256-4608-a002-9a8995cc0e5f"],
    "phases": ["beforeRequestSent"],
    "urlPatterns": [
      {
        "type": "pattern",
        "pathname": "/api/items"
      }
    ]
  }
}
```

The browser confirms that it added the new intercept and responds with the intercept ID:

```json
{
  "id": 3,
  "type": "success",
  "result": {
    "intercept": "ecc57375-44cc-46f8-abfd-f3f1c5489f71"
  }
}
```

When the page requests `https://example.com/api/items?page=2`, the browser blocks the request and sends the following event (only some of the fields are shown):

```json
{
  "type": "event",
  "method": "network.beforeRequestSent",
  "params": {
    "context": "93ee5bd6-d256-4608-a002-9a8995cc0e5f",
    "intercepts": ["ecc57375-44cc-46f8-abfd-f3f1c5489f71"],
    "isBlocked": true,
    "navigation": null,
    "redirectCount": 0,
    "request": {
      "method": "GET",
      "request": "37cf22b4-f399-4450-828d-d54fce56004e",
      "url": "https://example.com/api/items?page=2"
    },
    "timestamp": 1792059954541
  }
}
```

Requests for other paths, such as `https://example.com/api/v2/items`, aren't blocked: their events have `isBlocked` set to `false`.
To let the blocked request continue, send [`network.continueRequest`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/continueRequest) with its request ID, as in the first example.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`network.removeIntercept`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/removeIntercept) command
- [`network.continueRequest`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/continueRequest) command
- [`network.failRequest`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/failRequest) command
- [`network.beforeRequestSent`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/beforeRequestSent) event
- [`session.subscribe`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/subscribe) command
