---
title: "`background-clip` CSS property"
short-title: background-clip
slug: Web/CSS/Reference/Properties/background-clip
page-type: css-property
browser-compat: css.properties.background-clip
sidebar: cssref
---

The **`background-clip`** [CSS](/en-US/docs/Web/CSS) property sets whether an element's background extends underneath its border box, padding box, or content box.

{{InteractiveExample("CSS Demo: background-clip", "taller")}}

```css interactive-example-choice
background-clip: border-box;
```

```css interactive-example-choice
background-clip: padding-box;
```

```css interactive-example-choice
background-clip: content-box;
```

```css interactive-example-choice
background-clip: text;
color: transparent;
text-shadow: none;
```

```css interactive-example-choice
background-clip: border-area;
border-color: transparent;
```

```css interactive-example-choice
background-clip: border-area text;
border-color: transparent;
color: transparent;
text-shadow: none;
```

```html interactive-example
<section id="default-example">
  <div id="example-element">This is the content of the element.</div>
</section>
```

```css interactive-example
#example-element {
  background-image: url("/shared-assets/images/examples/leopard.jpg");
  color: white;
  text-shadow: 2px 2px black;
  padding: 20px;
  border: 10px dashed #333333;
  font-size: 2em;
  font-weight: bold;
}

@supports not (background-clip: border-area) {
  body::before {
    content: "Your browser doesn't support the border-area value.";
    background-color: wheat;
    display: block;
    text-align: center;
    padding: 1rem 0;
    margin-bottom: 1rem;
  }
}
```

## Syntax

```css
/* Keyword values */
background-clip: border-box;
background-clip: padding-box;
background-clip: content-box;
background-clip: text;
background-clip: border-area;

/* Multiple keywords */
background-clip: border-area text;

/* Global values */
background-clip: inherit;
background-clip: initial;
background-clip: revert;
background-clip: revert-layer;
background-clip: unset;
```

### Values

- `border-box`
  - : The background extends to the outside edge of the border (but underneath the border in z-ordering).
- `padding-box`
  - : The background extends to the outside edge of the padding. No background is drawn beneath the border.
- `content-box`
  - : The background is painted within (clipped to) the content box.
- `text`
  - : The background is painted within (clipped to) the foreground text.
- `border-area`
  - : The background is painted within (clipped to) the area painted by the border, taking {{Cssxref("border-width")}} and {{Cssxref("border-style")}} into account but ignoring any transparency introduced by {{Cssxref("border-color")}}.

The `border-area` and `text` values can also be specified together, in either order. In this case, the background is painted within (clipped to) both the area painted by the border and the foreground text.

## Description

The background is always drawn behind the border, so `background-clip: border-box` has a visual effect only when the border is partially opaque or has transparent or partially opaque regions. Also, the `background-clip: text` property has little to no visual effect if the text is fully or partially opaque. Similarly, `background-clip: border-area` has little to no visual effect if the border is fully or partially opaque, because the border is drawn on top of the background.

> [!NOTE]
> Because the [root element](/en-US/docs/Web/HTML/Reference/Elements/html) has a different background painting area, the `background-clip` property has no effect when specified on it. See "[The backgrounds of special elements.](https://drafts.csswg.org/css-backgrounds-3/#special-backgrounds)"

> [!NOTE]
> For documents whose [root element](/en-US/docs/Web/HTML/Reference/Elements/html) is an HTML element: if the computed value of {{cssxref("background-image")}} on the root element is `none` and its {{cssxref("background-color")}} is `transparent`, user agents must instead propagate the computed values of the `background` properties from that element's first HTML {{HTMLElement("body")}} child element. The used values of that `<body>` element's `background` properties are their initial values, and the propagated values are treated as if they were specified on the root element. It is recommended that authors of HTML documents specify the canvas background for the `<body>` element rather than the HTML element.

## Accessibility

When using `background-clip: text`, check that the contrast ratio between the background color and the color of the text placed over it is high enough that people experiencing low vision conditions will be able to read the content of the page.

If the background image does not load, this could also lead to the text becoming unreadable. Add a fallback {{cssxref("background-color")}} to prevent this from happening, and test without the image.

Consider using feature queries with {{cssxref("@supports")}} to test for support of `background-clip: text` and provide an accessible alternative where it is not supported.

When you make text transparent so that the background shows through it, only set the transparent color inside an `@supports` feature query. Otherwise, in browsers that don't support the `background-clip` value you're using, the `background-clip` declaration is ignored, but the text is still transparent and can't be read. This is especially important for `border-area`, which isn't supported in all browsers:

```css
.clipped {
  background-clip: border-area text;
  border-color: transparent;
}

@supports (background-clip: border-area text) {
  .clipped {
    color: transparent;
  }
}
```

## Formal definition

{{cssinfo}}

## Formal syntax

{{csssyntax}}

## Examples

### HTML

```html
<p class="border-box">The background extends behind the border.</p>
<p class="padding-box">
  The background extends to the inside edge of the border.
</p>
<p class="content-box">
  The background extends only to the edge of the content box.
</p>
<p class="text">The background is clipped to the foreground text.</p>
<p class="border-area">
  The background is clipped to the area painted by the border.
</p>
<p class="border-area-text">
  The background is clipped to the border and the foreground text.
</p>
```

### CSS

The `.border-area-text` paragraph only sets its semi-transparent text color inside an {{cssxref("@supports")}} feature query, so its text stays readable in browsers that don't support `border-area`.

```css
p {
  border: 0.8em darkviolet;
  border-style: dotted double;
  margin: 1em 0;
  padding: 1.4em;
  background: linear-gradient(60deg, red, yellow, red, yellow, red);
  font: 900 1.2em sans-serif;
  text-decoration: underline;
}

.border-box {
  background-clip: border-box;
}
.padding-box {
  background-clip: padding-box;
}
.content-box {
  background-clip: content-box;
}

.text {
  background-clip: text;
  color: rgb(0 0 0 / 20%);
}

.border-area {
  background-clip: border-area;
  border-color: transparent;
}

.border-area-text {
  background-clip: border-area text;
  border-color: transparent;
}

@supports (background-clip: border-area text) {
  .border-area-text {
    color: rgb(0 0 0 / 20%);
  }
}
```

#### Result

{{EmbedLiveSample('Examples', 600, 760)}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- The {{cssxref("clip-path")}} property creates a clipping region that defines what part of an _entire element_ should be displayed.
- Background properties: {{cssxref("background")}}, {{cssxref("background-color")}}, {{cssxref("background-image")}}, {{cssxref("background-origin")}}
- [Introduction to the CSS box model](/en-US/docs/Web/CSS/Guides/Box_model/Introduction)
