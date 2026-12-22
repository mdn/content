---
title: "Request: body property"
short-title: body
slug: Web/API/Request/body
page-type: web-api-instance-property
browser-compat: api.Request.body
---

{{APIRef("Fetch API")}}{{AvailableInWorkers}}

The **`body`** read-only property of the {{domxref("Request")}} interface returns a {{domxref("ReadableStream")}} containing the body of the request, or `null` if the request has no body.

## Value

A {{domxref("ReadableStream")}}, or [`null`](/en-US/docs/Web/JavaScript/Reference/Operators/null) if the request has no body.

## Description

The body is set using the [`body`](/en-US/docs/Web/API/RequestInit#body) option of the {{domxref("Request.Request", "Request()")}} constructor or the {{domxref("Window.fetch()", "fetch()")}} method. You can supply it as one of several types, such as a string, a {{domxref("Blob")}}, or a {{domxref("FormData")}} object, but this property always returns it as a stream of bytes. If you supply the body as a `ReadableStream`, this property returns that same stream.

A request that uses the `GET` or `HEAD` method can't have a body, so this property is always `null` for these requests.

Once you read from the stream, the body is used up: {{domxref("Request.bodyUsed")}} becomes `true`, and the request can't be sent with `fetch()`.

## Examples

### Getting the body of a request

In this example, the body is supplied as a string, and `body` returns a stream containing the string's bytes.

```js
const request = new Request("/myEndpoint", {
  method: "POST",
  body: "Hello world",
});

request.body; // ReadableStream
```

### Getting a streamed body

In this example, the body is supplied as a `ReadableStream`, so `body` returns the same stream.

```js
const stream = new ReadableStream({
  start(controller) {
    controller.enqueue(new TextEncoder().encode("Hello world"));
    controller.close();
  },
});

const request = new Request("/upload", {
  method: "POST",
  body: stream,
  duplex: "half",
});

console.log(request.body === stream); // true
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("Request.bodyUsed")}}
- {{domxref("Request.duplex")}}
- [Streaming the request body](/en-US/docs/Web/API/Fetch_API/Using_Fetch#streaming_the_request_body)
