---
title: "`emulation.setUserAgentOverride` command"
short-title: setUserAgentOverride
slug: Web/WebDriver/Reference/BiDi/Modules/emulation/setUserAgentOverride
page-type: webdriver-command
browser-compat: webdriver.bidi.emulation.setUserAgentOverride
sidebar: webdriver
---

The `emulation.setUserAgentOverride` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`emulation`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation) module overrides the user agent string for the specified [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) or [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts) or for the entire session.

## Syntax

```json-nolint
/* With required parameters */
{
  "method": "emulation.setUserAgentOverride",
  "params": {
    "userAgent": "ExampleBrowser/1.0"
  }
}

/* With required parameters and `contexts` */
{
  "method": "emulation.setUserAgentOverride",
  "params": {
    "contexts": [
      "5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"
    ],
    "userAgent": "ExampleBrowser/1.0"
  }
}

/* With required parameters and `userContexts` */
{
  "method": "emulation.setUserAgentOverride",
  "params": {
    "userAgent": "ExampleBrowser/1.0",
    "userContexts": [
      "a812d4d0-8c8f-4c78-9de1-3e5c5b3b3c3c"
    ]
  }
}
```

### Parameters

The `params` field contains:

- `contexts` {{optional_inline}}
  - : An array of one or more strings that contains the IDs of the [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) to affect.
    Context IDs are returned by commands such as [`browsingContext.getTree`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/getTree).
    This field cannot be used if [`userContexts`](#usercontexts) is also specified.
- `userAgent`
  - : A string that specifies the user agent string to report.
    Set this field to `null` to clear the override at the specified scope.
- `userContexts` {{optional_inline}}
  - : An array of one or more strings that contains the IDs of the [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts) to affect.
    User context IDs are returned by commands such as [`browser.createUserContext`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser/createUserContext) or [`browser.getUserContexts`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser/getUserContexts).
    This field cannot be used if [`contexts`](#contexts) is also specified.

If neither `contexts` nor `userContexts` is specified, the command applies to the entire session.

### Return value

The `result` field in the response is an empty object (`{}`).

### Errors

- [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument)
  - : Thrown in any of the following cases:
    - A required parameter is missing, or a parameter has an invalid type or value.
    - Both `contexts` and `userContexts` are specified.
    - `contexts` or `userContexts` is an empty array.
    - A context specified in `contexts` is not a top-level context.
- `no such frame`
  - : No context with an ID specified in `contexts` is found.
- `no such user context`
  - : No user context with an ID specified in `userContexts` is found.

## Description

The `emulation.setUserAgentOverride` command changes the user agent string the browser sends in the [`User-Agent`](/en-US/docs/Web/HTTP/Reference/Headers/User-Agent) request header and exposes through {{domxref("Navigator.userAgent")}}.

Use this command to test how a server responds to a different user agent string.
Set the override before navigating so the page request sends the new string.

An override for a top-level context takes precedence over an override for its user context.
A user context override takes precedence over a session-wide override.

When you clear a tab's override, the tab uses its user context's override if one is set.
If the user context has no override, the tab uses the session-wide override if one is set.
If no override applies, the tab uses the browser's default user agent string.

## Examples

### Overriding a tab's user agent string

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection) and an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new).

Suppose you want to check the user agent string sent when a tab requests a page as a mobile browser.
Open a tab using [`browsingContext.create`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/create), which returns its context ID in the `context` field.

Send the following message to configure the tab to report a Firefox for Android user agent string.

```json
{
  "id": 11,
  "method": "emulation.setUserAgentOverride",
  "params": {
    "contexts": ["5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"],
    "userAgent": "Mozilla/5.0 (Android 14; Mobile; rv:145.0) Gecko/145.0 Firefox/145.0"
  }
}
```

The browser responds with an empty `result` object.

```json
{
  "id": 11,
  "type": "success",
  "result": {}
}
```

After the command succeeds, use [`browsingContext.navigate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/navigate) with `wait` set to `"complete"` to load a page from a server that displays the request's `User-Agent` header in the page.
Check that the displayed string matches the override.
Then use [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) to read `navigator.userAgent` in the same page and check that it matches too.

To clear the override, send the command again with [`userAgent`](#useragent) set to `null` and the same [`contexts`](#contexts) array.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`network.beforeRequestSent`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/beforeRequestSent) event
- [`User-Agent`](/en-US/docs/Web/HTTP/Reference/Headers/User-Agent) HTTP header
