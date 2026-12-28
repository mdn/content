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

This header is independent of [CORS](/en-US/docs/Web/HTTP/Guides/CORS).
Passing the CORS check doesn't grant access to detailed timing information.
Conversely, `Timing-Allow-Origin` doesn't expose properties that describe the response itself, such as its body size, content type, or status code.

For navigations, this header also controls whether the number of redirects is exposed to the destination document through {{domxref("PerformanceNavigationTiming.redirectCount")}}.
If a navigation goes through a cross-origin redirect, `redirectCount` returns `0` unless every redirect response in the chain includes `Timing-Allow-Origin` with a value of `*` or a list that includes the origin of the destination document.
See [Cross-origin redirects](/en-US/docs/Web/API/Performance_API/Navigation_timing#cross-origin_redirects) in the Navigation timing guide for more information.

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

### Exposing the redirect count of a navigation

Suppose a link on `https://example.com/` points to `https://go.example.net/docs`, which redirects to `https://example.org/docs`.
To allow the destination document to see the redirect in {{domxref("PerformanceNavigationTiming.redirectCount")}}, the redirect response must allow the origin of the destination document, `https://example.org`:

```http
HTTP/1.1 302 Found
Location: https://example.org/docs
Timing-Allow-Origin: https://example.org
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("PerformanceResourceTiming")}}
- [Resource Timing API](/en-US/docs/Web/API/Performance_API/Resource_timing)
- {{domxref("PerformanceNavigationTiming")}}
- [Navigation timing](/en-US/docs/Web/API/Performance_API/Navigation_timing)
- {{HTTPHeader("Server-Timing")}} header
- {{HTTPHeader("Vary")}} header
