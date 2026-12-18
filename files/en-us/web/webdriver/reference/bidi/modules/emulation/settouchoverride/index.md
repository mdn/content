---
title: "`emulation.setTouchOverride` command"
short-title: setTouchOverride
slug: Web/WebDriver/Reference/BiDi/Modules/emulation/setTouchOverride
page-type: webdriver-command
browser-compat: webdriver.bidi.emulation.setTouchOverride
spec-urls: https://w3c.github.io/webdriver-bidi/#command-emulation-setTouchOverride
sidebar: webdriver
---

{{SeeCompatTable}}

The `emulation.setTouchOverride` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`emulation`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation) module overrides the maximum number of touch points the browser reports it can track at the same time for the specified [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) or [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts), or for the entire session.

## Syntax

```json-nolint
/* With required parameters */
{
  "method": "emulation.setTouchOverride",
  "params": {
    "maxTouchPoints": 5
  }
}

/* With required parameters and `contexts` */
{
  "method": "emulation.setTouchOverride",
  "params": {
    "contexts": [
      "5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"
    ],
    "maxTouchPoints": 5
  }
}

/* With required parameters and `userContexts` */
{
  "method": "emulation.setTouchOverride",
  "params": {
    "maxTouchPoints": 5,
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
- `maxTouchPoints`
  - : A value that controls the maximum number of simultaneous touch points reported by {{domxref("Navigator.maxTouchPoints", "navigator.maxTouchPoints")}} at the specified scope.
    It can take one of the following values:
    - An integer from `1` to {{jsxref("Number.MAX_SAFE_INTEGER")}}, inclusive: The browser reports the specified count.
    - `null`: The browser clears the touch point override.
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
    - Both [`contexts`](#contexts) and [`userContexts`](#usercontexts) are specified.
    - `contexts` or `userContexts` is an empty array.
    - A context specified in `contexts` is an iframe or another nested context.
- `no such frame`
  - : No context with an ID specified in `contexts` is found.
- `no such user context`
  - : No user context with an ID specified in `userContexts` is found.

## Description

Use the `emulation.setTouchOverride` command to test features that depend on the value of `navigator.maxTouchPoints`.
For example, to test a two-finger feature that requires at least two reported touch points, compare its behavior with [`maxTouchPoints`](#maxtouchpoints) set to `1` and then to `2`.

Some page scripts check for older [Touch Events](/en-US/docs/Web/API/Touch_events) properties such as `ontouchstart` to detect touch support.
Whether the override makes these properties available to page scripts depends on the browser.

An override for a top-level context takes precedence over an override for its user context.
A user context override takes precedence over a session-wide override.

When you clear a top-level context override, the override for its user context applies if one is set.
If the user context has no override, the browser uses the session-wide override if one is set.
If no override applies, the browser reports its usual value.

## Examples

### Overriding the reported number of touch points in a tab

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection) and an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new).

Suppose you want to check that the browser reports a maximum of three touch points after you apply an override to a tab.
Open the tab using [`browsingContext.create`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/create), which returns its context ID in the `context` field.
Before applying the override, use [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) in the tab to record the value of {{domxref("Navigator.maxTouchPoints", "navigator.maxTouchPoints")}}.

Send the following message to override the reported maximum number of touch points in the tab to three:

```json
{
  "id": 3,
  "method": "emulation.setTouchOverride",
  "params": {
    "contexts": ["5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"],
    "maxTouchPoints": 3
  }
}
```

The browser responds with an empty `result` object:

```json
{
  "type": "success",
  "id": 3,
  "result": {}
}
```

After the command succeeds, evaluate `navigator.maxTouchPoints` again and check that it returns `3`.

To clear the override, send the command again with [`maxTouchPoints`](#maxtouchpoints) set to `null` and the same [`contexts`](#contexts) array.
Evaluate the same expression again and check that it returns the value you observed before applying the override.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) command
- {{domxref("Navigator.maxTouchPoints", "navigator.maxTouchPoints")}} property
- [Pointer Events API](/en-US/docs/Web/API/Pointer_events)
