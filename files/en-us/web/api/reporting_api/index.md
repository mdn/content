---
title: Reporting API
slug: Web/API/Reporting_API
page-type: web-api-overview
browser-compat: api.ReportingObserver
spec-urls:
  - https://w3c.github.io/reporting/#intro
  - https://w3c.github.io/webappsec-csp/#CSPViolationReport
  - https://wicg.github.io/crash-reporting/
  - https://wicg.github.io/deprecation-reporting/#deprecationreportbody
  - https://wicg.github.io/intervention-reporting/#intervention-report
  - https://html.spec.whatwg.org/multipage/browsers.html#embedder-policy-checks
  - https://html.spec.whatwg.org/multipage/browsers.html#coep
---

{{DefaultAPISidebar("Reporting API")}}{{AvailableInWorkers}}

The Reporting API provides a generic reporting mechanism for web applications to use to make reports available based on various platform features (for example [Content Security Policy](/en-US/docs/Web/HTTP/Guides/CSP), [Permissions-Policy](/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy), or feature deprecation reports) in a consistent manner.

## Concepts and usage

There are several different features and problems on the web platform that generate information useful to web developers when they are trying to fix bugs or improve their websites in other ways. Such information can include:

- [Content Security Policy](/en-US/docs/Web/HTTP/Guides/CSP) violations.
- [Permissions-Policy](/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy) violations.
- [Integrity-Policy](/en-US/docs/Web/HTTP/Reference/Headers/Integrity-Policy) violations.
- [Cross-Origin-Embedder-Policy](/en-US/docs/Web/HTTP/Reference/Headers/Cross-Origin-Embedder-Policy) violations.
- Deprecated feature usage (when you are using something that will stop working soon in browsers).
- Occurrence of crashes.
- Occurrence of user-agent interventions (when the browser blocks something your code is trying to do because it is deemed a security risk for example, or just plain annoying, like auto-playing audio).

The purpose of the Reporting API is to provide a consistent reporting mechanism that can be used to make such information available to developers in the form of reports represented by JavaScript objects.

Reports can be retrieved via JavaScript reporting observers or sent to a remote server endpoint.
The types of reports and the two reporting approaches are detailed in the sections below.

### Report types

Reports sent to reporting observers are instances of dictionary objects.
These all have `type`, `url`, and `body` properties, where the `type` indicates the type of report, and the `body` is specific to the report type.

Reports sent to reporting endpoints are essentially the same.
The only difference is that server reports are JSON serializations of the objects that have additional `user_agent` and `age` fields.

The following table lists the documented report types, their corresponding report dictionaries, and notes on the violation.
Note that, except for `crash` and `csp-hash` reports, all the listed reports are visible in observers and can be sent to server endpoints.
`crash` reports can't be observed in JavaScript because the observing page has crashed, and `csp-hash` reports are only sent to server endpoints.

| Type                           | Report object                                   | Notes                                                                                      |
| ------------------------------ | ----------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `coep`                         | {{domxref("COEPViolationReport")}}              | {{httpheader("Cross-Origin-Embedder-Policy")}} (COEP) violations                           |
| `coop`                         | `COOPViolationReport`                           | {{httpheader("Cross-Origin-Opener-Policy")}} (COOP) violations                             |
| `crash`                        | {{domxref("CrashReport")}}                      | Browser crash reports                                                                      |
| `csp-hash`                     | None (server only)                              | [CSP hash reports](/en-US/docs/Web/HTTP/Guides/CSP#monitoring_scripts_with_hash_reporting) |
| `csp-violation`                | {{domxref("CSPViolationReport")}}               | [Content Security Policy (CSP)](/en-US/docs/Web/HTTP/Guides/CSP) violations                |
| `deprecation`                  | {{domxref("DeprecationReport")}}                | Deprecated features used by the site.                                                      |
| `integrity-violation`          | {{domxref("IntegrityViolationReport")}}         | {{httpheader("Integrity-Policy")}} violations                                              |
| `intervention`                 | {{domxref("InterventionReport")}}               | Features blocked by the user agent, such as ads that significantly impact page performance |
| `permissions-policy-violation` | {{domxref("PermissionsPolicyViolationReport")}} | {{httpheader("Permissions-Policy")}} violations                                            |

A list of the types is also is given in the [`options.types`](/en-US/docs/Web/API/ReportingObserver/ReportingObserver#types) parameter passed to the `ReportingObserver()` constructor.

### Reporting observers

Reports can be obtained via {{domxref("ReportingObserver")}} objects created via JavaScript inside the website you are aiming to get reports on.
This method is not as failsafe as sending reports to the server because any page crash could stop you from retrieving the reports; it is, however, easier to set up, and more flexible.

A `ReportingObserver` object is created using the {{domxref("ReportingObserver.ReportingObserver", "ReportingObserver()")}} constructor, which is passed two parameters:

- A callback function with two parameters — an array of the reports available in the observer's report queue and a copy of the same `ReportingObserver` object, which allows observation to be controlled directly from inside the callback. The callback runs when observation starts.
- An options dictionary that allows you to specify the [types](/en-US/docs/Web/API/ReportingObserver/ReportingObserver#types) of reports to collect, and whether reports generated before the observer was created should be observable (`buffered: true`).

Methods are then available on the observer to start collecting reports ({{domxref("ReportingObserver.observe()")}}), retrieve the reports currently in the report queue ({{domxref("ReportingObserver.takeRecords()")}}), and disconnect the observer so it can no longer collect records ({{domxref("ReportingObserver.disconnect()")}}).

### Reporting server endpoints

Reports can also be sent to remote _server endpoints_ by the user agent in a `POST` operation with a {{HTTPHeader("Content-Type")}} of `application/reports+json`.
Most are serializations of the corresponding dictionary for each [report type](#report_types).
For example, CSP violation reports are a serialization of a {{domxref("CSPViolationReport")}} object.
The exception is `csp-hash` reports, which have no corresponding dictionary: their format is described in [Monitoring scripts with hash reporting](/en-US/docs/Web/HTTP/Guides/CSP#monitoring_scripts_with_hash_reporting).

Reports sent to endpoints can be retrieved independently of the running of the websites they relate to, which is useful — a crash for example could bring down a website and stop anything running, but a report could still be obtained to give the developer some clues as to why it happened.

> [!NOTE]
> There is no absolute guarantee of report delivery — a report could still fail to be collected if a serious error occurs.

The {{httpheader("Reporting-Endpoints")}} HTTP header is used to specify the name and URL for different endpoints that a user-agent has available to it for delivering reports.
The endpoints can then be specified within particular HTTP response headers to indicate the endpoint (or in some cases, endpoints) that associated reports will be delivered to.
Report types that don't have an associated HTTP header, such as `crash`, `deprecation`, and `intervention` reports, will usually send reports to the [`"default"` reporting endpoint](/en-US/docs/Web/HTTP/Reference/Headers/Reporting-Endpoints#default_reporting_endpoint) (this is just an endpoint named "default" specified using the `Reporting-Endpoints` header).

The mechanisms to specify server endpoints for each report type are listed below:

`coep`

- `report-to` parameter on {{HTTPHeader("Cross-Origin-Embedder-Policy")}} or {{HTTPHeader("Cross-Origin-Embedder-Policy-Report-Only")}}

`csp-violation`

- {{CSP("report-to")}} directive on {{HTTPHeader("Content-Security-Policy")}} or {{HTTPHeader("Content-Security-Policy-Report-Only")}}.

`csp-hash`

- {{CSP("report-to")}} directive on {{HTTPHeader("Content-Security-Policy")}} or {{HTTPHeader("Content-Security-Policy-Report-Only")}}, when the policy includes a [`'report-sha256'`, `'report-sha384'`, or `'report-sha512'`](/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy#report-hash_algorithm) keyword.

`integrity-violation`

- [`endpoints`](/en-US/docs/Web/HTTP/Reference/Headers/Integrity-Policy#endpoints) field in {{httpheader("Integrity-Policy")}} or {{httpheader("Integrity-Policy-Report-Only")}}

`permissions-policy-violation`

- `report-to` parameter on {{HTTPHeader("Permissions-Policy")}} or {{HTTPHeader("Permissions-Policy-Report-Only")}}
- [`"default"` endpoint](/en-US/docs/Web/HTTP/Reference/Headers/Reporting-Endpoints#default_reporting_endpoint)

`crash`

- `crash-reporting` endpoint
- `default` endpoint.

`deprecation`

- `default` endpoint.

`intervention`

- `default` endpoint.

##### XXXXX

| Type                           | Report object                                   | Local | Server | Notes                                                                                            |
| ------------------------------ | ----------------------------------------------- | ----- | ------ | ------------------------------------------------------------------------------------------------ |
| `coep`                         | {{domxref("COEPViolationReport")}}              | Y     | Y      | {{httpheader("Cross-Origin-Embedder-Policy")}} (COEP) violations                                 |
| `coop`                         | {{domxref("COOPViolationReport")}}              | Y     | Y      | {{httpheader("Cross-Origin-Opener-Policy")}} (COOP) violations                                   |
| `crash`                        | {{domxref("CrashReport")}}                      | N     | Y      | Browser crash reports                                                                            |
| `csp-violation`                | {{domxref("CSPViolationReport")}}               | Y     | Y      | [Content Security Policy (CSP)](/en-US/docs/Web/HTTP/Guides/CSP) violations                      |
| `deprecation`                  | {{domxref("DeprecationReport")}}                | Y     | Y      | Deprecated features used by the site.                                                            |
| `document-policy-violation`    | {{domxref("DocumentPolicyViolationReport")}}    | ??    | Y      | {{httpheader("Document-Policy")}} violations                                                     |
| `integrity-violation`          | {{domxref("IntegrityViolationReport")}}         | Y     | Y      | {{httpheader("Integrity-Policy")}} violations                                                    |
| `intervention`                 | {{domxref("InterventionReport")}}               | Y     | Y      | Features blocked by the user agent, for example, if an ad significantly impacts page performance |
| `network-error`                | {{domxref("NetworkErrorReport")}}               | Y     | N      | Network error report                                                                             |
| `permissions-policy-violation` | {{domxref("PermissionsPolicyViolationReport")}} | Y     | Y      | {{httpheader("Permissions-Policy")}} violations                                                  |

### Generating reports via WebDriver

The Reporting API spec also defines a Generate Test Report [WebDriver](/en-US/docs/Web/WebDriver) extension, which allows you to simulate report generation during automation. Reports generated via WebDriver are observed by any registered `ReportingObserver` objects present in the loaded website. This is not yet documented.

## Interfaces

- {{domxref("CrashReportContext")}}
  - : Provides methods enabling arbitrary data to be recorded for the current top-level browsing context, which is then added to a {{domxref("CrashReport")}} and sent to a reporting endpoint when a browser crash occurs.
- {{domxref("ReportingObserver")}}
  - : An object that can be used to collect and access reports as they are generated.

### Related interfaces

- {{domxref("SecurityPolicyViolationEvent")}}
  - : Represents the event object of a `securitypolicyviolation` event fired on an element, document, or worker when its CSP is violated.
    This is defined as part of the HTTP [Content Security Policy (CSP)](/en-US/docs/Web/HTTP/Guides/CSP) specifications.

## Dictionaries

- {{domxref("COEPViolationReport")}}
  - : Contains details of a {{httpheader("Cross-Origin-Embedder-Policy")}} (COEP) violation.
- {{domxref("CrashReport")}}
  - : Contains details of a browser crash.
- {{domxref("CSPViolationReport")}}
  - : Contains details of a CSP violation.
    This is defined as part of the HTTP [Content Security Policy (CSP)](/en-US/docs/Web/HTTP/Guides/CSP) specifications.
- {{domxref("DeprecationReport")}}
  - : Contains details of deprecated web platform features that a website is using.
- {{domxref("InterventionReport")}}
  - : Contains details of an intervention report, which is generated when a request made by the website has been denied by the browser; e.g., for security reasons.
- {{domxref("IntegrityViolationReport")}}
  - : Contains information about a resource that was blocked because it did not meet the Subresource Integrity guarantees required by its {{httpheader("Integrity-Policy")}}, or that would be blocked for report-only policies set using {{httpheader("Integrity-Policy-Report-Only")}}.
    This is defined as part of the [Subresource Integrity](/en-US/docs/Web/Security/Defenses/Subresource_Integrity) specification.
- {{domxref("PermissionsPolicyViolationReport")}}
  - : Contains details of a {{httpheader("Permissions-Policy")}} violation.

## Related HTTP Headers

These HTTP response headers define the endpoints where reports are sent.

- {{HTTPHeader("Reporting-Endpoints")}}
  - : Sets the name and URL of reporting endpoints.
    These endpoints can be used in the `report-to` directive, which may be used with a number of HTTP headers including {{httpheader("Content-Security-Policy")}} or {{HTTPHeader("Content-Security-Policy-Report-Only")}}.
- {{HTTPHeader("Report-To")}} {{deprecated_inline}}
  - : No longer part of the Reporting API but still supported by some browsers. This sets the name and URL of reporting endpoint groups, which may be used with a number of HTTP headers especially for [Network Error Logging](/en-US/docs/Web/HTTP/Guides/Network_Error_Logging) that has not yet been updated to support `Reporting-Endpoints`. Other Reporting API reports should use `Reporting-Endpoints` instead for better future support.

## Examples

### Reporting deprecated features

This example shows how to observe `"deprecation"` reports within a page that triggers them using a {{domxref("ReportingObserver")}}.

Note we've chosen to display a `"deprecation"` report because it doesn't require that particular HTTP headers are set, and can therefore be run as an MDN live example.

```html hidden
<pre id="log"></pre>
```

```css hidden
#log {
  height: 200px;
  margin: 10px;
  overflow: scroll;
  padding: 0.5rem;
  border: 1px solid black;
}
```

```js hidden
const logElement = document.querySelector("#log");
function log(text) {
  logElement.innerText = `${logElement.innerText}${text}\n`;
  logElement.scrollTop = logElement.scrollHeight;
}
```

#### JavaScript

First we construct a new {{domxref("ReportingObserver")}} object to listen for reports with the type `"deprecation"`, passing a callback that will receive and log the reports.

```js
const options = {
  types: ["deprecation"],
  buffered: true,
};

const observer = new ReportingObserver((reports, observer) => {
  reports.forEach((report) => {
    log(JSON.stringify(report, null, 2));
  });
}, options);

// Start the observer
observer.observe();
```

We then call the following code which uses synchronous XHR (deprecated API).
Note that this is defined after the observer it triggers once the observer is running.

```js
const xhr = new XMLHttpRequest();
xhr.open("GET", "/", false); // false = synchronous (deprecated)
xhr.send();
```

#### Results

On browsers that support deprecation reports, a report should be displayed below.
Note that the `type` is `"deprecation"`.

{{EmbedLiveSample("reporting_deprecated_features", "100%", "280px")}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Content Security Policy](/en-US/docs/Web/HTTP/Guides/CSP)
- [`Permissions-Policy`](/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy)
