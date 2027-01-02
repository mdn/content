---
title: Avoiding unnecessary layout work
slug: Web/Performance/Guides/Avoiding_unnecessary_layout_work
page-type: guide
sidebar: performancesidebar
---

Layout calculates the size and position of elements. A page may need layout again after its content, styles, or available space change. This is normal, but repeated layout during a single interaction can delay the next frame. This guide explains how to identify unnecessary work and how the order of JavaScript reads and writes can affect it.

For an overview of the rendering process, see [How browsers work](/en-US/docs/Web/Performance/Guides/How_browsers_work).

## Layout and synchronous reads

A browser can defer some layout work until it needs to render. Changes to the DOM or to styles that affect geometry can make previous layout information out of date. If JavaScript then requests current geometry, the browser may need to update style and layout before returning the value. This is often called forced synchronous layout or forced reflow.

For example, {{domxref("Element.getBoundingClientRect()")}} and {{domxref("HTMLElement.offsetWidth")}} return geometry. Reading one of them is not necessarily expensive: the cost depends on whether there is pending work, what changed, and the browser's implementation. Likewise, reflow itself is not a bug. Look for repeated or costly work in a recording rather than assuming that every read or style change triggers it.

Other reads can also need current rendering information. For example, {{domxref("HTMLElement.innerText")}} accounts for rendered text and may require up-to-date layout. Whether that happens depends on pending changes and the browser; don't assume the same cost for every access.

## Find the work

Record the interaction in your browser's performance tools. Inspect the main thread around the interaction for style and layout events, their duration, and their call stacks. A layout event nested in a JavaScript call can reveal a synchronous read; layout after the handler may be part of the normal rendering update. Tool names and the detail shown differ between browsers.

Compare recordings from the same starting state and viewport. Repeat the interaction and test on representative devices and browsers: the cost depends on the affected elements, layout, and device. A small example can illustrate the pattern but does not predict the improvement for every page.

## Batch independent reads and writes

Interleaving a geometry read and a geometry-changing write for each element can cause repeated work. In this example, each tile has an explicit pixel width, uses `box-sizing: border-box`, has `flex: none`, and has no transform. Its width does not depend on the widths of the other tiles. To try the example, put the following HTML and CSS in a page. After it loads, run the JavaScript setup and one loop in the browser console. Reload the page and run the setup again before trying the other loop. Start with an empty container:

```html
<div class="tiles"></div>
```

Set up the flex layout and prevent them from shrinking:

```css
.tiles {
  display: flex;
  flex-wrap: wrap;
}
.tile {
  flex: none;
  box-sizing: border-box;
  height: 20px;
  margin: 2px;
  background: steelblue;
}
```

Create the tiles before running either loop:

```js
const container = document.querySelector(".tiles");
for (let index = 0; index < 200; index++) {
  const tile = document.createElement("div");
  tile.className = "tile";
  tile.style.width = `${80 + (index % 20)}px`;
  container.append(tile);
}
```

The first loop reads each tile's width and increases it. Reload and recreate the tiles before trying the second loop so that both start from the same widths:

```js
const tiles = Array.from(document.querySelectorAll(".tile"));
for (const tile of tiles) {
  const width = tile.getBoundingClientRect().width;
  tile.style.width = `${width + 1}px`;
}
```

A write can invalidate layout before the next read. If the browser must update layout to answer each subsequent read, the loop can cause repeated synchronous layouts. This pattern is often called layout thrashing.

When the reads are independent of the preceding writes, read the widths first and then apply the changes:

```js
const tiles = Array.from(document.querySelectorAll(".tile"));
const widths = tiles.map((tile) => tile.getBoundingClientRect().width);
tiles.forEach((tile, index) => {
  tile.style.width = `${widths[index] + 1}px`;
});
```

After either loop, check that all 200 tiles have the expected widths. The comparison allows a small tolerance for layout rounding. Run this check after recording, because reading geometry can itself trigger layout:

```js
console.assert(
  tiles.length === 200 &&
    tiles.every(
      (tile, index) =>
        Math.abs(tile.getBoundingClientRect().width - (81 + (index % 20))) <
        0.1,
    ),
  "Unexpected tile widths",
);
```

The first read may still require layout if there is pending work, and the writes can still require layout for the next render. Batching avoids placing each read after a preceding write; it does not eliminate all layout.

Do not reorder operations if a later measurement is supposed to include an earlier change. For example, a width that depends on a sibling's new size may differ when read before the write. Check the result, including wrapping and positioning, before keeping the optimization. `getBoundingClientRect()` includes transforms, whereas CSS `width` describes a box in layout, so the examples' assumptions also matter.

## Reduce the work a layout must do

First consider whether the desired relationship can be expressed with CSS, such as flexbox or grid, instead of measuring elements and setting their sizes in JavaScript. This can remove application-level read/write loops, although the browser still has to perform layout.

Avoid updating geometry more often than the interaction requires, and avoid retaining unnecessary DOM nodes. When animating a visual movement, a transform may be appropriate instead of changing layout position. A transform does not move neighboring elements in normal flow, however, so it is not a drop-in replacement. Measure the result rather than assuming that a particular property will always be fast. See [Animation performance and frame rate](/en-US/docs/Web/Performance/Guides/Animation_performance_and_frame_rate).

CSS {{cssxref("contain")}} and {{cssxref("content-visibility")}} can help limit or skip rendering work in suitable cases. They change how a section participates in rendering and can affect the page's layout or behavior. Read their constraints and test the page before applying them.

## Verify the change

Record the same interaction again after a change. Compare the time spent in the handler and in style, layout, and painting, and verify that the visible result and interaction still behave as intended. A reduction in synchronous layout inside the handler can move work to the rendering update rather than remove it, so inspect the whole interaction. Results may change with browser, page state, and device.

## See also

- [How browsers work](/en-US/docs/Web/Performance/Guides/How_browsers_work)
- [Animation performance and frame rate](/en-US/docs/Web/Performance/Guides/Animation_performance_and_frame_rate)
- {{domxref("Element.getBoundingClientRect()")}}
- {{cssxref("contain")}}
- [Avoid large, complex layouts and layout thrashing](https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing) on web.dev
