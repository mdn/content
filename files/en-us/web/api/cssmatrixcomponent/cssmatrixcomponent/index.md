---
title: "CSSMatrixComponent: CSSMatrixComponent() constructor"
short-title: CSSMatrixComponent()
slug: Web/API/CSSMatrixComponent/CSSMatrixComponent
page-type: web-api-constructor
browser-compat: api.CSSMatrixComponent.CSSMatrixComponent
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`CSSMatrixComponent()`** constructor creates a new {{domxref("CSSMatrixComponent")}} object, which represents the value of a {{cssxref("transform-function/matrix", "matrix()")}} or {{cssxref("transform-function/matrix3d", "matrix3d()")}} function applied to the CSS {{cssxref("transform")}} property.

## Syntax

```js-nolint
new CSSMatrixComponent(matrix)
new CSSMatrixComponent(matrix, options)
```

### Parameters

- `matrix`
  - : A {{domxref("DOMMatrixReadOnly")}} or {{domxref("DOMMatrix")}}, representing a 2D or 3D transformation matrix.
- `options` {{optional_inline}}
  - : An object with the following property:
    - `is2D` {{optional_inline}}
      - : A boolean, indicating whether the new object represents a 2D transform.
        If omitted, the new object's {{domxref("CSSTransformComponent.is2D", "is2D")}} property is set to the {{domxref("DOMMatrixReadOnly.is2D", "is2D")}} value of `matrix`.

### Return value

A new {{domxref("CSSMatrixComponent")}} object.

### Exceptions

- {{jsxref("TypeError")}}
  - : The value passed for `matrix` isn't a {{domxref("DOMMatrixReadOnly")}} or {{domxref("DOMMatrix")}}.

## Examples

### Creating a 2D matrix component

This example creates a `CSSMatrixComponent` from a 2D matrix and logs its `is2D` property and string form.

```js
const component = new CSSMatrixComponent(new DOMMatrix([2, 0, 0, 2, 20, 10]));

console.log(component.is2D); // true
console.log(component.toString()); // "matrix(2, 0, 0, 2, 20, 10)"
```

The matrix is 2D because it was created from six values, so the new object's `is2D` property is `true`.
Its `a` and `d` values of `2` double the size of an element, and its `e` and `f` values move it 20 pixels along the x-axis and 10 pixels along the y-axis.

### Creating a 3D matrix component

This example creates a `CSSMatrixComponent` from a 3D matrix and logs its `is2D` property and string form.

```js
const component = new CSSMatrixComponent(new DOMMatrix().translate(0, 0, 50));

console.log(component.is2D); // false
console.log(component.toString());
// "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 50, 1)"
```

The {{domxref("DOMMatrixReadOnly.translate", "translate()")}} method is passed a non-zero distance along the z-axis, so it returns a 3D matrix.
The new object's `is2D` property is `false`, and {{domxref("CSSTransformComponent.toString()", "toString()")}} returns a string in the `matrix3d()` form.

### Setting `is2D` with the `options` parameter

This example creates a `CSSMatrixComponent` from a 3D matrix, but uses the `is2D` option to make it represent a 2D transform.

```js
const component = new CSSMatrixComponent(
  new DOMMatrix().translate(10, 20, 50),
  { is2D: true },
);

console.log(component.is2D); // true
console.log(component.matrix.m43); // 50
console.log(component.toMatrix().toString()); // "matrix(1, 0, 0, 1, 10, 20)"
```

The matrix keeps the distance of `50` along the z-axis in `m43`.
Because the object represents a 2D transform, {{domxref("CSSTransformComponent.toMatrix()", "toMatrix()")}} returns a 2D matrix without it.

### Passing values of the wrong type

This example passes values that aren't a `DOMMatrixReadOnly` or `DOMMatrix`.

```js
try {
  new CSSMatrixComponent([2, 0, 0, 2, 20, 10]);
} catch (e) {
  console.log(e.name); // "TypeError"
}

try {
  new CSSMatrixComponent("matrix(2, 0, 0, 2, 20, 10)");
} catch (e) {
  console.log(e.name); // "TypeError"
}
```

The first call throws because the constructor doesn't create a matrix from an array of numbers.
The second call throws because it doesn't create one from a CSS string either.
To use either value, pass it to the {{domxref("DOMMatrix.DOMMatrix", "DOMMatrix()")}} constructor first.
`DOMMatrix()` accepts a CSS string only in a window, not in a worker.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
