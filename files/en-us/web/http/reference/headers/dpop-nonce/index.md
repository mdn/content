---
title: DPoP-Nonce header
short-title: DPoP-Nonce
slug: Web/HTTP/Reference/Headers/DPoP-Nonce
page-type: http-header
spec-urls: https://www.rfc-editor.org/rfc/rfc9449.html#section-8
sidebar: http
---

The HTTP **`DPoP-Nonce`** {{Glossary("response header")}} is sent by an authorization server or a resource server to provide an opaque nonce that the client must include in the `nonce` claim of its next DPoP proof (see the {{HTTPHeader("DPoP")}} header).
Servers use nonces to limit the lifetime of DPoP proofs and to prevent a client from creating proofs for use far in the future.

A server can require a nonce at any time.
When a request arrives without a valid nonce, the server rejects it and includes a fresh `DPoP-Nonce` header in the response:

- An authorization server answers with a `400 Bad Request` JSON error whose `error` is `use_dpop_nonce`.
- A resource server answers with `401 Unauthorized` and `WWW-Authenticate: DPoP error="use_dpop_nonce"`.

The client retries the request with a proof that includes the nonce.
A response must never contain more than one `DPoP-Nonce` header.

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
DPoP-Nonce: <nonce>
```

## Directives

- `<nonce>`
  - : An opaque, unpredictable string chosen by the server.
    It is included in the `nonce` claim of the next DPoP proof and has no meaning for the client.

## Examples

An authorization server requires a nonce for a token request:

```http
HTTP/1.1 400 Bad Request
DPoP-Nonce: eyJ7S_zG.eyJH0-Z.HX4w-7v

{
 "error": "use_dpop_nonce",
 "error_description": "Authorization server requires nonce in DPoP proof"
}
```

The client retries the token request with a DPoP proof whose payload includes `"nonce": "eyJ7S_zG.eyJH0-Z.HX4w-7v"`.

## Specifications

{{Specifications}}

## Browser compatibility

This header has no specification-defined browser integration ("browser compatibility" does not apply).
When a web application needs to read it through [CORS](/en-US/docs/Web/HTTP/Guides/CORS), the server must list `DPoP-Nonce` in the {{HTTPHeader("Access-Control-Expose-Headers")}} response header.

## See also

- {{HTTPHeader("DPoP")}}
- {{HTTPHeader("WWW-Authenticate")}}
- [HTTP authentication](/en-US/docs/Web/HTTP/Guides/Authentication)
- [OAuth 2.0 Demonstrating Proof of Possession (DPoP)](https://www.rfc-editor.org/rfc/rfc9449.html)
