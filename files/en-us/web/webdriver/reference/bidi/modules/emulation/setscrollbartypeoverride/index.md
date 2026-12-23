---
title: "`emulation.setScrollbarTypeOverride` command"
short-title: setScrollbarTypeOverride
slug: Web/WebDriver/Reference/BiDi/Modules/emulation/setScrollbarTypeOverride
page-type: webdriver-command
browser-compat: webdriver.bidi.emulation.setScrollbarTypeOverride
spec-urls: https://w3c.github.io/webdriver-bidi/#command-emulation-setScrollbarTypeOverride
sidebar: webdriver
---

The `emulation.setScrollbarTypeOverride` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`emulation`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation) module overrides the type of scrollbars used for the specified [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) or [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts), or for the entire session.

## Syntax

```json-nolint
/* With required parameters */
{
  "method": "emulation.setScrollbarTypeOverride",
  "params": {
    "scrollbarType": "overlay"
  }
}

/* With required parameters and `contexts` */
{
  "method": "emulation.setScrollbarTypeOverride",
  "params": {
    "contexts": [
      "5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"
    ],
    "scrollbarType": "overlay"
  }
}

/* With required parameters and `userContexts` */
{
  "method": "emulation.setScrollbarTypeOverride",
  "params": {
    "scrollbarType": "overlay",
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
- `scrollbarType`
  - : A value that specifies the scrollbar type at the specified scope.
    Set this field to `null` to clear the scrollbar type override.
    It can take one of the following values:
    - `"classic"`: The browser places scrollbars in a {{cssxref("scrollbar-gutter", "scrollbar gutter")}} that takes up space in the layout.
    - `"overlay"`: The browser draws scrollbars on top of the content.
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
  - : The browser does not support the requested [`scrollbarType`](#scrollbartype) setting.

## Description

The type of scrollbar can affect how much space is available for content.
A _classic scrollbar_ gets its own strip of space beside the content.
As a result, less space is available for text, buttons, or columns.
An _overlay scrollbar_, on the other hand, appears over the content, so the content keeps its full layout width.
This type of scrollbar is usually partly transparent, so the content underneath remains visible.
Use the `emulation.setScrollbarTypeOverride` command to test how a page lays out content with a different scrollbar type.
This enables you to check whether buttons still fit side by side when a classic scrollbar reduces the space available in a {{glossary("scroll container")}}.

When you set or clear the override, the browser updates the scrollbar type in the affected tabs without reloading their pages.

An override for a top-level context takes precedence over an override for its user context.
A user context override takes precedence over a session-wide override.

When you clear a top-level context override, the override for its user context applies if one is set.
If the user context has no override, the browser uses the session-wide override if one is set.
If no override applies, the browser uses its usual scrollbar type.

## Examples

### Overriding the scrollbar type in a tab

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection) and an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new).
Assume the tab uses classic scrollbars before you apply the override.

Suppose you want to see how overlay scrollbars affect a scroll container.
Open a tab using [`browsingContext.create`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/create), which returns its context ID in the `context` field.
Use [`browsingContext.navigate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/navigate) with `wait` set to `"complete"` to load a page containing the following HTML:

```html
<!doctype html>
<div id="scroller" style="width: 200px; height: 100px; overflow: scroll">
  <div style="height: 200px">Scrollable content</div>
</div>
```

The outer `<div>` (`#scroller`) is a scroll container `200` CSS pixels wide and `100` CSS pixels tall.
The inner `<div>` is taller than the container, so the container scrolls vertically.

Send the following message to apply overlay scrollbars in the tab:

```json
{
  "id": 4,
  "method": "emulation.setScrollbarTypeOverride",
  "params": {
    "contexts": ["5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"],
    "scrollbarType": "overlay"
  }
}
```

The browser responds with an empty `result` object:

```json
{
  "id": 4,
  "type": "success",
  "result": {}
}
```

After the command succeeds, the full `200` CSS pixels of width in `#scroller` are available for layout.
When the scrollbar is visible, it appears over the scroll container's content.

To clear the override, send the command again with [`scrollbarType`](#scrollbartype) set to `null` and the same [`contexts`](#contexts) array.
The browser restores classic scrollbars, so the scrollbar takes up space beside the content again.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`emulation.setTextLayoutModeOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setTextLayoutModeOverride) command
- {{cssxref("scrollbar-gutter")}} CSS property
