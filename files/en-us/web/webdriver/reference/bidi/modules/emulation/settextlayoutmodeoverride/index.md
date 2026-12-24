---
title: "`emulation.setTextLayoutModeOverride` command"
short-title: setTextLayoutModeOverride
slug: Web/WebDriver/Reference/BiDi/Modules/emulation/setTextLayoutModeOverride
page-type: webdriver-command
sidebar: webdriver
---

The `emulation.setTextLayoutModeOverride` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`emulation`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation) module overrides the text layout mode for the specified [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) or [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts), or for the entire session.

## Syntax

```json-nolint
/* With required parameters */
{
  "method": "emulation.setTextLayoutModeOverride",
  "params": {
    "textLayoutMode": "mobile"
  }
}

/* With required parameters and `contexts` */
{
  "method": "emulation.setTextLayoutModeOverride",
  "params": {
    "contexts": [
      "5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"
    ],
    "textLayoutMode": "mobile"
  }
}

/* With required parameters and `userContexts` */
{
  "method": "emulation.setTextLayoutModeOverride",
  "params": {
    "textLayoutMode": "mobile",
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
- `textLayoutMode`
  - : A value that specifies the text layout mode at the specified scope.
    Set this field to `null` to clear the text layout mode override.
    It can take the following value:
    - `"mobile"`: The browser enables text inflation, the automatic enlargement of text to improve readability in small viewports.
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
  - : The browser cannot apply the `"mobile"` text layout mode.

## Description

Some browsers automatically enlarge text when a page is scaled down to fit a phone or tablet.
This behavior is called _text inflation_ and makes text easier to read in small viewports.
The {{cssxref("text-size-adjust")}} CSS property controls this behavior.
Use the `emulation.setTextLayoutModeOverride` command to enable text inflation and test how enlarged text affects the page.

When you set or clear the override, the browser updates the text layout mode in the affected tabs without reloading their pages.

An override for a top-level context takes precedence over an override for its user context.
A user context override takes precedence over a session-wide override.

When you clear a top-level context override, the override for its user context applies if one is set.
If the user context has no override, the browser uses the session-wide override if one is set.
If no override applies, the browser uses its usual text layout mode.

## Examples

### Overriding the text layout mode in a tab

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection) and an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new).

Suppose you want to check how enabling mobile text layout changes the font size of a paragraph in a desktop tab.
Open a desktop tab using [`browsingContext.create`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/create), which returns its context ID in the `context` field.
Set the {{cssxref("font-size")}} of a paragraph on a page to `16px` and {{cssxref("text-size-adjust")}} to `200%`.
Give the paragraph an `id` of `sample`.

Use [`browsingContext.navigate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/navigate) with `wait` set to `"complete"` to load the page.
Then use [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) with {{domxref("Window.getComputedStyle", "getComputedStyle()")}} to read the paragraph's computed font size.
Evaluate `getComputedStyle(document.querySelector("#sample")).fontSize` and check that it returns `"16px"`.

Send the following message to enable mobile text layout in the tab:

```json
{
  "id": 4,
  "method": "emulation.setTextLayoutModeOverride",
  "params": {
    "contexts": ["5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"],
    "textLayoutMode": "mobile"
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

After the command succeeds, evaluate the same expression again to confirm that the computed font size is `"32px"`.

To clear the override, send the command again with [`textLayoutMode`](#textlayoutmode) set to `null` and the same [`contexts`](#contexts) array.
Evaluate the expression again and check that it returns `"16px"`.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`emulation.setScrollbarTypeOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setScrollbarTypeOverride) command
- [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) command
- {{cssxref("text-size-adjust")}} CSS property
