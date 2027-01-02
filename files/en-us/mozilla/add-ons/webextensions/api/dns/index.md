---
title: dns
slug: Mozilla/Add-ons/WebExtensions/API/dns
page-type: webextension-api
browser-compat: webextensions.api.dns
sidebar: addonsidebar
---

Enables an extension to resolve domain names and configure the browser's DNS over HTTPS (DoH) settings.

To use this API, an extension must request the "dns" [permission](/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/permissions) in its [`manifest.json`](/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json) file. To use {{WebExtAPIRef("dns.dohSettings")}}, an extension also needs the "proxy" permission.

> [!NOTE]
> DNS will fail with NS_ERROR_UNKNOWN_PROXY_HOST if proxying DNS over socks is enabled.

## Properties

- {{WebExtAPIRef("dns.dohSettings")}}
  - : A {{WebExtAPIRef("types.BrowserSetting", "BrowserSetting")}} object used to change the browser's DNS over HTTPS settings.

## Functions

- {{WebExtAPIRef("dns.resolve()")}}
  - : Resolves the given hostname to a DNS record.

{{WebExtExamples("h2")}}

## Browser compatibility

{{Compat}}
