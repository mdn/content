---
title: browserVersion
slug: Web/WebDriver/Reference/Capabilities/browserVersion
page-type: webdriver-capability
sidebar: webdriver
---

The **`browserVersion` capability** identifies the version of the user agent. It is a string, such as `133.0`.

The remote end returns it in the capabilities of the created session, alongside [`browserName`](/en-US/docs/Web/WebDriver/Reference/Capabilities/browserName), where it gives the version of the browser that is providing the session. A client can also request it when creating a [new session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) to ask for a specific browser version; if the remote end cannot provide that version, session creation fails.

## Example

Requesting a session from a specific version of Firefox:

Request:

```http
POST /session HTTP/1.1
{"capabilities": {"alwaysMatch": {"browserName": "firefox", "browserVersion": "133.0"}}}
```

Response:

```json
{
  "value": {
    "capabilities": {
      "browserName": "firefox",
      "browserVersion": "133.0"
    },
    "sessionId": "8e2f1a4b-3c5d-4e6f-a7b8-c9d0e1f2a3b4"
  }
}
```

## See also

- [List of WebDriver capabilities](/en-US/docs/Web/WebDriver/Reference/Capabilities)
- [browserName](/en-US/docs/Web/WebDriver/Reference/Capabilities/browserName) capability
- [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) command
