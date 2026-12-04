---
title: browserName
slug: Web/WebDriver/Reference/Capabilities/browserName
page-type: webdriver-capability
sidebar: webdriver
---

The **`browserName` capability** identifies the user agent. It is a string, such as `firefox` or `chrome`.

The remote end returns it in the capabilities of the created session, where it names the browser that is providing the session. A client can also request it when creating a [new session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) to say which browser it wants; if the remote end cannot provide that browser, session creation fails.

## Example

Requesting a session from Firefox:

Request:

```http
POST /session HTTP/1.1
{"capabilities": {"alwaysMatch": {"browserName": "firefox"}}}
```

Response:

```json
{
  "value": {
    "capabilities": {
      "browserName": "firefox"
    },
    "sessionId": "8e2f1a4b-3c5d-4e6f-a7b8-c9d0e1f2a3b4"
  }
}
```

## See also

- [List of WebDriver capabilities](/en-US/docs/Web/WebDriver/Reference/Capabilities)
- [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) command
