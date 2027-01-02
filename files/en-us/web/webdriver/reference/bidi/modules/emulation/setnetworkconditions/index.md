---
title: "`emulation.setNetworkConditions` command"
short-title: setNetworkConditions
slug: Web/WebDriver/Reference/BiDi/Modules/emulation/setNetworkConditions
page-type: webdriver-command
browser-compat: webdriver.bidi.emulation.setNetworkConditions
sidebar: webdriver
---

The `emulation.setNetworkConditions` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`emulation`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation) module simulates an offline connection for the specified [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) or [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts) or for the entire session.

## Syntax

```json-nolint
/* With required parameters */
{
  "method": "emulation.setNetworkConditions",
  "params": {
    "networkConditions": {
      "type": "offline"
    }
  }
}

/* With required parameters and `contexts` */
{
  "method": "emulation.setNetworkConditions",
  "params": {
    "contexts": [
      "5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"
    ],
    "networkConditions": {
      "type": "offline"
    }
  }
}

/* With required parameters and `userContexts` */
{
  "method": "emulation.setNetworkConditions",
  "params": {
    "networkConditions": {
      "type": "offline"
    },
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
- `networkConditions`
  - : An object that defines the network condition override.
    Set this field to `null` to clear the override at the specified scope.
    The object contains the following field:
    - `type`
      - : A string that specifies the network condition to simulate.
        It can take one of the following values:
        - `"offline"`: Simulates loss of network connectivity.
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

The `emulation.setNetworkConditions` command lets you test how a page behaves when it loses its network connection.
In an affected tab, {{domxref("Navigator.onLine")}} returns `false` and new requests that need the network fail.

An override for a top-level context takes precedence over an override for its user context.
A user context override takes precedence over a session-wide override.

When you clear a tab's override, the tab uses its user context's override if one is set.
If the user context has no override, the tab uses the session-wide override if one is set.
If no override applies, the tab uses its actual network connection.

## Examples

### Simulating an offline connection for a tab

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection) and an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new).

Suppose you want to check what happens when a page tries to make a request after the tab goes offline.
Open a tab using [`browsingContext.create`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/create), which returns its context ID in the `context` field.
Use [`browsingContext.navigate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/navigate) with `wait` set to `"complete"` to load a page from a server that also returns a successful response for the `/status` endpoint.

Send the following message to simulate an offline connection for the tab.

```json
{
  "id": 8,
  "method": "emulation.setNetworkConditions",
  "params": {
    "contexts": ["5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"],
    "networkConditions": {
      "type": "offline"
    }
  }
}
```

The browser responds with an empty `result` object.

```json
{
  "id": 8,
  "type": "success",
  "result": {}
}
```

After the command succeeds, use [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) in the tab to check that {{domxref("Navigator.onLine", "navigator.onLine")}} returns `false`.
Then call `script.evaluate` again with `awaitPromise: true` to evaluate `fetch("/status", { cache: "no-store" }).then((response) => response.ok)`.
The request to `/status` fails because the tab is offline.
Check that `script.evaluate` returns an exception result.

To clear the override, send the command again with [`networkConditions`](#networkconditions) set to `null` and the same [`contexts`](#contexts) array.
With the tab back online, evaluate the same expression again and check that it returns `true`.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`network.fetchError`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/network/fetchError) event
