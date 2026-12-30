---
title: "Request: duplex property"
short-title: duplex
slug: Web/API/Request/duplex
page-type: web-api-instance-property
browser-compat: api.Request.duplex
---

{{APIRef("Fetch API")}}{{AvailableInWorkers}}

The **`duplex`** read-only property of the {{domxref("Request")}} interface returns the duplex mode of the request.

The specification allows only half-duplex requests, which means that the browser must send the entire request before processing the response.

## Value

A string with the following possible value:

- `"half"`
  - : The browser must send the entire request before processing the response.

## Examples

### Checking a request's duplex mode

```js
const stream = new ReadableStream({/* ... */});
const request = new Request("/upload", {
  method: "POST",
  body: stream,
  duplex: "half", // Required for streaming requests
});

console.log(request.duplex); // "half"
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Fetch API](/en-US/docs/Web/API/Fetch_API)
- {{domxref("Request.Request", "Request()")}} constructor
- [`RequestInit.duplex`](/en-US/docs/Web/API/RequestInit#duplex) in request options
- [Streaming the request body](/en-US/docs/Web/API/Fetch_API/Using_Fetch#streaming_the_request_body)
