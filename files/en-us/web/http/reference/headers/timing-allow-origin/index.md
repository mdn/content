---
title: Timing-Allow-Origin header
short-title: Timing-Allow-Origin
slug: Web/HTTP/Reference/Headers/Timing-Allow-Origin
page-type: http-header
browser-compat: http.headers.Timing-Allow-Origin
sidebar: http
---

The HTTP **`Timing-Allow-Origin`** {{Glossary("response header")}} specifies origins that are allowed to see values of attributes retrieved via features of the [Resource Timing API](/en-US/docs/Web/API/Performance_API/Resource_timing) that are otherwise restricted for cross-origin resources.
Without it, the browser reports these values as zero, an empty string, or an empty array.
For the list of affected properties, see [Cross-origin restrictions](/en-US/docs/Web/API/PerformanceResourceTiming#cross-origin_restrictions) in the {{domxref("PerformanceResourceTiming")}} reference.

The browser checks this header on cross-origin responses: same-origin resources expose full timing information without it.

For cross-origin navigation redirects in [Navigation Timing](/en-US/docs/Web/API/Performance_API/Navigation_timing), the check applies in the forward direction toward the **destination** origin rather than the initiating origin.
When every redirect response in a navigation redirect chain sends a `Timing-Allow-Origin` header allowing `*` or the destination origin (and the request's referrer is not suppressed with `no-referrer` for document-initiated navigations), the destination document can read the actual {{domxref("PerformanceNavigationTiming.redirectCount")}} value instead of `0`.
The {{domxref("PerformanceResourceTiming.redirectStart", "redirectStart")}} and {{domxref("PerformanceResourceTiming.redirectEnd", "redirectEnd")}} properties of the navigation entry are exposed under the same conditions.
For more information, see [Cross-origin redirects and Timing-Allow-Origin](/en-US/docs/Web/API/PerformanceNavigationTiming#cross-origin_redirects_and_timing-allow-origin) in the {{domxref("PerformanceNavigationTiming")}} reference.

This header is independent of [CORS](/en-US/docs/Web/HTTP/Guides/CORS).
Passing the CORS check doesn't grant access to detailed timing information.
Conversely, `Timing-Allow-Origin` doesn't expose properties that describe the response itself, such as its body size, content type, or status code.

<table class="properties">
  <tbody>
    <tr>
      <th scope="row">Header type</th>
      <td>{{Glossary("Response header")}}</td>
    </tr>
  </tbody>
</table>

## Syntax

```http
Timing-Allow-Origin: *
Timing-Allow-Origin: <origin>, …, <originN>
```

## Directives

- `*` (wildcard)
  - : Any origin may see timing resources.
- `<origin>`
  - : Specifies a URI that may see the timing resources. You can specify multiple origins, separated by commas.

## Examples

### Using Timing-Allow-Origin

To allow any resource to see timing resources:

```http
Timing-Allow-Origin: *
```

To allow `https://developer.mozilla.org` to see timing resources, you can specify:

```http
Timing-Allow-Origin: https://developer.mozilla.org
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("PerformanceResourceTiming")}}
- {{domxref("PerformanceNavigationTiming.redirectCount")}}
- [Resource Timing API](/en-US/docs/Web/API/Performance_API/Resource_timing)
- [Navigation Timing](/en-US/docs/Web/API/Performance_API/Navigation_timing)
- {{HTTPHeader("Server-Timing")}} header
- {{HTTPHeader("Vary")}} header
