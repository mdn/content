---
title: "`emulation.setScreenSettingsOverride` command"
short-title: setScreenSettingsOverride
slug: Web/WebDriver/Reference/BiDi/Modules/emulation/setScreenSettingsOverride
page-type: webdriver-command
browser-compat: webdriver.bidi.emulation.setScreenSettingsOverride
sidebar: webdriver
---

The `emulation.setScreenSettingsOverride` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`emulation`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation) module overrides the total and available screen dimensions reported by the {{domxref("Screen")}} interface for the specified [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) or [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts).

## Syntax

```json-nolint
/* With `contexts` */
{
  "method": "emulation.setScreenSettingsOverride",
  "params": {
    "contexts": [
      "5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"
    ],
    "screenArea": {
      "height": 844,
      "width": 390
    }
  }
}

/* With `userContexts` */
{
  "method": "emulation.setScreenSettingsOverride",
  "params": {
    "screenArea": {
      "height": 844,
      "width": 390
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
    This field cannot be used if [`userContexts`](#usercontexts) is also specified, but it is required if `userContexts` is not specified.
- `screenArea`
  - : An object that specifies the simulated screen dimensions.
    Set this field to `null` to clear the override at the specified scope.
    It contains the following fields:
    - `height`
      - : A non-negative integer that specifies the screen height in {{Glossary("CSS pixel", "CSS pixels")}}.
    - `width`
      - : A non-negative integer that specifies the screen width in CSS pixels.
- `userContexts` {{optional_inline}}
  - : An array of one or more strings that contains the IDs of the [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts) to affect.
    User context IDs are returned by commands such as [`browser.createUserContext`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser/createUserContext) or [`browser.getUserContexts`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser/getUserContexts).
    This field cannot be used if [`contexts`](#contexts) is also specified, but it is required if `contexts` is not specified.

### Return value

The `result` field in the response is an empty object (`{}`).

### Errors

- [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument)
  - : Thrown in any of the following cases:
    - A required parameter is missing, or a parameter has an invalid type or value.
    - Both `contexts` and `userContexts` are specified.
    - `contexts` or `userContexts` is an empty array.
    - A context specified in `contexts` is not a top-level context.
    - Neither `contexts` nor `userContexts` is specified.
- `no such frame`
  - : No context with an ID specified in `contexts` is found.
- `no such user context`
  - : No user context with an ID specified in `userContexts` is found.

## Description

The `emulation.setScreenSettingsOverride` command sets the same dimensions for the total screen area ({{domxref("Screen.width", "screen.width")}} and {{domxref("Screen.height", "screen.height")}}) and the available screen area ({{domxref("Screen.availWidth", "screen.availWidth")}} and {{domxref("Screen.availHeight", "screen.availHeight")}}).
Use [`browsingContext.setViewport`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/setViewport) to set the viewport size.

An override set for a user context applies to its open tabs that have no override of their own.
Tabs opened later in that user context also inherit the override.
When you remove a tab's override, the tab uses its user context's override if one is set.

## Examples

### Overriding screen dimensions for a phone

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection) and an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new).

Suppose you want to verify the screen dimensions reported to a page for a phone held in landscape mode.
Open a tab using [`browsingContext.create`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/create), which returns its context ID in the `context` field.

Send the following message to set the screen width to 844 CSS pixels and the height to 390 CSS pixels.

```json
{
  "id": 5,
  "method": "emulation.setScreenSettingsOverride",
  "params": {
    "contexts": ["5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"],
    "screenArea": {
      "height": 390,
      "width": 844
    }
  }
}
```

The browser responds with an empty `result` object.

```json
{
  "type": "success",
  "id": 5,
  "result": {}
}
```

After the command succeeds, use [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) in the tab to read {{domxref("Screen.width", "screen.width")}}, {{domxref("Screen.height", "screen.height")}}, {{domxref("Screen.availWidth", "screen.availWidth")}}, and {{domxref("Screen.availHeight", "screen.availHeight")}}.
Check that both width properties report `844` and both height properties report `390`.

To clear the override, send the command again with [`screenArea`](#screenarea) set to `null` and the same [`contexts`](#contexts) array.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`browsingContext.setViewport`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/setViewport) command
- [`emulation.setScreenOrientationOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setScreenOrientationOverride) command
- [`emulation.setViewportMetaOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setViewportMetaOverride) command
