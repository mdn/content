---
title: Using multiple font faces
slug: Web/CSS/Guides/Fonts/Using_multiple_font_faces
page-type: guide
sidebar: cssref
---

A font family is a collection of related font faces. For example, the JetBrains Mono font family includes regular, bold, and italic font faces, along with variations in font weight.

Static font files can represent individual font weights and styles. Multiple `@font-face` rules can associate these files with a single font family.

This guide explains how to define and use multiple font faces under a single font family name in CSS.

## Defining multiple font faces

The `@font-face` at-rule uses several descriptors to define a font face:

- `font-family`: Specifies the name of the font family.
- `src`: Specifies the font resource to load.
- `font-weight`: Identifies the weight of the font face, such as regular or bold.
- `font-style`: Identifies the style of the font face, such as normal or italic.

## Applying font weights and styles

### HTML

```html
<p class="regular">Regular - 400, normal</p>
<p class="bold">Bold - 700, normal</p>
<p class="italic">Italic - 400, italic</p>
```

### CSS

```css
@font-face {
  font-family: "Fira Sans";
  src: url("https://mdn.github.io/shared-assets/fonts/FiraSans-Regular.woff2")
    format("woff2");
  font-weight: 400;
  font-style: normal;
}

@font-face {
  font-family: "Fira Sans";
  src: url("https://mdn.github.io/shared-assets/fonts/FiraSans-Bold.woff2")
    format("woff2");
  font-weight: 700;
  font-style: normal;
}

@font-face {
  font-family: "Fira Sans";
  src: url("https://mdn.github.io/shared-assets/fonts/FiraSans-Italic.woff2")
    format("woff2");
  font-weight: 400;
  font-style: italic;
}

body {
  font-family: "Fira Sans", sans-serif;
  font-synthesis: none;
  font-size: 24px;
}

.regular {
  font-weight: 400;
  font-style: normal;
}

.bold {
  font-weight: 700;
  font-style: normal;
}

.italic {
  font-weight: 400;
  font-style: italic;
}
```

### Result

{{EmbedLiveSample("Applying font weights and styles", "", "200")}}

## Understanding font selection

Sharing the same `font-family` name across multiple `@font-face` rules groups separate font files, such as regular, bold, and italic, into a single font family. This allows developers to style text using the `font-weight` and `font-style` properties without declaring a different family name for each variation.

The browser selects the appropriate font face by matching the requested font weight and style against the available font face descriptors. It then attempts to load a supported font resource from the `src` descriptor.

## See also

- {{cssxref("@font-face")}}
- {{cssxref("font-family")}}
- {{cssxref("font-weight")}}
- {{cssxref("font-style")}}
