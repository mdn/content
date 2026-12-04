---
title: pageLoadStrategy
slug: Web/WebDriver/Reference/Capabilities/pageLoadStrategy
page-type: webdriver-capability
sidebar: webdriver
---

The **`pageLoadStrategy` capability** defines the session's page load strategy: how long the remote end waits before returning from a navigation command. It is a string, and it has effect for the lifetime of the session.

The possible values are:

- `normal`: wait until the load event has fired. This is the default.
- `eager`: wait until the DOMContentLoaded event has fired, without waiting for resources such as images and stylesheets to finish loading.
- `none`: return immediately, without waiting for the page to load.

## Example

Requesting a session that returns from navigation once the DOM is ready, rather than waiting for the full page load:

Request:

```http
POST /session HTTP/1.1
{"capabilities": {"alwaysMatch": {"pageLoadStrategy": "eager"}}}
```

Response:

```json
{
  "value": {
    "capabilities": {
      "pageLoadStrategy": "eager"
    },
    "sessionId": "8e2f1a4b-3c5d-4e6f-a7b8-c9d0e1f2a3b4"
  }
}
```

## See also

- [List of WebDriver capabilities](/en-US/docs/Web/WebDriver/Reference/Capabilities)
- [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) command
