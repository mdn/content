---
title: "`emulation.setViewportMetaOverride` command"
short-title: setViewportMetaOverride
slug: Web/WebDriver/Reference/BiDi/Modules/emulation/setViewportMetaOverride
page-type: webdriver-command
browser-compat: webdriver.bidi.emulation.setViewportMetaOverride
sidebar: webdriver
---

The `emulation.setViewportMetaOverride` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`emulation`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation) module makes the browser apply the viewport settings specified in the [`<meta name="viewport">` element](/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport) for the specified [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) or [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts), or for the entire session.

## Syntax

```json-nolint
/* With required parameters */
{
  "method": "emulation.setViewportMetaOverride",
  "params": {
    "viewportMeta": true
  }
}

/* With required parameters and `contexts` */
{
  "method": "emulation.setViewportMetaOverride",
  "params": {
    "contexts": [
      "5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"
    ],
    "viewportMeta": true
  }
}

/* With required parameters and `userContexts` */
{
  "method": "emulation.setViewportMetaOverride",
  "params": {
    "userContexts": [
      "a812d4d0-8c8f-4c78-9de1-3e5c5b3b3c3c"
    ],
    "viewportMeta": true
  }
}
```

### Parameters

The `params` field contains:

- `contexts` {{optional_inline}}
  - : An array of one or more strings that contains the IDs of the [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) to affect.
    Context IDs are returned by commands such as [`browsingContext.getTree`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/getTree).
    This field cannot be used if [`userContexts`](#usercontexts) is also specified.
- `userContexts` {{optional_inline}}
  - : An array of one or more strings that contains the IDs of the [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts) to affect.
    User context IDs are returned by commands such as [`browser.createUserContext`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser/createUserContext) or [`browser.getUserContexts`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser/getUserContexts).
    This field cannot be used if [`contexts`](#contexts) is also specified.
- `viewportMeta`
  - : A value that controls how the browser handles the [`<meta name="viewport">` element](/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport) at the specified scope.
    It can take one of the following values:
    - `null`: The browser clears the viewport meta override.
    - `true`: The browser applies the viewport settings specified in the element.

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

In a desktop tab, the browser may use the tab's viewport dimensions even when the [`<meta name="viewport">` element](/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport) specifies a different width.
Use the `emulation.setViewportMetaOverride` command to apply the element's settings in that tab.
This lets you test how the page would look with its mobile viewport settings.
For example, you can check whether the page switches to a compact navigation menu at the width specified in the element.

When you set or clear the override, the browser reevaluates {{Glossary("media query", "media queries")}} in the affected top-level documents without reloading them.
For a user context override, this includes the documents loaded in that user context's open tabs.
For example, a `(max-width: 400px)` media query starts matching if the override changes the layout viewport width from `600` to `320` CSS pixels.
The CSS rules in the matching `@media` block then apply.

An override for a top-level context takes precedence over an override for its user context.
A user context override takes precedence over a session-wide override.

When you clear a top-level context override, the override for its user context applies if one is set.
If the user context has no override, the browser uses the session-wide override if one is set.
If no override applies, the browser handles the element as usual.

## Examples

### Applying viewport settings in a desktop tab

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection) and an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new) with no viewport meta overrides set.

Suppose you want to apply the viewport width specified in a page's `<meta name="viewport">` element in a desktop tab where the browser normally ignores the element.
Open the tab using [`browsingContext.create`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/create), which returns its context ID in the `context` field.
Set the tab's viewport to `600` by `600` CSS pixels using [`browsingContext.setViewport`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/setViewport).
This establishes the viewport width before you apply the override.

Use [`browsingContext.navigate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/navigate) with `wait` set to `"complete"` to load a page containing the following HTML.

```html
<!doctype html>
<meta name="viewport" content="width=320" />
<title>Viewport test</title>
```

Before applying the override, use [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) in the tab to confirm that [`document.documentElement.clientWidth`](/en-US/docs/Web/API/Element/clientWidth) returns `600`.

Send the following message to apply the element's viewport settings in the tab:

```json
{
  "id": 5,
  "method": "emulation.setViewportMetaOverride",
  "params": {
    "contexts": ["5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"],
    "viewportMeta": true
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

After the command succeeds, evaluate `document.documentElement.clientWidth` again and check that it returns `320`.

To clear the override, send the command again with [`viewportMeta`](#viewportmeta) set to `null` and the same [`contexts`](#contexts) array.
Evaluate the same expression again and check that it returns `600`.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`browsingContext.setViewport`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/setViewport) command
- [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) command
- [`emulation.setTouchOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setTouchOverride) command
- [`<meta name="viewport">` HTML attribute value](/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport)
