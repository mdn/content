---
title: "CSSMatrixComponent: matrix property"
short-title: matrix
slug: Web/API/CSSMatrixComponent/matrix
page-type: web-api-instance-property
browser-compat: api.CSSMatrixComponent.matrix
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`matrix`** property of the {{domxref("CSSMatrixComponent")}} interface represents the transformation matrix, which can describe a 2D or 3D transform.
A single matrix can combine several transforms, such as a scale, a rotation, and a translation.

## Value

A {{domxref("DOMMatrix")}}.
You can change the values of this object directly, or use its methods, such as {{domxref("DOMMatrix.rotateSelf", "rotateSelf()")}}, to add transforms to it.
To replace the matrix, set the property to a new `DOMMatrix`.
Setting it to any other type of value, including a {{domxref("DOMMatrixReadOnly")}}, throws a {{jsxref("TypeError")}}.

Setting this property doesn't change the inherited {{domxref("CSSTransformComponent.is2D", "is2D")}} property.
To use a 3D matrix on an object whose `is2D` property is `true`, change `is2D` to `false` as well, so that the 3D values take effect.

## Examples

### Changing and replacing the matrix

This example creates a matrix component, then changes one value of its matrix and logs the component's string form.
It then replaces the matrix with a new 2D matrix, and then with a 3D matrix, and sets the component's `is2D` to `false` so that the 3D matrix takes effect.

```js
const component = new CSSMatrixComponent(new DOMMatrix([1, 0, 0, 1, 0, 0]));

component.matrix.e = 50;

console.log(component.toString()); // "matrix(1, 0, 0, 1, 50, 0)"

component.matrix = new DOMMatrix([2, 0, 0, 2, 0, 0]);

console.log(component.toString()); // "matrix(2, 0, 0, 2, 0, 0)"

component.matrix = new DOMMatrix().translate(0, 0, 50);

console.log(component.is2D); // true

component.is2D = false;

console.log(component.toString());
// "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 50, 1)"
```

Setting `e` to `50` would move an element 50 pixels along the x-axis.
The `a` and `d` values of `2` in the second matrix would double the size of an element instead.
The third matrix would move an element 50 pixels along the z-axis, but `is2D` stays `true` until it's set to `false`.

### Setting a value of the wrong type

This example tries to set the `matrix` property to a {{domxref("DOMMatrixReadOnly")}}.

```js
const component = new CSSMatrixComponent(new DOMMatrix());

try {
  component.matrix = new DOMMatrixReadOnly([2, 0, 0, 2, 0, 0]);
} catch (e) {
  console.log(e.name); // "TypeError"
}
```

The assignment throws because the property accepts only a `DOMMatrix`.
To use the values of a `DOMMatrixReadOnly`, pass it to {{domxref("DOMMatrix.fromMatrix_static", "DOMMatrix.fromMatrix()")}}, which returns a `DOMMatrix` with the same values.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("transform-function/matrix", "matrix()")}}
- {{cssxref("transform-function/matrix3d", "matrix3d()")}}
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
