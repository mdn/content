---
title: "`column-rule-inset` CSS property"
short-title: column-rule-inset
slug: Web/CSS/Reference/Properties/column-rule-inset
page-type: css-property
status:
  - experimental
browser-compat: css.properties.column-rule-inset
sidebar: cssref
---

{{SeeCompatTable}}

The **`column-rule-inset`** [shorthand](/en-US/docs/Web/CSS/Guides/Cascade/Shorthand_properties) [CSS](/en-US/docs/Web/CSS) property can be used to offset the starts and ends of column rule segment cap and junction endpoints to the same or different values.

{{InteractiveExample("CSS Demo: column-rule-inset")}}

```css interactive-example-choice
column-rule-inset: -20px / 20px;
```

```css interactive-example-choice
column-rule-inset: 5px 10px / -5px -10px;
```

```css interactive-example-choice
column-rule-inset: 1em;
```

```css interactive-example-choice
column-rule-inset: 0.5em / 25%;
```

```css interactive-example-choice
column-rule-inset: 1em / overlap-join;
```

```html interactive-example
<section id="default-example">
  <div id="example-element">
    <i>A</i>
    <i>B</i>
    <i>C</i>
    <i>D</i>
    <i>E</i>
    <i>F</i>
    <i>G</i>
    <i>H</i>
    <i>I</i>
    <i>J</i>
    <i>K</i>
    <i>L</i>
    <i>M</i>
    <i>N</i>
    <i>O</i>
    <i>P</i>
    <i>Q</i>

    <i id="y">Y</i>
    <i id="z">Z</i>
    <i id="bang">!</i>
  </div>
</section>
```

```css interactive-example
#example-element {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  rule: solid thick rebeccapurple;
  column-rule-color: magenta;
  gap: 1em;
  rule-overlap: column-over-row;
  rule-visibility-items: between;
  border: 1px solid rebeccapurple;
  overflow: visible;
  margin: 1em;
}
#example-element i {
  padding: 8px;
  border: 1px dashed;
}
#y {
  grid-column: 4 / 5;
  grid-row: 4 / 5;
}
#z {
  grid-column: 5 / 6;
  grid-row: 4 / 5;
}
#bang {
  grid-column: 6 / 7;
  grid-row: 4 / 5;
}
```

## Constituent properties

This property is a shorthand for the following CSS properties:

- {{cssxref("column-rule-inset-cap-end")}}
- {{cssxref("column-rule-inset-cap-start")}}
- {{cssxref("column-rule-inset-junction-end")}}
- {{cssxref("column-rule-inset-junction-start")}}

## Syntax

```css
/* One value */
column-rule-inset: overlap-join;
column-rule-inset: 0;
column-rule-inset: 1em;
column-rule-inset: -5px;
column-rule-inset: -25%;

/* Start and end values */
column-rule-inset: overlap-join 1em;
column-rule-inset: -5px -25%;

/* Cap and junction values */
column-rule-inset: 0 / 1em;
column-rule-inset: -5px / -25%;

/* cap-start cap-end / junction-start junction-end */
column-rule-inset: 0 1em/ -5px -25%;
column-rule-inset: -1em 1em / overlap-join 5%;

/* Global values */
column-rule-inset: inherit;
column-rule-inset: initial;
column-rule-inset: revert;
column-rule-inset: revert-layer;
column-rule-inset: unset;
```

### Values

This property is specified as one to four values from the following list:

- `overlap-join`
  - : Specifies that the junction segment should extend across the row-rule, resolving to half the {{cssxref("row-gap")}} value plus half the used {{cssxref("row-rule-width")}} value. Resolves to `0` for cap endpoints.
- {{cssxref("length-percentage")}}
  - : Specifies the size of the inset. [Percentage values](#understanding_percentage_values) are relative to the crossing gap width, which is the width of the `row-gap` for segment endpoints at gap junctions and `0` for endpoints at the container's edge.

## Description

The `column-rule-inset` shorthand property can be used to set the {{cssxref("column-rule-inset-cap-start")}}, {{cssxref("column-rule-inset-cap-end")}} {{cssxref("column-rule-inset-junction-start")}}, and {{cssxref("column-rule-inset-junction-end")}} properties, insetting or outsetting both the start and end edges of both [cap and junction segment endpoints](/en-US/docs/Web/CSS/Guides/Gaps/Rule_insets#junction_and_cap_edges) in a single declaration. Positive values reduce (or inset) the segment size, while negative values increase (or outset) it. The default value is `0`.

If one value is specified, all four properties are set to that value.

If two values are specified, `column-rule-inset-cap-start` and `column-rule-junction-start` are set to the first value and `-column-rule-inset-cap-end` and `column-rule-inset-junction-end` are set to the second.

If there is a slash between the two values, `column-rule-inset-cap-start` and `column-rule-inset-cap-end` are set to the first value while `column-rule-inset-junction-start` and `column-rule-inset-junction-end` are set to the second value.

```css
column-rule-inset: cap / junction;
```

When setting four values, include a slash between the cap and junction values:

```css
column-rule-inset: cap-start cap-end / junction-start junction-end;
```

The `column-rule-inset` property, along with the {{cssxref("row-rule-inset")}} property, can also be set using the {{cssxref("rule-inset")}} shorthand.

### Percentage values

What a percentage value is relative to depends on the endpoint's location. Interior endpoint percentage values are relative to the width of the gap the endpoint touches, so generally relative to the {{cssxref("row-gap")}}, plus any additional spacing added due to {{cssxref("align-content")}} values. Percentages at container-edge endpoints are relative to `0`. For example, `column-rule-inset: 50%` resolves to half the row-gap at interior junctions and `0` at the container edges.

## Formal definition

{{cssinfo}}

## Formal syntax

{{csssyntax}}

## Examples

### Basic usage

This example demonstrates setting `column-rule-inset` to inset the all column rule segment endpoints on flex containers to the same value.

#### HTML

The markup includes two {{htmlelement("div")}} elements, each containing seven children. The only difference between the two containers is that the second one has an added `column` class.

```html
<h1>Insetting column rule endpoints</h1>
<article>
  <section>
    <h2>flex-direction: row</h2>
    <div class="flexbox">
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  </section>
  <section>
    <h2>flex-direction: column</h2>
    <div class="flexbox column">
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  </section>
</article>
```

```html hidden
<p>
  <label
    >Change the size of the inset.
    <input type="range" min="-40" max="16" value="12" id="inset"
  /></label>
  <output id="o">12px</output>
</p>
```

#### CSS

We use the {{cssxref("display")}} property to turn the `.flexbox` elements into flex containers. We balance the items into three flex lines using {{cssxref("flex-wrap")}} and {{cssxref("flex-line-count")}}. We define a `lightblue` {{cssxref("rule")}} to paint both row and column gaps, then overwrite the {{cssxref("column-rule-color")}}, setting darker `blue` column gap decorations. Finally, we set the `column-rule-inset` to a single value: `12px`.

```css
.flexbox {
  display: flex;
  flex-wrap: balance;
  flex-line-count: 3;
  gap: 20px;
  rule: 5px solid lightblue;
  column-rule-color: blue;

  column-rule-inset: 12px;
}
```

We also set the {{cssxref("flex-direction")}} on the `.column` container, to change the main axis of the flex container, and make the items flow in columns rather than rows.

```css
.column {
  flex-direction: column;
}
```

The rest of the CSS is hidden for brevity.

```css hidden
body {
  font-family: sans-serif;
  text-align: center;
  line-height: 2rem;
}
h1 {
  font-size: 1.25em;
}
h2 {
  font-size: 1em;
}
article {
  display: flex;
  gap: 5vw;
  rule: 1px solid black;
  width: 100vw;
}
section {
  flex-basis: 45vw;
}
.flexbox > div {
  border: 1px solid green;
  background-color: lime;
  flex: 1 1 auto;
  height: 30px;
}
output {
  display: inline-block;
  width: 2em;
}
p {
  margin-top: 2.5em;
}
@layer no-support {
  @supports not (column-rule-inset: 12px) {
    body::before {
      content: "Your browser doesn't support the column-rule-inset property";
      background-color: wheat;
      display: block;
      text-align: center;
      padding: 1rem 0;
    }
  }
}
```

```js hidden live-sample___basic
const inset = document.getElementById("inset");
const containers = document.querySelectorAll(".flexbox");
const output = document.getElementById("o");

inset.addEventListener("input", () => {
  const val = `${inset.value}px`;
  containers[0].style.columnRuleInset = val;
  containers[1].style.columnRuleInset = val;
  output.innerText = val;
});
```

#### Result

{{EmbedLiveSample("Basic usage", "", "330")}}

Change the size of the inset. Note how all the column segments grow and shrink equally.

### Two-value syntax

This example demonstrates the effect of including or omitting a slash (`/`) with two length values.

#### HTML

```html hidden
<code>column-rule-inset: 12px / 32px;</code>
```

We include a list with 16 items:

```html
<ul id="ul">
  <li>1</li>
  <li>2</li>
  <li>3</li>
  <li>4</li>
  <li>5</li>
  <li>6</li>
  <li>7</li>
  <li>8</li>
  <li>9</li>
  <li>10</li>
  <li>11</li>
  <li>12</li>
  <li>13</li>
  <li>15</li>
  <li>16</li>
</ul>
```

```html hidden
<p>
  <label><input type="checkbox" id="slash" /> Remove the slash </label>
</p>

<p>
  <label
    >Change the size of the first value.
    <input type="range" min="-40" max="40" value="12" id="inset1"
  /></label>
  <output id="o1">12px</output>
</p>
<p>
  <label
    >Change the size of the second value.
    <input type="range" min="-40" max="40" value="32" id="inset2"
  /></label>
  <output id="o2">32px</output>
</p>
```

#### CSS

We create a 6-columns grid container with a `20px` {{cssxref("gap")}} between adjacent items. We specify the {{cssxref("column-rule")}} and {{cssxref("row-rule")}} properties, adding column and row rules in those gaps. We set the column rules to be drawn on top of the row rules with the {{cssxref("rule-overlap")}} property, and set the {{cssxref("rule-break")}} property to have the rules break at every `intersection`. We also add a {{cssxref("border")}} to delineate the edges of the container. Finally, we set the `column-rule-inset` property to `12px / 32px`, insetting all cap endpoints by `12px` and all junction endpoints by `32px`.

```css
ul {
  display: grid;
  grid-template-columns: repeat(6, auto);
  list-style-type: none;
  gap: 20px;
  column-rule: 10px solid olive;
  row-rule: 10px solid palegoldenrod;
  rule-overlap: column-over-row;
  rule-break: intersection;
  border: 1px solid;

  column-rule-inset: 12px / 32px;
}
```

The rest of the CSS is hidden for brevity.

```css hidden
body {
  padding: 10px 20px;
}
ul {
  place-items: center;
  width: 95vw;
  padding: 0;
  line-height: 2rem;
}
li {
  text-align: center;
  font-family: sans-serif;
  background-color: #ededed;
  padding: 1em;
  width: 100%;
  box-sizing: border-box;
}
@layer no-support {
  @supports not (column-rule-inset: 12px / 32px) {
    body::before {
      content: "Your browser doesn't support the column-rule-inset property";
      background-color: wheat;
      display: block;
      text-align: center;
      padding: 1rem 0;
    }
  }
}
```

```js hidden live-sample___caps live-sample___percents
const title = document.querySelector("code");
const slash = document.getElementById("slash");
const inset1 = document.getElementById("inset1");
const inset2 = document.getElementById("inset2");
const ul = document.getElementById("ul");
const output1 = document.getElementById("o1");
const output2 = document.getElementById("o2");

slash.addEventListener("input", () => {
  doEverything();
});

inset1.addEventListener("input", () => {
  doEverything();
});

inset2.addEventListener("input", () => {
  doEverything();
});

function doEverything() {
  const s = slash.checked ? " " : " / ";
  const one = (output1.innerText = `${inset1.value}px`);
  const two = (output2.innerText = `${inset2.value}px`);
  const txt = (ul.style.columnRuleInset = `${one} ${s} ${two}`);
  title.innerText = `column-rule-inset: ${txt};`;
}
```

{{EmbedLiveSample("Two-value syntax", "", "400")}}

Toggle the slash. When present, the first value specifies the cap endpoints (at the container's edge) while the second value specifies the junction endpoints. When removed, the first value specifies the starts, or tops, of the column rules and the second specifies the end, or bottom, insets. You can also use the sliders to change either or both values.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("column-rule-inset-end")}}
- {{cssxref("column-rule-inset-start")}}
- {{cssxref("row-rule-inset")}} shorthand
- {{cssxref("rule-inset")}} shorthand
- {{cssxref("column-rule-break")}}
- {{cssxref("rule-break")}} shorthand
- {{cssxref("rule-overlap")}}
- {{cssxref("rule-visibility-items")}}
- {{cssxref("rule")}} shorthand
- [Defining rule insets](/en-US/docs/Web/CSS/Guides/Gaps/Rule_insets)
- [CSS gaps](/en-US/docs/Web/CSS/Guides/Gaps) module
