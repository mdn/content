---
title: "PerformanceResourceTiming: redirectEnd property"
short-title: redirectEnd
slug: Web/API/PerformanceResourceTiming/redirectEnd
page-type: web-api-instance-property
browser-compat: api.PerformanceResourceTiming.redirectEnd
---

{{APIRef("Performance API")}}{{AvailableInWorkers}}

The **`redirectEnd`** read-only property returns a {{domxref("DOMHighResTimeStamp","timestamp")}} immediately after receiving the last byte of the response of the last redirect.

## Value

The `redirectEnd` property can have the following values:

- A {{domxref("DOMHighResTimeStamp","timestamp")}} immediately after receiving the last byte of the response of the last redirect.
- `0` if there is no redirect.
- `0` if there is a redirect, but its time is not exposed because of cross-origin restrictions.

## Description

For resources, the time is always exposed if all of the redirects and the final response are same-origin. Otherwise, the time is exposed only if the cross-origin responses, and any responses after them, use the {{HTTPHeader("Timing-Allow-Origin")}} header to allow the origin that requested the resource. See [Cross-origin restrictions](/en-US/docs/Web/API/PerformanceResourceTiming#cross-origin_restrictions) for more information.

For {{domxref("PerformanceNavigationTiming")}} entries, the time of a cross-origin redirect is exposed only if every redirect response allows the origin of the document that is finally loaded. See [Cross-origin redirects](/en-US/docs/Web/API/PerformanceNavigationTiming#cross-origin_redirects) for more information.

To get the number of redirects, use {{domxref("PerformanceNavigationTiming.redirectCount")}}.

## Examples

### Measuring redirection time

The `redirectEnd` and {{domxref("PerformanceResourceTiming.redirectStart", "redirectStart")}} properties can be used to measure how long the redirection takes.

```js
const redirect = entry.redirectEnd - entry.redirectStart;
```

Example using a {{domxref("PerformanceObserver")}}, which notifies of new `resource` performance entries as they are recorded in the browser's performance timeline. Use the `buffered` option to access entries from before the observer creation.

```js
const observer = new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    const redirect = entry.redirectEnd - entry.redirectStart;
    if (redirect > 0) {
      console.log(`${entry.name}: Redirect time: ${redirect}ms`);
    }
  });
});

observer.observe({ type: "resource", buffered: true });
```

Example using {{domxref("Performance.getEntriesByType()")}}, which only shows `resource` performance entries present in the browser's performance timeline at the time you call this method:

```js
const resources = performance.getEntriesByType("resource");
resources.forEach((entry) => {
  const redirect = entry.redirectEnd - entry.redirectStart;
  if (redirect > 0) {
    console.log(`${entry.name}: Redirect time: ${redirect}ms`);
  }
});
```

### Cross-origin timing information

If the value of the `redirectEnd` property is `0`, there might not have been a redirect, or its time might not be exposed because of cross-origin restrictions.

For example, suppose a page on `https://developer.mozilla.org` loads an image from `https://example.com`, which redirects to another URL on `https://example.com`. To expose the time of the redirect to the page, both the redirect response and the final response must allow the page's origin:

```http
Timing-Allow-Origin: https://developer.mozilla.org
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("PerformanceNavigationTiming.redirectCount")}}
- {{HTTPHeader("Timing-Allow-Origin")}}
