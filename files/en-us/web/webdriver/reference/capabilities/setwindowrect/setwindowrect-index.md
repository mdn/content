---
title: setWindowRect
slug: Web/WebDriver/Reference/Capabilities/setWindowRect
page-type: webdriver-capability
sidebar: webdriver
---

The **`setWindowRect` capability** indicates whether the remote end supports all of the resizing and positioning commands: [Get Window Rect](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetWindowRect), [Set Window Rect](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SetWindowRect), Maximize Window, Minimize Window, and Fullscreen Window.

The capability is a boolean. The remote end returns it in the capabilities of the created session. When it is `true`, the client can resize and reposition the browser window using the resizing and positioning commands. A client can also require this support up front by requesting the capability when creating a [new session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession); if the remote end does not support it, session creation fails.

## Example

Requesting a session from a remote end that supports resizing and positioning the window:

Request:

```http
POST /session HTTP/1.1
{"capabilities": {"alwaysMatch": {"setWindowRect": true}}}
```

Response:

```json
{
  "value": {
    "capabilities": {
      "setWindowRect": true
    },
    "sessionId": "8e2f1a4b-3c5d-4e6f-a7b8-c9d0e1f2a3b4"
  }
}
```

## See also

- [List of WebDriver capabilities](/en-US/docs/Web/WebDriver/Reference/Capabilities)
- [Get Window Rect](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetWindowRect) command
- [Set Window Rect](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/SetWindowRect) command
- [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) command
