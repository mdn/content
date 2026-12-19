---
title: "`emulation.setMediaFeaturesOverride` command"
short-title: setMediaFeaturesOverride
slug: Web/WebDriver/Reference/BiDi/Modules/emulation/setMediaFeaturesOverride
page-type: webdriver-command
browser-compat: webdriver.bidi.emulation.setMediaFeaturesOverride
sidebar: webdriver
---

The `emulation.setMediaFeaturesOverride` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`emulation`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation) module overrides CSS [media feature](/en-US/docs/Web/CSS/Reference/At-rules/@media#media_features) values for the specified [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) or [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts), or for the entire session.

## Syntax

```json-nolint
/* With required parameters */
{
  "method": "emulation.setMediaFeaturesOverride",
  "params": {
    "features": {
      "prefers-color-scheme": "dark"
    }
  }
}

/* With required parameters and `contexts` */
{
  "method": "emulation.setMediaFeaturesOverride",
  "params": {
    "contexts": ["5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"],
    "features": {
      "prefers-color-scheme": "dark"
    }
  }
}

/* With required parameters and `userContexts` */
{
  "method": "emulation.setMediaFeaturesOverride",
  "params": {
    "features": {
      "prefers-color-scheme": "light"
    },
    "userContexts": ["a812d4d0-8c8f-4c78-9de1-3e5c5b3b3c3c"]
  }
}
```

### Parameters

The `params` field contains:

- `contexts` {{optional_inline}}
  - : An array of one or more strings that contains the IDs of the [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) to affect.
    Context IDs are returned by commands such as [`browsingContext.getTree`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/getTree).
    This field cannot be used if [`userContexts`](#usercontexts) is also specified.
- `features`
  - : An object that specifies the CSS media feature overrides to apply.
    These overrides replace any existing media feature overrides at the specified scope.

    To clear one feature's override, set its value to `null` and include any overrides you want to keep.
    Set `features` to `null` to clear all media feature overrides at that scope.

    Support for individual media features varies by browser.
    The object can include the following fields:
    - `prefers-color-scheme` {{optional_inline}}
      - : A string that specifies the simulated [color scheme preference](/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme), or `null` to clear this feature's override.
        The string can be `"dark"` or `"light"`.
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
- `unsupported operation`
  - : The browser does not support overriding at least one of the media features specified in [`features`](#features).

## Description

Use the `emulation.setMediaFeaturesOverride` command to test how a page responds to a different media feature value, such as a dark color scheme preference.

An override for a top-level context takes precedence over an override for its user context.
A user context override takes precedence over a session-wide override.

When you set or clear an override, the browser reevaluates media queries in the affected documents, including those in iframes, without reloading the page.

## Examples

### Applying and clearing a dark color scheme override

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection) and an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new).

Suppose you want to check whether a tab matches the [dark color scheme media query](/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme) when you apply a color scheme override.
Open a tab using [`browsingContext.create`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/create), which returns its context ID in the `context` field.

Before applying the override, use [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) in the tab to evaluate `matchMedia("(prefers-color-scheme: dark)").matches`.
If the tab's current color scheme preference is light, the expression returns `false`.

Send the following message to simulate a dark color scheme preference in the tab, using the context ID returned by `browsingContext.create`.

```json
{
  "id": 3,
  "method": "emulation.setMediaFeaturesOverride",
  "params": {
    "contexts": ["5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"],
    "features": {
      "prefers-color-scheme": "dark"
    }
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

After the command succeeds, evaluate the same expression again and check that it returns `true`.

To remove the override, send the command again with [`features`](#features) set to `null` and the same [`contexts`](#contexts) array.
Evaluate the same expression again and check that it returns the value you observed before applying the override.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`prefers-color-scheme`](/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme) CSS media feature
- {{DOMxRef("Window.matchMedia()")}} method
