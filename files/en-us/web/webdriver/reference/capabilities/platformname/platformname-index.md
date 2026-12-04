---
title: platformName
slug: Web/WebDriver/Reference/Capabilities/platformName
page-type: webdriver-capability
sidebar: webdriver
---

The **`platformName` capability** identifies the operating system of the endpoint node. It is a string, such as `windows`, `mac`, or `linux`.

The remote end returns it in the capabilities of the created session, where it names the operating system the browser is running on. A client can also request it when creating a [new session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) to ask for a session on a particular operating system, for example when selecting a configuration from a grid of machines; if the remote end cannot provide that operating system, session creation fails.

## Example

Requesting a session on Linux:

Request:

```http
POST /session HTTP/1.1
{"capabilities": {"alwaysMatch": {"platformName": "linux"}}}
```

Response:

```json
{
  "value": {
    "capabilities": {
      "platformName": "linux"
    },
    "sessionId": "8e2f1a4b-3c5d-4e6f-a7b8-c9d0e1f2a3b4"
  }
}
```

## See also

- [List of WebDriver capabilities](/en-US/docs/Web/WebDriver/Reference/Capabilities)
- [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) command
