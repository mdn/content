---
title: Timing-Allow-Origin header
short-title: Timing-Allow-Origin
slug: Web/HTTP/Reference/Headers/Timing-Allow-Origin
page-type: http-header
browser-compat: http.headers.Timing-Allow-Origin
sidebar: http
---

The HTTP **`Timing-Allow-Origin`** {{Glossary("response header")}} specifies origins that are allowed to see values of attributes retrieved via features of the [Resource Timing API](/en-US/docs/Web/API/Performance_API/Resource_timing) that are otherwise restricted for cross-origin resources.
It also controls whether a document can see information about cross-origin redirects that happened while navigating to it.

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

## Description

Without the header, the browser reports the restricted values as zero, an empty string, or an empty array.
For the list of affected properties, see [Cross-origin restrictions](/en-US/docs/Web/API/PerformanceResourceTiming#cross-origin_restrictions) in the {{domxref("PerformanceResourceTiming")}} reference.

For resources, the browser checks this header on cross-origin responses: same-origin resources expose full timing information without it.

For [navigations](/en-US/docs/Web/API/Performance_API/Navigation_timing), this header controls whether the final document can see information about intermediate cross-origin redirects, such as the number of redirects.
The information is exposed only if every redirect response in the chain has the header, even if the response is same-origin.
The header's value must be `*` or include the origin of the final document.
For the affected properties and other conditions, see [Cross-origin redirects](/en-US/docs/Web/API/PerformanceNavigationTiming#cross-origin_redirects) in {{domxref("PerformanceNavigationTiming")}}.

This header is independent of [CORS](/en-US/docs/Web/HTTP/Guides/CORS).
Passing the CORS check doesn't grant access to detailed timing information.
Conversely, `Timing-Allow-Origin` doesn't expose properties that describe the response itself, such as its body size, content type, or status code.

## Examples

### Using Timing-Allow-Origin

To allow any origin to see timing resources:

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
- {{HTTPHeader("Server-Timing")}} header
- {{HTTPHeader("Vary")}} header
- [Resource Timing API](/en-US/docs/Web/API/Performance_API/Resource_timing)
- [Navigation timing](/en-US/docs/Web/API/Performance_API/Navigation_timing)
