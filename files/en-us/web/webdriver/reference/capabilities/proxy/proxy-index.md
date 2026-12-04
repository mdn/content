---
title: proxy
slug: Web/WebDriver/Reference/Capabilities/proxy
page-type: webdriver-capability
sidebar: webdriver
---

The **`proxy` capability** defines the session's proxy configuration. It is a JSON object, and it has effect for the lifetime of the session.

The object always carries a `proxyType`, which selects how the browser connects:

- `direct`: connect directly, without a proxy.
- `system`: use the proxy configuration of the operating system.
- `pac`: read the proxy configuration from a proxy autoconfiguration file, whose address is given by `proxyAutoconfigUrl`.
- `autodetect`: detect the proxy configuration automatically.
- `manual`: use the proxy servers named in the object, such as `httpProxy` for HTTP traffic and `httpsProxy` for HTTPS traffic, each with its port where one applies.

## Example

Requesting a session that sends its HTTP and HTTPS traffic through a proxy on the local network:

Request:

```http
POST /session HTTP/1.1
{"capabilities": {"alwaysMatch": {"proxy": {"proxyType": "manual", "httpProxy": "192.168.1.10:8080", "httpsProxy": "192.168.1.10:8080"}}}}
```

Response:

```json
{
  "value": {
    "capabilities": {
      "proxy": {
        "proxyType": "manual",
        "httpProxy": "192.168.1.10:8080",
        "httpsProxy": "192.168.1.10:8080"
      }
    },
    "sessionId": "8e2f1a4b-3c5d-4e6f-a7b8-c9d0e1f2a3b4"
  }
}
```

## See also

- [List of WebDriver capabilities](/en-US/docs/Web/WebDriver/Reference/Capabilities)
- [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) command
