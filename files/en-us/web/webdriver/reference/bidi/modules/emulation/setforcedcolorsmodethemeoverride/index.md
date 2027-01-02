---
title: "`emulation.setForcedColorsModeThemeOverride` command"
short-title: setForcedColorsModeThemeOverride
slug: Web/WebDriver/Reference/BiDi/Modules/emulation/setForcedColorsModeThemeOverride
page-type: webdriver-command
sidebar: webdriver
---

The `emulation.setForcedColorsModeThemeOverride` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`emulation`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation) module overrides the theme for {{cssxref("@media/forced-colors", "forced colors mode")}} in the specified [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) or [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts), or for the entire session.

## Syntax

```json-nolint
/* With required parameters */
{
  "method": "emulation.setForcedColorsModeThemeOverride",
  "params": {
    "theme": "dark"
  }
}

/* With required parameters and `contexts` */
{
  "method": "emulation.setForcedColorsModeThemeOverride",
  "params": {
    "contexts": [
      "5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"
    ],
    "theme": "dark"
  }
}

/* With required parameters and `userContexts` */
{
  "method": "emulation.setForcedColorsModeThemeOverride",
  "params": {
    "theme": "dark",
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
- `theme`
  - : A value that specifies the theme for forced colors mode at the specified scope.
    Set this field to `null` to clear the forced colors theme override.
    It can take one of the following values:
    - `"dark"`: The browser enables forced colors mode with a dark palette.
    - `"light"`: The browser enables forced colors mode with a light palette.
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
  - : The browser does not support the requested [`theme`](#theme) setting.

## Description

In {{cssxref("@media/forced-colors", "forced colors mode")}}, the browser replaces many of a page's colors with a limited palette to make content easier to see.
Use the `emulation.setForcedColorsModeThemeOverride` command to try forced colors mode in a browser tab without changing the operating system's color settings.
Both `"light"` and `"dark"` turn on forced colors mode and make the {{cssxref("@media/forced-colors", "(forced-colors: active)")}} media query match.
The palette also determines whether the {{cssxref("@media/prefers-color-scheme", "prefers-color-scheme")}} media feature reports `light` or `dark`.

For example, you can use this override to check whether a button's keyboard focus indicator stays visible with both palettes.
If a button uses a box shadow to show keyboard focus, the indicator can disappear because forced colors mode removes box shadows.
If you use a CSS outline for the indicator, check that it stays visible with either palette.

When you set or clear the override, the browser updates the forced colors mode in the affected tabs without reloading their pages.

An override for a top-level context takes precedence over an override for its user context.
A user context override takes precedence over a session-wide override.

When you clear a top-level context override, the override for its user context applies if one is set.
If the user context has no override, the browser uses the session-wide override if one is set.
If no override applies, the browser uses its usual forced colors settings.

## Examples

### Overriding the forced colors theme in a tab

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection) and an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new).

Suppose you want to check how applying the dark palette changes the page's background color.
Open a tab using [`browsingContext.create`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/create), which returns its context ID in the `context` field.
Set the {{cssxref("background-color")}} of a page to the {{cssxref("system-color", "Canvas")}} system color by styling its `<body>` element.
This makes the background follow the browser's active palette.

Use [`browsingContext.navigate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/navigate) with `wait` set to `"complete"` to load the page.
Then use [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) in the tab to check that `matchMedia("(forced-colors: active)").matches` returns `false`.
Use the same command with {{domxref("Window.getComputedStyle", "getComputedStyle()")}} to read the computed background color.
Evaluate `getComputedStyle(document.body).backgroundColor` and save the result for the check after clearing the override.

Send the following message to apply a dark forced colors theme to the tab:

```json
{
  "id": 5,
  "method": "emulation.setForcedColorsModeThemeOverride",
  "params": {
    "contexts": ["5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"],
    "theme": "dark"
  }
}
```

The browser responds with an empty `result` object:

```json
{
  "id": 5,
  "type": "success",
  "result": {}
}
```

After the command succeeds, check that `matchMedia("(forced-colors: active)").matches` returns `true`.
Check that `matchMedia("(prefers-color-scheme: dark)").matches` also returns `true`.
Evaluate `getComputedStyle(document.body).backgroundColor` again and check that it returns `"rgb(0, 0, 0)"`, the dark palette's `Canvas` color.

To clear the override, send the command again with [`theme`](#theme) set to `null` and the same [`contexts`](#contexts) array.
Check that `matchMedia("(forced-colors: active)").matches` returns `false` again.
Then check that `getComputedStyle(document.body).backgroundColor` returns the value you saved before applying the override.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) command
- {{cssxref("@media/forced-colors", "forced-colors")}} CSS media feature
- [CSS system colors](/en-US/docs/Web/CSS/Reference/Values/system-color)
