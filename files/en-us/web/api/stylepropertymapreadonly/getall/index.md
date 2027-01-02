---
title: "StylePropertyMapReadOnly: getAll() method"
short-title: getAll()
slug: Web/API/StylePropertyMapReadOnly/getAll
page-type: web-api-instance-method
browser-compat: api.StylePropertyMapReadOnly.getAll
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`getAll()`** method of the {{domxref("StylePropertyMapReadOnly")}} interface returns an array of objects that represent all of the values of a CSS property.

If you need only the first value, use {{domxref("StylePropertyMapReadOnly.get", "get()")}}, which returns the object directly instead of in an array.

## Syntax

```js-nolint
getAll(property)
```

### Parameters

- `property`
  - : A string containing the name of a CSS property, such as `"width"`.
    This can also be the name of a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*), such as `"--main-color"`.
    Names are not case-sensitive, except for the names of custom properties.

### Return value

An array of {{domxref("CSSStyleValue")}} objects.
The array is empty if the property isn't in the map.

### Exceptions

- {{jsxref("TypeError")}}
  - : The `property` isn't the name of a CSS property.

## Examples

### Getting a list of durations

This example sets two values for the {{cssxref("transition-duration")}} property on an element, then uses `getAll()` to read them.

```js
const box = document.createElement("div");
box.style.transitionDuration = "1s, 2s";

const durations = box.attributeStyleMap.getAll("transition-duration");
console.log(durations.length); // 2
console.log(durations[0].value); // 1
console.log(durations[1].value); // 2
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
