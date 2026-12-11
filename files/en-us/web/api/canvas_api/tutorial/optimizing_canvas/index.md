---
title: Optimizing canvas
slug: Web/API/Canvas_API/Tutorial/Optimizing_canvas
page-type: guide
---

{{DefaultAPISidebar("Canvas API")}} {{PreviousNext("Web/API/Canvas_API/Tutorial/Pixel_manipulation_with_canvas", "Web/API/Canvas_API/Tutorial/Finale")}}

The {{HTMLElement("canvas")}} element is one of the most widely used tools for rendering 2D graphics on the web. However, when websites and apps push the Canvas API to its limits, performance begins to suffer. This article provides suggestions for optimizing your use of the canvas element to ensure that your graphics perform well.

## Performance tips

The following is a collection of tips to improve canvas performance.

### Pre-render similar primitives or repeating objects on an offscreen canvas

Many animations draw the same shapes in every frame, such as a background that doesn't move, or a character built from several paths and fills that only changes position. Repeating all of those drawing operations in each frame wastes time, because they produce the same result every time.

Instead, you can draw these parts once on an _offscreen canvas_, which is a canvas that isn't displayed on the page. Then, in each frame, copy the result to your visible canvas with a single call to {{domxref("CanvasRenderingContext2D.drawImage", "drawImage()")}}, and draw only the parts that change on top of it. One `drawImage()` call is usually much faster than repeating the drawing operations it replaces.

One way to create an offscreen canvas is to create a `<canvas>` element and not add it to the document:

```js
// Pre-render the object once, on a canvas that isn't added to the page
const spriteCanvas = document.createElement("canvas");
spriteCanvas.width = 64;
spriteCanvas.height = 64;
const spriteCtx = spriteCanvas.getContext("2d");
spriteCtx.fillStyle = "orange";
spriteCtx.beginPath();
spriteCtx.arc(32, 32, 32, 0, 2 * Math.PI);
spriteCtx.fill();

// In each animation frame, copy it to the visible canvas
ctx.drawImage(spriteCanvas, x, y);
```

If the pre-rendered image won't change, convert the offscreen canvas's content to an {{domxref("ImageBitmap")}} when you've finished drawing it, and draw that bitmap in each frame instead of the offscreen canvas. An `ImageBitmap` holds a finished image that's ready to be drawn to a canvas quickly, and its content can't change after it's created. Because the browser knows the image will never change, it can keep it in whatever form is fastest to draw, without checking for updates. A canvas can be drawn into at any time, so the browser can't make that assumption about its content.

To convert a `<canvas>` element, pass it to {{domxref("Window.createImageBitmap()", "createImageBitmap()")}}, which returns a {{jsxref("Promise")}} that resolves to an `ImageBitmap`:

```js
const sprite = await createImageBitmap(spriteCanvas);

// In each animation frame, draw the bitmap instead of the canvas
ctx.drawImage(sprite, x, y);
```

You can also pre-render into an {{domxref("OffscreenCanvas")}} object, which is a canvas that's never displayed and doesn't need a `<canvas>` element. When you've finished drawing, call its {{domxref("OffscreenCanvas.transferToImageBitmap()", "transferToImageBitmap()")}} method. This returns the rendered image as an `ImageBitmap` right away, without a promise, and leaves the offscreen canvas blank, so you can reuse it to pre-render the next object. The canvas's context keeps its drawing settings, such as `fillStyle` and any transforms, so reset any that the next object doesn't need:

```js
// Pre-render the object once
const offscreen = new OffscreenCanvas(64, 64);
const offscreenCtx = offscreen.getContext("2d");
offscreenCtx.fillStyle = "orange";
offscreenCtx.beginPath();
offscreenCtx.arc(32, 32, 32, 0, 2 * Math.PI);
offscreenCtx.fill();
const sprite = offscreen.transferToImageBitmap();

// Draw the bitmap as often as needed, for example in each animation frame
ctx.drawImage(sprite, x, y);
```

When you no longer need a bitmap, call {{domxref("ImageBitmap.close()")}} to free its graphics resources immediately. Otherwise, they stay in use until the {{Glossary("Garbage collection", "garbage collector")}} frees them. A closed bitmap can't be drawn again.

### Prepare images in advance with `createImageBitmap()`

You can also turn image files into `ImageBitmap` objects, because `createImageBitmap()` accepts other image sources too, such as an {{domxref("HTMLImageElement")}} or a {{domxref("Blob")}}. When the source is a `Blob`, such as an image file fetched with {{domxref("Window.fetch()", "fetch()")}}, the image is read and decoded without blocking the {{Glossary("Main thread", "main thread")}}, so your page stays responsive while images load. Create your bitmaps before your animation starts, so they're ready to draw in each frame:

```js
async function startAnimation() {
  // Fetch and decode the sprite before the animation starts
  const response = await fetch("sprite.png");
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const sprite = await createImageBitmap(await response.blob());

  function draw() {
    ctx.drawImage(sprite, x, y);
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

startAnimation();
```

`createImageBitmap()` is also available in [web workers](/en-US/docs/Web/API/Web_Workers_API), as {{domxref("WorkerGlobalScope.createImageBitmap()")}}, and `ImageBitmap` objects are [transferable](/en-US/docs/Web/API/Web_Workers_API/Transferable_objects). This means you can do all of the fetching and decoding in a worker, then transfer the finished bitmaps to the main thread to draw. You can also draw them in the worker using an `OffscreenCanvas`.

### Avoid floating-point coordinates and use integers instead

Sub-pixel rendering occurs when you render objects on a canvas without whole values.

```js
ctx.drawImage(myImage, 0.3, 0.5);
```

This forces the browser to do extra calculations to create the anti-aliasing effect. To avoid this, make sure to round all co-ordinates used in calls to {{domxref("CanvasRenderingContext2D.drawImage", "drawImage()")}} using {{jsxref("Math.floor()")}}, for example.

### Don't scale images in `drawImage`

Cache various sizes of your images on an offscreen canvas when loading as opposed to constantly scaling them in {{domxref("CanvasRenderingContext2D.drawImage", "drawImage()")}}.

### Use multiple layered canvases for complex scenes

In your application, you may find that some objects need to move or change frequently, while others remain relatively static. A possible optimization in this situation is to layer your items using multiple `<canvas>` elements.

For example, let's say you have a game with a UI on top, the gameplay action in the middle, and a static background on the bottom. In this case, you could split your game into three `<canvas>` layers. The UI would change only upon user input, the gameplay layer would change with every new frame, and the background would remain generally unchanged.

```html
<div id="stage">
  <canvas id="ui-layer" width="480" height="320"></canvas>
  <canvas id="game-layer" width="480" height="320"></canvas>
  <canvas id="background-layer" width="480" height="320"></canvas>
</div>
```

```css
#stage {
  width: 480px;
  height: 320px;
  position: relative;
  border: 2px solid black;
}

canvas {
  position: absolute;
}
#ui-layer {
  z-index: 3;
}
#game-layer {
  z-index: 2;
}
#background-layer {
  z-index: 1;
}
```

### Use plain CSS for large background images

If you have a static background image, you can draw it onto a plain {{HTMLElement("div")}} element using the CSS {{cssxref("background")}} property and position it under the canvas. This will negate the need to render the background to the canvas on every tick.

### Scaling canvas using CSS transforms

[CSS transforms](/en-US/docs/Web/CSS/Guides/Transforms/Using) are faster since they use the GPU. The best case is to not scale the canvas, or have a smaller canvas and scale up rather than a bigger canvas and scale down.

```js
const scaleX = window.innerWidth / canvas.width;
const scaleY = window.innerHeight / canvas.height;

const scaleToFit = Math.min(scaleX, scaleY);
const scaleToCover = Math.max(scaleX, scaleY);

stage.style.transformOrigin = "0 0"; // Scale from top left
stage.style.transform = `scale(${scaleToFit})`;
```

### Turn off transparency

If your application uses canvas and doesn't need a transparent backdrop, set the `alpha` option to `false` when creating a drawing context with {{domxref("HTMLCanvasElement.getContext()")}}. This information can be used internally by the browser to optimize rendering.

```js
const ctx = canvas.getContext("2d", { alpha: false });
```

### Scaling for high resolution displays

You may find that canvas items appear blurry on higher-resolution displays. While many solutions may exist, a simple first step is to scale the canvas size up and down simultaneously, using its attributes, styling, and its context's scale.

```js
// Get the DPR and size of the canvas
const dpr = window.devicePixelRatio;
const rect = canvas.getBoundingClientRect();

// Set the "actual" size of the canvas
canvas.width = rect.width * dpr;
canvas.height = rect.height * dpr;

// Scale the context to ensure correct drawing operations
ctx.scale(dpr, dpr);

// Set the "drawn" size of the canvas
canvas.style.width = `${rect.width}px`;
canvas.style.height = `${rect.height}px`;
```

### More tips

- Batch canvas calls together. For example, draw a polyline instead of multiple separate lines.
- Avoid unnecessary canvas state changes.
- Render screen differences only, not the whole new state.
- Avoid the {{domxref("CanvasRenderingContext2D.shadowBlur", "shadowBlur")}} property whenever possible.
- Avoid [text rendering](/en-US/docs/Web/API/Canvas_API/Tutorial/Drawing_text) whenever possible.
- Try different ways to clear the canvas ({{domxref("CanvasRenderingContext2D.clearRect", "clearRect()")}} vs. {{domxref("CanvasRenderingContext2D.fillRect", "fillRect()")}} vs. resizing the canvas).
- With animations, use {{domxref("Window.requestAnimationFrame()")}} instead of {{domxref("Window.setInterval", "setInterval()")}}.
- Be careful with heavy physics libraries.

{{PreviousNext("Web/API/Canvas_API/Tutorial/Pixel_manipulation_with_canvas", "Web/API/Canvas_API/Tutorial/Finale")}}
