---
title: "`::-webkit-calendar-picker-indicator` CSS pseudo-element"
short-title: ::-webkit-calendar-picker-indicator
slug: Web/CSS/Reference/Selectors/::-webkit-calendar-picker-indicator
page-type: css-pseudo-element
status:
  - non-standard
browser-compat: css.selectors.-webkit-calendar-picker-indicator
sidebar: cssref
---

{{Non-standard_header}}

The **`::-webkit-calendar-picker-indicator`** [CSS](/en-US/docs/Web/CSS) pseudo-element targets the indicator that opens the date or time picker in supported browsers. The native picker interface itself remains controlled by the browser.

## Syntax

```css
::-webkit-calendar-picker-indicator {
  /* ... */
}
```

## Examples

These examples work in browsers based on Blink and WebKit. The indicator's appearance and availability can vary between browsers and platforms.

### Changing the cursor over the indicator

This example changes the cursor when it is positioned over the indicator in a date input.

#### HTML

```html
<input type="date" />
```

#### CSS

```css
input[type="date"]::-webkit-calendar-picker-indicator {
  cursor: pointer;
}
```

## Specifications

Not part of any standard.

## Browser compatibility

{{Compat}}

## See also

- [`<input type="date">`](/en-US/docs/Web/HTML/Reference/Elements/input/date)
- {{cssxref("::-webkit-inner-spin-button")}}
