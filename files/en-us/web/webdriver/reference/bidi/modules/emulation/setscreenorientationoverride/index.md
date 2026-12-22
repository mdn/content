---
title: "`emulation.setScreenOrientationOverride` command"
short-title: setScreenOrientationOverride
slug: Web/WebDriver/Reference/BiDi/Modules/emulation/setScreenOrientationOverride
page-type: webdriver-command
browser-compat: webdriver.bidi.emulation.setScreenOrientationOverride
sidebar: webdriver
---

The `emulation.setScreenOrientationOverride` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`emulation`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation) module overrides the screen orientation reported by the [Screen Orientation API](/en-US/docs/Web/API/Screen_Orientation_API) for the specified [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) or [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts).

## Syntax

```json-nolint
/* With `contexts` */
{
  "method": "emulation.setScreenOrientationOverride",
  "params": {
    "contexts": [
      "5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"
    ],
    "screenOrientation": {
      "natural": "portrait",
      "type": "portrait-primary"
    }
  }
}

/* With `userContexts` */
{
  "method": "emulation.setScreenOrientationOverride",
  "params": {
    "screenOrientation": {
      "natural": "portrait",
      "type": "portrait-primary"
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
- `screenOrientation`
  - : An object that specifies the simulated screen orientation.
    Set this field to `null` to clear the override at the specified scope.
    It contains the following fields:
    - `natural`
      - : A string that specifies the screen's orientation at zero degrees of rotation.
        It can take one of the following values:

        - `landscape`: The screen is wider than it is tall at zero degrees of rotation.
        - `portrait`: The screen is taller than it is wide at zero degrees of rotation.
    - `type`
      - : A string that specifies the orientation to simulate.
        The value is exposed through {{domxref("ScreenOrientation.type")}}.
        It can take one of the following values:

        - `landscape-primary`: This is the primary landscape orientation.
        - `landscape-secondary`: This is a half turn from `landscape-primary`.
        - `portrait-primary`: This is the primary portrait orientation.
        - `portrait-secondary`: This is a half turn from `portrait-primary`.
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
- `unsupported operation`
  - : The browser cannot apply the specified screen orientation.

## Description

The `emulation.setScreenOrientationOverride` command simulates the orientation exposed through the Screen Orientation API.
Set [`natural`](#natural) to the device's orientation at 0° of rotation.
Set [`type`](#type) to the orientation you want to simulate.

The following table shows the {{domxref("ScreenOrientation.angle", "screen rotation angle")}} measured counterclockwise from the natural orientation:

| `type`                | Simulated orientation | Angle when `natural` is `landscape` | Angle when `natural` is `portrait` |
| --------------------- | --------------------- | ----------------------------------: | ---------------------------------: |
| `landscape-primary`   | Wide                  |                                  0° |                                90° |
| `landscape-secondary` | Wide                  |                                180° |                               270° |
| `portrait-primary`    | Tall                  |                                 90° |                                 0° |
| `portrait-secondary`  | Tall                  |                                270° |                               180° |

To simulate an upright phone turned sideways, set `natural` to `portrait` and `type` to `landscape-primary`.
To simulate turning the same phone sideways the other way, use `landscape-secondary`.

An orientation override set for a user context applies to its open tabs that have no override of their own.
Tabs opened later in that user context also inherit the override.
When you remove a tab's override, the tab uses its user context's override if one is set.

## Examples

### Overriding screen orientation for a phone

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection) and an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new).

Suppose you want to verify the screen orientation reported to a page for a phone held in landscape mode.
Open a tab using [`browsingContext.create`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/create), which returns its context ID in the `context` field.

Send the following message to set the screen orientation to `landscape-primary` for a phone whose natural orientation is `portrait`.

```json
{
  "id": 8,
  "method": "emulation.setScreenOrientationOverride",
  "params": {
    "contexts": ["5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"],
    "screenOrientation": {
      "natural": "portrait",
      "type": "landscape-primary"
    }
  }
}
```

The browser responds with an empty `result` object.

```json
{
  "type": "success",
  "id": 8,
  "result": {}
}
```

After the command succeeds, use [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) in the tab to read {{domxref("ScreenOrientation.type", "screen.orientation.type")}} and {{domxref("ScreenOrientation.angle", "screen.orientation.angle")}}.
Check that the type is `landscape-primary` and the angle is 90°.

To clear the override, send the command again with [`screenOrientation`](#screenorientation) set to `null` and the same [`contexts`](#contexts) array.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`emulation.setScreenSettingsOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setScreenSettingsOverride) command
- [`emulation.setViewportMetaOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setViewportMetaOverride) command
- [Screen Orientation API](/en-US/docs/Web/API/Screen_Orientation_API)
