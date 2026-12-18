---
title: "`emulation.setScriptingEnabled` command"
short-title: setScriptingEnabled
slug: Web/WebDriver/Reference/BiDi/Modules/emulation/setScriptingEnabled
page-type: webdriver-command
browser-compat: webdriver.bidi.emulation.setScriptingEnabled
sidebar: webdriver
---

{{SeeCompatTable}}

The `emulation.setScriptingEnabled` [command](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules#commands) of the [`emulation`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation) module disables scripting on web pages for the specified [top-level contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) or [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts).

## Syntax

```json-nolint
/* With required parameters and `contexts` */
{
  "method": "emulation.setScriptingEnabled",
  "params": {
    "contexts": [
      "5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"
    ],
    "enabled": false
  }
}

/* With required parameters and `userContexts` */
{
  "method": "emulation.setScriptingEnabled",
  "params": {
    "enabled": false,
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
    This field cannot be used if [`userContexts`](#usercontexts) is also specified, but it is required if `userContexts` is omitted.
- `enabled`
  - : A value that controls scripting at the specified scope.
    It can take one of the following values:
    - `false`: The browser disables page scripts.
    - `null`: The browser clears the scripting override.
- `userContexts` {{optional_inline}}
  - : An array of one or more strings that contains the IDs of the [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts) to affect.
    User context IDs are returned by commands such as [`browser.createUserContext`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser/createUserContext) or [`browser.getUserContexts`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser/getUserContexts).
    This field cannot be used if [`contexts`](#contexts) is also specified, but it is required if `contexts` is omitted.

### Return value

The `result` field in the response is an empty object (`{}`).

### Errors

- [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument)
  - : Thrown in any of the following cases:
    - A required parameter is missing, or a parameter has an invalid type or value.
    - Both [`contexts`](#contexts) and [`userContexts`](#usercontexts) are specified.
    - Neither [`contexts`](#contexts) nor [`userContexts`](#usercontexts) is specified.
    - `contexts` or `userContexts` is an empty array.
    - A context specified in `contexts` is an iframe or another nested context.
- `no such frame`
  - : No context with an ID specified in `contexts` is found.
- `no such user context`
  - : No user context with an ID specified in `userContexts` is found.

## Description

Use the `emulation.setScriptingEnabled` command to test how a page behaves with JavaScript disabled.
An override for a top-level context also applies to its child contexts.

When you clear a top-level context override, the override for its user context applies if one is set.
If the user context has no override, the browser uses its usual scripting behavior.

## Examples

### Disabling scripting in a tab

Assume you have a [WebDriver BiDi connection](/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection) and an [active session](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/session/new).

Suppose you want to check how a page loads with scripting disabled.
Open a tab using [`browsingContext.create`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/create), which returns its context ID in the `context` field.
Use [`browsingContext.navigate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext/navigate) to load a page with the following markup:

```html
<!doctype html>
<p id="status">Waiting</p>
<script>
  document.getElementById("status").textContent = "Script ran";
</script>
```

If scripting is enabled by default, the page displays `"Script ran"`.
Use [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) to confirm that `document.getElementById("status").textContent` returns `"Script ran"`.

Send the following message to disable page scripts in the tab:

```json
{
  "id": 4,
  "method": "emulation.setScriptingEnabled",
  "params": {
    "contexts": ["5e5e96e8-5247-4f22-9b35-a4a2d841cbaa"],
    "enabled": false
  }
}
```

The browser responds with an empty `result` object:

```json
{
  "type": "success",
  "id": 4,
  "result": {}
}
```

After the command succeeds, navigate to the page again and evaluate the same expression.
The `script.evaluate` command bypasses the page's scripting restriction, so you can still read the text.
Check that the expression returns `"Waiting"`.

To clear the override, send the command again with [`enabled`](#enabled) set to `null` and the same [`contexts`](#contexts) array.
Navigate to the page again and check that the expression returns `"Script ran"`.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [`script.evaluate`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/script/evaluate) command
- [`scripting`](/en-US/docs/Web/CSS/Reference/At-rules/@media/scripting) CSS media feature
- [`<noscript>`](/en-US/docs/Web/HTML/Reference/Elements/noscript) element
