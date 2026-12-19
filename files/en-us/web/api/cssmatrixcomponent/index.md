---
title: CSSMatrixComponent
slug: Web/API/CSSMatrixComponent
page-type: web-api-interface
browser-compat: api.CSSMatrixComponent
---

{{APIRef("CSS Typed Object Model API")}} {{AvailableInWorkers}}

The **`CSSMatrixComponent`** interface of the [CSS Typed Object Model API](/en-US/docs/Web/API/CSS_Typed_OM_API) represents the value of a {{cssxref("transform-function/matrix", "matrix()")}} or {{cssxref("transform-function/matrix3d", "matrix3d()")}} function applied to the CSS {{cssxref("transform")}} property.

{{InheritanceDiagram}}

## Constructor

- {{domxref("CSSMatrixComponent.CSSMatrixComponent", "CSSMatrixComponent()")}}
  - : Creates a new `CSSMatrixComponent` object.

## Instance properties

_Also inherits properties from its parent interface, {{domxref("CSSTransformComponent")}}._

- {{domxref("CSSMatrixComponent.matrix", "matrix")}}
  - : Represents the transformation matrix, as a {{domxref("DOMMatrix")}}.

## Instance methods

_Also inherits methods from its parent interface, {{domxref("CSSTransformComponent")}}._

## Description

A `CSSMatrixComponent` can represent either of the matrix functions: {{cssxref("transform-function/matrix", "matrix()")}} or {{cssxref("transform-function/matrix3d", "matrix3d()")}}.
These are some of the {{cssxref("transform-function")}}s that can make up the value of the `transform` property.
A {{domxref("CSSTransformValue")}} represents the whole value, and contains a `CSSMatrixComponent` for each matrix function, along with objects for any other transform functions.

A transformation matrix is a grid of numbers that describes where each point of an element moves to.
A single matrix can combine several transforms, such as a scale, a rotation, and a translation.
A 2D matrix has six values, `a` to `f`.
Together, the `a`, `b`, `c`, and `d` values scale, rotate, and skew the element, and the `e` and `f` values move it along the x-axis and y-axis, in pixels.
A 3D matrix has 16 values, arranged in four rows and four columns.

The `matrix` property holds the matrix as a {{domxref("DOMMatrix")}}.
You can change its values directly, or use its methods, such as {{domxref("DOMMatrix.rotateSelf", "rotateSelf()")}}, to add transforms to it.
The {{domxref("CSSMatrixComponent.CSSMatrixComponent", "CSSMatrixComponent()")}} constructor takes the matrix as a {{domxref("DOMMatrixReadOnly")}} or a `DOMMatrix`, but you must set the `matrix` property to a `DOMMatrix`.
Any other type of value throws a {{jsxref("TypeError")}}.

The inherited {{domxref("CSSTransformComponent.is2D", "is2D")}} property indicates whether the object represents a 2D or a 3D transform.
By default, the constructor sets it to the {{domxref("DOMMatrixReadOnly.is2D", "is2D")}} value of the matrix you pass, but you can override this with the `is2D` option.
A `CSSMatrixComponent` read from CSS has `is2D` set to `true` if it comes from a `matrix()` function, and `false` if it comes from `matrix3d()`.
You can also set `is2D` yourself.
Setting `is2D` to `true` makes the transform 2D, so the values that apply only to 3D transforms, such as the distance along the z-axis in `m43`, have no effect.
Setting `is2D` to `false` makes the transform 3D, so it uses all 16 values.
Setting the `matrix` property doesn't change `is2D`.

The inherited {{domxref("CSSTransformComponent.toString()", "toString()")}} method returns the matrix as a string, in the form of a `matrix()` or `matrix3d()` function.
The inherited {{domxref("CSSTransformComponent.toMatrix()", "toMatrix()")}} method returns a new `DOMMatrix` with the same values as `matrix`, so changing the result doesn't change the `CSSMatrixComponent`.
If `is2D` is `true`, `toMatrix()` returns a 2D matrix, which leaves out the values that apply only to 3D transforms.

## Examples

### Creating matrix components and switching from 3D to 2D

This example constructs a 2D and a 3D `CSSMatrixComponent` and logs their properties and string forms.
It then sets `is2D` to `true` on the 3D matrix component to make it 2D, and logs the matrix that `toMatrix()` returns.

```js
const component2D = new CSSMatrixComponent(new DOMMatrix([2, 0, 0, 2, 20, 10]));

console.log(component2D.is2D); // true
console.log(component2D.matrix.e); // 20
console.log(component2D.toString()); // "matrix(2, 0, 0, 2, 20, 10)"

const component3D = new CSSMatrixComponent(
  new DOMMatrix().translate(10, 20, 50),
);

console.log(component3D.is2D); // false
console.log(component3D.toString());
// "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 10, 20, 50, 1)"

component3D.is2D = true;

console.log(component3D.matrix.m43); // 50
console.log(component3D.toMatrix().toString()); // "matrix(1, 0, 0, 1, 10, 20)"
```

In the matrix of `component2D`, the `a` and `d` values of `2` double the size of an element, and the `e` and `f` values move it 20 pixels along the x-axis and 10 pixels along the y-axis.
The matrix of `component3D` is created with the {{domxref("DOMMatrixReadOnly.translate", "translate()")}} method, which returns a 3D matrix because it's passed a non-zero distance along the z-axis.
After `component3D.is2D` is set to `true`, its matrix still holds the z-axis distance of `50` in `m43`, but `toMatrix()` returns a 2D matrix without it.

### Rotating a scaled box

This example uses `CSSMatrixComponent` to rotate a scaled box each time you click a button.
The code that logs the results is hidden, because it isn't relevant to the example.

#### HTML

First, we define the box and the button that rotates it.

```html
<div id="rotate-box"></div>
<button id="rotate-button">Rotate 30°</button>
```

```html hidden
<pre id="log"></pre>
```

#### CSS

The following CSS styles the box.
The margin leaves room for the box as it rotates.
The box starts with `matrix(1.5, 0, 0, 1.5, 0, 0)`, which makes it one and a half times its normal size (so the JavaScript has an initial matrix to read).
The `transition` property animates each change to the matrix.

```css
#rotate-box {
  width: 80px;
  height: 40px;
  margin: 3rem 2rem;
  background-color: #6666dd;
  transform: matrix(1.5, 0, 0, 1.5, 0, 0);
  transition: transform 0.3s ease;
}
```

```css hidden
#log {
  height: 80px;
  overflow: scroll;
  padding: 0.5rem;
  border: 1px solid black;
}
```

#### JavaScript

```js hidden
const logElement = document.querySelector("#log");
function log(text) {
  logElement.innerText = `${logElement.innerText}${text}\n`;
  logElement.scrollTop = logElement.scrollHeight;
}
```

Next, we get a reference to the box and use {{domxref("Element.computedStyleMap", "computedStyleMap()")}} to read its initial matrix.
The computed `transform` value is a {{domxref("CSSTransformValue")}}, and its first item is the `CSSMatrixComponent` that represents `matrix(1.5, 0, 0, 1.5, 0, 0)`.
We log the matrix's `a` and `b` values, which change as the box rotates.

```js
const rotateBox = document.getElementById("rotate-box");

const matrix = rotateBox.computedStyleMap().get("transform")[0].matrix;
log(`initial a: ${matrix.a.toFixed(2)}, b: ${matrix.b.toFixed(2)}`);
```

Then, we create a `CSSMatrixComponent` for the box, get the button, and add a click handler.
Each click rotates the box another 30 degrees, so 12 clicks turn it all the way around.
The handler calls {{domxref("DOMMatrix.rotateSelf", "rotateSelf()")}} on the component's `matrix` property to add a 30-degree rotation to it.
The matrix still scales the box, so it now combines a scale and a rotation.
The handler then wraps the `CSSMatrixComponent` in a {{domxref("CSSTransformValue")}} and uses {{domxref("HTMLElement.attributeStyleMap", "attributeStyleMap")}} to set the result as the box's inline `transform`.

```js
const component = new CSSMatrixComponent(matrix);

const rotateButton = document.getElementById("rotate-button");
rotateButton.addEventListener("click", () => {
  component.matrix.rotateSelf(30);

  rotateBox.attributeStyleMap.set(
    "transform",
    new CSSTransformValue([component]),
  );
  const { a, b } = component.matrix;
  log(`a: ${a.toFixed(2)}, b: ${b.toFixed(2)}`);
});
```

#### Result

Click the **Rotate 30°** button to rotate the box.

{{EmbedLiveSample("Rotating a scaled box", "", 320)}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("CSSTranslate")}}
- {{domxref("CSSRotate")}}
- {{domxref("CSSScale")}}
- {{domxref("CSSSkew")}}
- {{domxref("CSSSkewX")}}
- {{domxref("CSSSkewY")}}
- {{domxref("CSSPerspective")}}
- [Using the CSS Typed Object Model](/en-US/docs/Web/API/CSS_Typed_OM_API/Guide)
