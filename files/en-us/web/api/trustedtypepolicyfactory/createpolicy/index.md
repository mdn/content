---
title: "TrustedTypePolicyFactory: createPolicy() method"
short-title: createPolicy()
slug: Web/API/TrustedTypePolicyFactory/createPolicy
page-type: web-api-instance-method
browser-compat: api.TrustedTypePolicyFactory.createPolicy
---

{{APIRef("Trusted Types API")}}{{AvailableInWorkers}}

The **`createPolicy()`** method of the {{domxref("TrustedTypePolicyFactory")}} interface creates a {{domxref("TrustedTypePolicy")}} object that implements the rules passed as `policyOptions`.

## Syntax

```js-nolint
createPolicy(policyName, policyOptions)
```

### Parameters

- `policyName`
  - : A string with the name of the policy.
- `policyOptions` {{optional_inline}}
  - : User-defined functions for converting strings into trusted values.
    - `createHTML(input[,args])`
      - : A callback function in the form of a string that contains code to run when creating a {{domxref("TrustedHTML")}} object.
    - `createScript(input[,args])`
      - : A callback function in the form of a string that contains code to run when creating a {{domxref("TrustedScript")}} object.
    - `createScriptURL(input[,args])`
      - : A callback function in the form of a string that contains code to run when creating a {{domxref("TrustedScriptURL")}} object.

### Return value

A {{domxref("TrustedTypePolicy")}} object.

### Exceptions

- {{jsxref("TypeError")}}
  - : Thrown if policy names are restricted by the [Content Security Policy `trusted-types` directive](/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/trusted-types) and this name is not on the allowlist.
- {{jsxref("TypeError")}}
  - : Thrown if the name is a duplicate and the [Content Security Policy trusted-types directive](/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/trusted-types) is not using `allow-duplicates`.

## Examples

### Creating a policy for HTML sinks

The below code creates a policy with the name `"myEscapePolicy"` with a function defined for `createHTML()` which sanitizes HTML.

```js
const escapeHTMLPolicy = trustedTypes.createPolicy("myEscapePolicy", {
  createHTML: (string) => string.replace(/</g, "&lt;"),
});
```

### Creating a default policy

On a site where Trusted Types are enforced via a Content Security Policy with the [`require-trusted-types-for`](/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/require-trusted-types-for) directive set to `'script'`, all injection sinks will only accept Trusted Type objects. If a string is passed to an injection sink, then:

- If the policy factory has defined a [default policy](/en-US/docs/Web/API/Trusted_Types_API#the_default_policy), then this will be used automatically.
- Otherwise, the browser will throw an error.

The following code defines a default policy which implements {{domxref("TrustedTypePolicy.createScriptURL()")}}. The implementation logs a message to the console to remind the developer to use trusted types. It also appends details of the use of the default policy, type, and injection sink to the returned value.

```js
trustedTypes.createPolicy("default", {
  createScriptURL(s, type, sink) {
    console.log("Please use trusted types.");
    return `${s}?default-policy-used&type=${encodeURIComponent(
      type,
    )}&sink=${encodeURIComponent(sink)}`;
  },
});
```

With this policy as the default, it will be used if the site's code tries to assign a string to an injection sink that accepts a {{domxref("TrustedScriptURL")}} object, such as {{domxref("HTMLScriptElement.src")}}:

```js
const scriptElement = document.querySelector("script");
scriptElement.src = "https://cdn.example/script.js";
// Please use trusted types.
console.log(scriptElement.src);
// https://cdn.example/script.js?default-policy-used&type=TrustedScriptURL&sink=HTMLScriptElement%20src
```

See also [The default policy](/en-US/docs/Web/API/Trusted_Types_API#the_default_policy). Note that default policies should only be used while you are transitioning from legacy code that passes input directly to injection sinks, to code that uses trusted types explicitly.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
