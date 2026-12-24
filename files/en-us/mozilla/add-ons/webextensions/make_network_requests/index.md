---
title: Make network requests
slug: Mozilla/Add-ons/WebExtensions/Make_network_requests
page-type: guide
sidebar: addonsidebar
---

Making network requests from extension scripts is a common task. However, the behavior of these requests may not match your expectations if you've made network requests in your other web development. Differences in how browsers handle origins, permissions, cross-origin restrictions, and content security policies (CSP) across extension contexts can lead to unexpected failures or security vulnerabilities. This guide explains how network requests work in different extension contexts and how to make them safely.

Extensions can use the [`fetch()`](/en-US/docs/Web/API/Fetch_API) API to send and receive data from remote servers. How a request behaves depends on where it originates: an extension page, a background script, a service worker, or a content script.

## Requests from extension contexts

An extension context is any document or worker whose origin is the extension's origin, such as a background page, service worker, popup, sidebar, or an extension page opened in a tab. Requests from extension contexts behave like this:

- [Extensions can fetch their bundled resources without additional permissions.](#fetching_extension_resources)
- [Requests to other origins depend on whether the extension has host permissions for the target.](#cross-origin_requests)

### Fetching extension resources

A script running in an extension context can use `fetch()` to retrieve resources bundled in the extension without requesting any additional permissions. For example, if an extension contains a JSON file named `config.json` in the `config_resources/` folder, the extension can retrieve the file's contents like this:

```js
const response = await fetch("/config_resources/config.json");
const jsonData = await response.json();
```

### Cross-origin requests

When an extension context fetches a resource from another origin, such as `https://www.mozilla.org`, how the browser handles the request depends on whether the extension has the appropriate [host permissions](/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/host_permissions).

When the extension **has** host permissions for the target, the `Origin` header is not included in `GET` and `HEAD` requests, mirroring the behavior of a same-origin request. This behavior means the server treats the request as if it came from the same origin.

When the extension **does not** have host permissions, the extension's origin is included in the `Origin` header, and the request is treated as a cross-origin request. The request succeeds only if the server's [CORS](/en-US/docs/Web/HTTP/Guides/CORS) policy allows it.

Because an extension with host permissions can make requests to many origins (potentially to all web origins when you set host permissions to `"https://*/*"`), take care not to undermine the privacy protections browsers give web pages. See [Respect the partitioning of web pages](#respect_the_partitioning_of_web_pages).

## Requests from content scripts

[Content scripts](/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_scripts) can run in either the MAIN world or the ISOLATED world, and the behavior of `fetch()` differs depending on which world the script runs in and which manifest version the extension uses:

- [Requests from MAIN world content scripts behave as if the web page made them.](#main_world_content_scripts)
- [The behavior of requests from ISOLATED world content scripts varies between browsers and manifest versions.](#isolated_world_content_scripts)

### MAIN world content scripts

Requests initiated by MAIN world content scripts behave exactly as if the web page itself made them. This behavior includes resource path resolution, cookies, cross-origin restrictions (CORS, CORB, COOP, COEP, etc.), and the page's content security policy. The extension's host permissions do not affect these requests.

### ISOLATED world content scripts

The behavior of `fetch()` in ISOLATED world content scripts varies between browsers and manifest versions:

- **Firefox (Manifest V2):** `fetch()` operates independently of the web page's CSP. It can also perform cross-origin requests when the extension has host permissions. However, CORS doesn't work in MV2 content scripts when the extension doesn't have host permissions ([Firefox bug 1605197](https://bugzil.la/1605197)).
- **Firefox (Manifest V3):** `fetch()` behaves identically to the web page's `fetch()` and follows the page's constraints, including CSP and CORS rules, independently of the extension's host permissions.
- **Chrome (Manifest V3):** Requests must be allowed by the browser's content security policy for isolated world scripts. Many DOM APIs are covered by the extension's CSP rather than the web page's CSP ([crbug 896041](https://crbug.com/896041)).

> [!NOTE]
> ISOLATED world content scripts don't inherit modifications made by the page to the global `fetch()` or `XMLHttpRequest` functions or their prototype chains. The browser provides a clean copy of these APIs.

See [CSP for content scripts in the Content Security Policy article](/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_Security_Policy#csp_for_content_scripts) for more details.

## Requesting cross-origin permissions

To grant an extension context access to servers outside the extension's origin, add [match patterns](/en-US/docs/Mozilla/Add-ons/WebExtensions/Match_patterns) matching the target host names to the [`host_permissions`](/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/host_permissions) or [`optional_host_permissions`](/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/optional_host_permissions) keys in the manifest file.

```json
{
  "name": "My extension",
  "host_permissions": ["https://www.mozilla.org/"]
}
```

Host permission values can be specific URLs or broader match patterns:

- `"https://www.mozilla.org/"` — one host
- `"https://*.mozilla.org/"` — all subdomains of mozilla.org
- `"https://mozilla.org/*"` — mozilla.org with any path
- `"https://*/"` — all reachable domains over HTTPS

Only the host portion of the [match pattern](/en-US/docs/Mozilla/Add-ons/WebExtensions/Match_patterns) is relevant for granting network access; any path information is ignored.

Access is granted by host and scheme. If an extension wants both secure (`https:`) and non-secure (`http:`) access to a host, it must declare separate permissions for each scheme, or use a wildcard scheme (`*://www.mozilla.org/`), or the broader `<all_urls>` match pattern.

> [!NOTE]
> When using Manifest V3 in Firefox, HTTP requests from extension contexts (but not content scripts) are automatically upgraded to HTTPS. This is because the default CSP contains `upgrade-insecure-requests`. See [Default content security policy in the Content Security Policy article](/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_Security_Policy#default_content_security_policy) for details.

## Security considerations

Host permissions let an extension read data from, and send data to, origins that web pages can't access. This section describes common mistakes that expose this capability to web pages or network attackers, or weaken the privacy protections that browsers give web pages. To avoid these mistakes:

- [Don't trust remotely fetched data.](#dont_trust_remotely_fetched_data)
- [Validate messages from content scripts.](#validate_messages_from_content_scripts)
- [Account for redirects.](#account_for_redirects)
- [Restrict the destinations an extension can connect to.](#restrict_the_destinations_an_extension_can_connect_to)
- [Prefer HTTPS over HTTP.](#prefer_https_over_http)
- [Respect the partitioning of web pages.](#respect_the_partitioning_of_web_pages)

### Don't trust remotely fetched data

Treat data retrieved with `fetch()` as untrusted, even when it comes from a server you control. The server could be compromised or, for HTTP requests, a network attacker could modify the response.

The extension's default [content security policy](/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_Security_Policy) (CSP) limits the risk of [cross-site scripting](/en-US/docs/Web/Security/Attacks/XSS) (XSS) in extension pages, because it blocks inline and remote scripts. In content scripts, how CSP is applied and enforced varies between browsers and manifest versions. Either way, validate data before using it, and don't use APIs such as `innerHTML` that parse data as HTML. For example:

```js example-bad
const response = await fetch("https://api.example.com/data.json");
const jsonData = await response.json();
// Avoid: innerHTML parses the data as HTML.
document.getElementById("resp").innerHTML = jsonData;
```

Instead, use APIs that treat the data as text:

```js example-good
const response = await fetch("https://api.example.com/data.json");
const jsonData = await response.json();
// textContent doesn't parse HTML.
document.getElementById("resp").textContent = jsonData;
```

See [Safely insert external content into a page](/en-US/docs/Mozilla/Add-ons/WebExtensions/Safely_inserting_external_content_into_a_page) for more information.

### Validate messages from content scripts

Content scripts run in the same process as the web page they're injected into. If that process is compromised, an attacker can send messages that appear to come from your content script. Treat these messages with suspicion, and don't let a content script ask the extension to fetch an arbitrary URL. See [Content script security](/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_scripts#content_script_security) for more information.

Consider an example where an extension performs a cross-origin request so a content script can get an item's price. An insecure approach is for the content script to specify the exact resource fetched by the background script:

In the background script:

```js example-bad
browser.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  if (request.contentScriptQuery == "fetchUrl") {
    // WARNING: SECURITY PROBLEM - a malicious web page may abuse
    // the message handler to get access to arbitrary cross-origin
    // resources.
    fetch(request.url)
      .then((response) => response.text())
      .then((text) => sendResponse(text))
      .catch((error) => console.error(error));
    return true; // Responds asynchronously.
  }
});
```

In the content script:

```js example-bad
browser.runtime
  .sendMessage({
    contentScriptQuery: "fetchUrl",
    url: "https://another-site.com/price-query?itemId=12345",
  })
  .then((response) => parsePrice(response));
```

In this code, the content script can ask the extension to fetch any URL the extension has access to. An attacker could forge messages and trick the extension into providing access to cross-origin resources.

Instead, design message handlers that limit the resources fetched. In this more secure example, only the `itemId` is provided by the content script, not the full URL:

```js example-good
browser.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  if (request.contentScriptQuery == "queryPrice") {
    // Validate the itemId's type
    if (typeof request.itemId !== "number") {
      throw new TypeError(
        `queryPrice expected a value of type 'number' but received '${typeof request.itemId}'`,
      );
    }
    const url = `https://another-site.com/price-query?itemId=${encodeURIComponent(request.itemId)}`;
    fetch(url)
      .then((response) => response.text())
      .then((text) => parsePrice(text))
      .then((price) => sendResponse(price))
      .catch((error) => console.error(error));
    return true; // Responds asynchronously.
  }
});
```

And in the content script:

```js example-good
browser.runtime
  .sendMessage({ contentScriptQuery: "queryPrice", itemId: 12345 })
  .then((price) => console.log(price));
```

### Account for redirects

Validating the URL you pass to `fetch()` isn't enough: the server can redirect the request to another URL, and an extension with host permissions can read the response from any host it has permission for. Decide whether your extension needs to follow redirects and, if it does, which destinations are acceptable:

- If you don't need redirects, set the [`redirect`](/en-US/docs/Web/API/Request/redirect) option to `"error"`. `fetch()` then rejects if the server responds with a redirect.

  ```js
  const response = await fetch("https://api.example.com/data.json", {
    redirect: "error",
  });
  ```

- If you expect redirects, check that the final URL of the response, given by [`Response.url`](/en-US/docs/Web/API/Response/url), is one you expect.

  ```js
  const response = await fetch("https://api.example.com/data.json");
  if (new URL(response.url).origin !== "https://api.example.com") {
    throw new Error("Unexpected redirect");
  }
  ```

The URLs of intermediate redirects aren't available through `fetch()`. To limit every URL a request can reach, including intermediate redirects, restrict the destinations the extension can connect to.

### Restrict the destinations an extension can connect to

You can use a content security policy to limit the destinations an extension can connect to. The {{CSP("connect-src")}} directive controls which URLs `fetch()` can load, and the browser checks it for each redirect. There are several ways to apply it:

- To apply a policy to all extension pages, use the [`content_security_policy`](/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/content_security_policy) manifest key. For example, this policy allows the extension to fetch its own resources and resources from `https://api.example.com` only:

  ```json
  {
    "content_security_policy": {
      "extension_pages": "script-src 'self'; connect-src 'self' https://api.example.com; upgrade-insecure-requests;"
    }
  }
  ```

  In Firefox, the default Manifest V3 policy sets [`upgrade-insecure-requests`](/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/upgrade-insecure-requests) to automatically upgrade network requests to `http:` to use `https:`. So, unless you explicitly want to access `http:` addresses, include the directive in any custom content security policy. See [Upgrade insecure network requests in Manifest V3](/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_Security_Policy#upgrade_insecure_network_requests_in_manifest_v3).

- To restrict a specific extension page further, including a background page but not a service worker, add a [`<meta http-equiv="Content-Security-Policy">`](/en-US/docs/Web/HTML/Reference/Elements/meta/http-equiv) element to the page. The page is then subject to both the extension's CSP and the policy in the `<meta>` element.

  ```html
  <meta
    http-equiv="Content-Security-Policy"
    content="connect-src https://api.example.com" />
  ```

- You can also insert the `<meta>` element dynamically. For example, you can make a request from an `iframe` whose document has a dynamically inserted policy that only allows the expected origin. Requests from the frame are then subject to its parent's CSP and the inserted policy. For an example of this technique used in a content script, see [this example from the "Don't track me Google" extension](https://github.com/Rob--W/dont-track-me-google/blob/3cc9c8cade446b527dcf901a77d376a733548624/contentscript.js#L483-L508).

### Prefer HTTPS over HTTP

Take care with resources retrieved using HTTP. If someone uses your extension on a hostile network, a network attacker (a.k.a., the ["man-in-the-middle"](/en-US/docs/Glossary/MitM)) could modify the response and potentially attack your extension. Use HTTPS whenever possible.

In Firefox, Manifest V3 extensions upgrade HTTP requests made from extension contexts to HTTPS by default. This upgrade doesn't apply to requests from content scripts. See [Upgrade insecure network requests in Manifest V3](/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_Security_Policy#upgrade_insecure_network_requests_in_manifest_v3) for details.

### Respect the partitioning of web pages

Browsers partition cookies, storage, and caches by top-level site so that a site can't track a user's activity on other sites. See [State partitioning](/en-US/docs/Web/Privacy/Guides/State_Partitioning) for details. Requests from extension contexts aren't tied to the web page they're made for, so they don't automatically get this partitioning (see [Firefox bug 1670278](https://bugzil.la/1670278)).

When your extension makes a request on behalf of a frame, take care not to break the partitioning of web pages. Such requests include those made in response to a content script message, a {{WebExtAPIRef("webNavigation")}} or {{WebExtAPIRef("webRequest")}} event, or from an extension frame embedded in a web page. For example:

- Don't send cookies associated with one site in a request made on behalf of a page on another site. If a request doesn't need cookies, set the [`credentials`](/en-US/docs/Web/API/RequestInit#credentials) option to `"omit"`.
- Don't reuse data fetched on behalf of one site when responding to a request made on behalf of another site.

See also [`SameSite` cookies](/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie#samesitesamesite-value).
