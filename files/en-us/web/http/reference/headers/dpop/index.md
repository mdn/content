---
title: DPoP header
short-title: DPoP
slug: Web/HTTP/Reference/Headers/DPoP
page-type: http-header
spec-urls: https://www.rfc-editor.org/rfc/rfc9449.html#section-4.1
sidebar: http
---

The HTTP **`DPoP`** {{Glossary("request header")}} carries a DPoP proof JWT for OAuth 2.0 Demonstrating Proof of Possession (DPoP).
DPoP binds an access token to a private key held by the client, so a stolen token is useless without that key.
The client sends the header on token requests to the authorization server, before an access token exists, and on requests that use the access token.
On protected resource requests, the header is sent together with the access token in the {{HTTPHeader("Authorization")}} header using the `DPoP` authentication scheme: `Authorization: DPoP <access-token>`.

A DPoP proof is a JSON Web Token (JWT) that the client signs with its private key.
The matching public key is embedded in the proof, and the server checks that it matches the key the access token is bound to (see {{rfc("9449")}}).
Each request that uses DPoP needs a new, unique proof.

The proof JWT has the media type `application/dpop+jwt` and the JOSE `typ` header `dpop+jwt`.
Server challenges use the {{HTTPHeader("WWW-Authenticate")}} header with the `DPoP` scheme, for example `WWW-Authenticate: DPoP algs="ES256 PS256"`.
An `error` parameter such as `invalid_token`, `invalid_dpop_proof` or `use_dpop_nonce` explains why a request was rejected.

<table class="properties">
  <tbody>
    <tr>
      <th scope="row">Header type</th>
      <td>{{Glossary("Request header")}}</td>
    </tr>
    <tr>
      <th scope="row">{{Glossary("Forbidden request header")}}</th>
      <td>No</td>
    </tr>
  </tbody>
</table>

## Syntax

```http
DPoP: <proof-jwt>
```

## Directives

- `<proof-jwt>`
  - : A signed JWT with the following JOSE header parameters:
    - `typ`: `dpop+jwt`.
    - `alg`: an asymmetric JWS algorithm, never `none` or a symmetric algorithm.
    - `jwk`: the public key of the client in JSON Web Key (JWK) format, without any private key material.

    The JWT payload contains at least these claims:
    - `jti`: a unique identifier for this proof, used by the server for replay detection.
    - `htm`: the HTTP method of the request.
    - `htu`: the request target URI, without query and fragment.
    - `iat`: the creation time of the proof.
    - `ath`: the base64url-encoded SHA-256 hash of the access token value, required when the request presents an access token.
    - `nonce`: a recent nonce from the server, required when the server sent a {{HTTPHeader("DPoP-Nonce")}} header.

## Examples

### Decoded DPoP proof

An example proof used with an access token on a resource request, shown decoded (the signature is omitted):

```json
{
  "typ": "dpop+jwt",
  "alg": "ES256",
  "jwk": {
    "kty": "EC",
    "x": "l8tFrhx-34tV3hRICRDY9zCkDlpBhF42UQUfWVAWBFs",
    "y": "9VE4jf_Ok_o64zbTTlcuNJajHmt6v9TDVrU0CdvGRDA",
    "crv": "P-256"
  }
}
.
{
  "jti": "e1j3V_bKic8-LAEB",
  "htm": "GET",
  "htu": "https://resource.example.org/protectedresource",
  "iat": 1562262618,
  "ath": "fUHyO2r2Z3DZ53EsNrWBb0xWXoaNy59IiKCAqksmQEo"
}
```

### DPoP-protected request

```http
GET /protectedresource HTTP/1.1
Host: resource.example.org
Authorization: DPoP Kz~8mXK1EalYznwH-LC-1fBAo.4Ljp~zsPE_NeO.gxU
DPoP: eyJ0eXAiOiJkcG9wK2p3dCIsImFsZyI6IkVTMjU2IiwiandrIjp7Imt0eSI6IkVDIiwieCI6Imw4dEZyaHgtMzR0VjNoUklDUkRZOXpDa0RscEJoRjQyVVFVZldWQVdCRnMiLCJ5IjoiOVZFNGpmX09rX282NHpiVFRsY3VOSmFqSG10NnY5VERWclUwQ2R2R1JEQSIsImNydiI6IlAtMjU2In19.eyJqdGkiOiJlMWozVl9iS2ljOC1MQUVCIiwiaHRtIjoiR0VUIiwiaHR1IjoiaHR0cHM6Ly9yZXNvdXJjZS5leGFtcGxlLm9yZy9wcm90ZWN0ZWRyZXNvdXJjZSIsImlhdCI6MTU2MjI2MjYxOCwiYXRoIjoiZlVIeU8ycjJaM0RaNTNFc05yV0JiMHhXWG9hTnk1OUlpS0NBcWtzbVFFbyJ9.2oW9RP35yRqzhrtNP86L-Ey71EOptxRimPPToA1plemAgR6pxHF8y6-yqyVnmcw6Fy1dqd-jfxSYoMxhAJpLjA
```

## Specifications

{{Specifications}}

## Browser compatibility

This header has no specification-defined browser integration ("browser compatibility" does not apply).
Web applications can set it on requests they send, for example with `fetch()`.

## See also

- {{HTTPHeader("DPoP-Nonce")}}
- {{HTTPHeader("Authorization")}}, {{HTTPHeader("WWW-Authenticate")}}
- [HTTP authentication](/en-US/docs/Web/HTTP/Guides/Authentication)
- [OAuth 2.0 Demonstrating Proof of Possession (DPoP)](https://www.rfc-editor.org/rfc/rfc9449.html)
