---
title: dns.dohSettings
slug: Mozilla/Add-ons/WebExtensions/API/dns/dohSettings
page-type: webextension-api-property
browser-compat: webextensions.api.dns.dohSettings
sidebar: addonsidebar
---

A {{WebExtAPIRef("types.BrowserSetting", "BrowserSetting")}} object used to change the browser's DNS over HTTPS (DoH) settings.

To use this setting, an extension must have the `"dns"` and `"proxy"` [permissions](/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/permissions). The `"proxy"` permission can be requested as an [optional permission](/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/optional_permissions). If the user removes the `"proxy"` permission, any change the extension made to the setting is cleared.

> [!NOTE]
> Changing DoH settings requires private browsing window access because the settings affect private and non-private windows. Whether an extension can access private browsing windows is under user control. See [Extensions in Private Browsing](https://support.mozilla.org/en-US/kb/extensions-private-browsing) for details. Your extension can check whether it has access to private browsing windows using {{WebExtAPIRef("extension.isAllowedIncognitoAccess")}}. If your extension doesn't have private window permission, calls to `dns.dohSettings.set()` throw an exception.

The underlying value is an object. When setting this object, all properties are optional. Any omitted properties take their default value.

- `mode` {{optional_inline}}
  - : `string`. The DNS resolution mode:
    - `"default"`: The browser decides whether to use DoH. This is the default value.
    - `"off"`: DoH isn't used.
    - `"doh-first"`: DoH is used, and the browser falls back to the operating system's DNS resolver if a DoH lookup fails.
    - `"doh-only"`: only DoH is used.

    Setting a mode other than `"default"` prevents the browser from automatically changing the DoH settings. For example, when it enables DoH by default for users in some regions.

- `url` {{optional_inline}}
  - : `string`. The URL of the DoH server. The URL must use the `https` scheme. When an empty string is set, the browser uses its default DoH server. Only permitted when `mode` is `"doh-first"` or `"doh-only"`. The default is an empty string.
- `bootstrapAddress` {{optional_inline}}
  - : `string`. The IPv4 or IPv6 address of the DoH server. When provided, the browser uses this address instead of using the operating system's DNS resolver to resolve the host name in `url`. Only permitted when `mode` is `"doh-first"` or `"doh-only"`.
- `excludedDomains` {{optional_inline}}
  - : `array` of `string`. Domains, including their subdomains, that are always resolved using the operating system's DNS resolver. Domains are converted to lowercase. Each domain must not contain whitespace or commas. The browser always resolves `localhost` and `local` domains using the operating system's DNS resolver.

`dns.dohSettings.set()` throws an exception if the DoH settings are locked by an [enterprise policy](https://firefox-admin-docs.mozilla.org/reference/policies/).

When the extension is disabled or uninstalled, the browser restores the DoH settings that were in place before the extension changed them, unless the user has changed them in the meantime. The browser's settings page lets the user see which extension controls their DNS over HTTPS settings and amend the settings.

## Examples

This example sets the browser to use only DoH with the specified server. The extension needs the `"dns"` and `"proxy"` permissions.

```js
async function setDoH() {
  await browser.dns.dohSettings.set({
    value: {
      mode: "doh-only",
      url: "https://doh.example.com/dns-query",
      excludedDomains: ["intranet.example.com"],
    },
  });
}
```

This example logs the current DoH settings and whether the extension can change them:

```js
async function logDoH() {
  const { value, levelOfControl } = await browser.dns.dohSettings.get({});
  console.log(`DoH mode: ${value.mode}, server: ${value.url}`);
  console.log(`Level of control: ${levelOfControl}`);
}
```

{{WebExtExamples}}

## Browser compatibility

{{Compat}}
