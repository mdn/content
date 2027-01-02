---
title: "`prefers-color-scheme` CSS media feature"
short-title: prefers-color-scheme
slug: Web/CSS/Reference/At-rules/@media/prefers-color-scheme
page-type: css-media-feature
browser-compat: css.at-rules.media.prefers-color-scheme
sidebar: cssref
---

The **`prefers-color-scheme`** [CSS](/en-US/docs/Web/CSS) [media feature](/en-US/docs/Web/CSS/Guides/Media_queries/Using#targeting_media_features) is used to detect if a user has requested light or dark color themes.
A user indicates their preference through an operating system setting (e.g., light or dark mode) or a user agent setting. A page that declares a single color scheme with [`<meta name="color-scheme">`](/en-US/docs/Web/HTML/Reference/Elements/meta/name/color-scheme) overrides this preference, as described in [Color scheme set by the page](#color_scheme_set_by_the_page).

## Syntax

- `light`
  - : Indicates that user has notified that they prefer an interface that has a light theme, or has not expressed an active preference.
- `dark`
  - : Indicates that user has notified that they prefer an interface that has a dark theme.

## Embedded elements

For SVG and iframes, `prefers-color-scheme` lets you set a CSS style for the SVG or iframe based on the {{cssxref("color-scheme")}} of the parent element in the web page.
SVGs must be used embedded (i.e., `<img src="circle.svg" alt="circle" />`) as opposed to [inlined in HTML](/en-US/docs/Web/SVG/Guides/SVG_in_HTML#basic_example).
An example of using `prefers-color-scheme` in SVGs can be found in the ["Inherited color scheme in embedded elements"](#inherited_color_scheme_in_embedded_elements) section.

Using `prefers-color-scheme` is allowed in [cross-origin](/en-US/docs/Web/Security/Defenses/Same-origin_policy#cross-origin_network_access) `<svg>` and `<iframe>` elements. Cross-origin elements are elements retrieved from a different host than the page that is referencing them.
To learn more about SVGs, see the [SVG documentation](/en-US/docs/Web/SVG) and for more information about iframes, see the [iframe documentation](/en-US/docs/Web/HTML/Reference/Elements/iframe).

## Color scheme set by the page

A page declares the color schemes it supports with [`<meta name="color-scheme">`](/en-US/docs/Web/HTML/Reference/Elements/meta/name/color-scheme). When its `content` attribute lists a single scheme, such as `light`, `dark` or `only light`, `prefers-color-scheme` matches that scheme instead of the user's preference. When it lists both schemes, such as `light dark`, `prefers-color-scheme` follows the user's preference. The {{cssxref("color-scheme")}} property doesn't have this effect, even when it's set on the root element.

The media feature updates when a script adds, changes or removes the `<meta>` element. {{domxref("MediaQueryList")}} objects then fire a {{domxref("MediaQueryList/change_event", "change")}} event. A theme switcher can change the `content` attribute of the `<meta>` element to control every `prefers-color-scheme` query in the page, including those in the `media` attribute of {{htmlelement("source")}} elements. See [Theme switcher with images](#theme_switcher_with_images) for an example.

## Examples

### Detecting a dark or light theme

A common usage is to use a light color scheme by default, and then use `prefers-color-scheme: dark` to override the colors to a darker variant. It is also possible to do it the other way around.

This example shows both options: Theme A uses light colors, but can be overridden to dark colors. Theme B uses dark colors, but can be overridden to light colors. In the end, if the browser supports `prefers-color-scheme`, both themes will be light or dark.

#### HTML

```html
<div class="box theme-a">Theme A (initial)</div>
<div class="box theme-a adaptive">Theme A (changed if dark preferred)</div>
<br />

<div class="box theme-b">Theme B (initial)</div>
<div class="box theme-b adaptive">Theme B (changed if light preferred)</div>
```

#### CSS

```css hidden
div.box {
  display: inline-block;
  padding: 1em;
  margin: 6px;
  outline: 2px solid black;
  width: 12em;
  height: 2em;
  vertical-align: middle;
}
```

Theme A (brown) uses a light color scheme by default, but will switch to a dark scheme based on the media query:

```css
.theme-a {
  background: #ddccaa;
  color: #773311;
}
@media (prefers-color-scheme: dark) {
  .theme-a.adaptive {
    background: #775533;
    color: #ddccbb;
    outline: 5px dashed black;
  }
}
```

Theme B (blue) uses a dark color scheme by default, but will switch to a light scheme based on the media query:

```css
.theme-b {
  background: #444477;
  color: #bbbbdd;
}
@media (prefers-color-scheme: light) {
  .theme-b.adaptive {
    background: #bbccdd;
    color: #333344;
    outline: 5px dotted black;
  }
}
```

#### Result

The left boxes shows Theme A and Theme B as they would appear without the `prefers-color-scheme` media query. The right boxes show the same themes, but one of them will be changed to a darker or lighter variant based on the user's active color scheme. The outline of one box will be dashed or dotted if it was changed based on your browser or operating systems settings.

{{EmbedLiveSample("Detecting_a_dark_or_light_theme", "100%", "200px")}}

### Inherited color scheme in embedded elements

The following example shows how to use the `prefers-color-scheme` media feature in an embedded element to inherit a color scheme from a parent element.
A script is used to set the source of the `<img>` elements and their `alt` attributes. This would normally be done in HTML as `<img src="circle.svg" alt="circle" />`.

You should see three circles, with one drawn in a different color.
The first circle inherits the `color-scheme` from the OS and can be toggled using the system OS's theme switcher.

The second and third circles inherit the `color-scheme` from the embedding element; the `@media` query allows setting styles of the SVG content based on the parent element's `color-scheme`.
In this case, the parent element with a `color-scheme` CSS property is a `<div>`.

```html
<div>
  <img alt="circle" src="" />
</div>
<div class="light">
  <img alt="circle" src="" />
</div>
<div class="dark">
  <img alt="circle" src="" />
</div>
```

```css
.light {
  color-scheme: light;
}

.dark {
  color-scheme: dark;
}
```

```js
// Embed an SVG for all <img> elements
for (const img of document.querySelectorAll("img")) {
  img.src = `data:image/svg+xml;base64,${window.btoa(`
    <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <style>
        :root { color: blue }
        @media (prefers-color-scheme: dark) {
          :root { color: purple }
        }
      </style>
      <circle fill="currentColor" cx="16" cy="16" r="16"/>
    </svg>
  `)}`;
}
```

{{EmbedLiveSample("inherited_color_scheme_in_embedded_elements")}}

### Theme switcher with images

This example demonstrates how a script controls every `prefers-color-scheme` query in a page by letting the user pick a light or dark theme for the page, or follow their system setting.

#### HTML

The page's {{htmlelement("head")}} contains a `<meta name="color-scheme">` element that starts with `light dark`, so `prefers-color-scheme` follows the user's preference.

```html
<meta name="color-scheme" content="light dark" />
```

The page's {{htmlelement("body")}} contains the theme picker. A {{htmlelement("picture")}} element uses `prefers-color-scheme` in the `media` attribute of its {{htmlelement("source")}} element to choose a logo for the current scheme.

```html
<label>
  Theme
  <select id="theme">
    <option value="light dark">System</option>
    <option value="light">Light</option>
    <option value="dark">Dark</option>
  </select>
</label>

<picture>
  <source srcset="logo-dark.png" media="(prefers-color-scheme: dark)" />
  <img src="logo-light.png" alt="Company logo" />
</picture>
```

#### CSS

The {{cssxref("border-color")}} of the `<picture>` element changes with the theme. The `@media (prefers-color-scheme: dark)` block follows the theme the script sets, so the page needs no separate class or attribute for the theme.

```css
picture {
  display: inline-block;
  border: 4px solid #333333;
}

@media (prefers-color-scheme: dark) {
  picture {
    border-color: #dddddd;
  }
}
```

#### JavaScript

When the user picks a theme, the script copies the option's value to the `content` attribute. Picking "Light" or "Dark" leaves a single scheme, so `prefers-color-scheme` matches it and the browser loads the logo for that scheme. Picking "System" restores `light dark`.

```js
const meta = document.querySelector('meta[name="color-scheme"]');
const select = document.querySelector("#theme");

select.addEventListener("change", () => {
  meta.content = select.value;
});
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{cssxref("color-scheme")}} property
- [`<meta name="color-scheme">`](/en-US/docs/Web/HTML/Reference/Elements/meta/name/color-scheme)
- {{HTTPHeader("Sec-CH-Prefers-Color-Scheme")}} HTTP Header [User Agent Client Hint](/en-US/docs/Web/HTTP/Guides/Client_hints#user_agent_client_hints)
- [Simulate prefers-color-scheme in Firefox](https://firefox-source-docs.mozilla.org/devtools-user/page_inspector/how_to/examine_and_edit_css/index.html#view-media-rules-for-prefers-color-scheme)
- [Video: Coding a Dark Mode for your Website](https://www.youtube.com/watch?v=jmepqJ5UbuM)
- [Redesigning your product and website for dark mode](https://stuffandnonsense.co.uk/blog/redesigning-your-product-and-website-for-dark-mode/)
- Changing color schemes in [Windows](https://blogs.windows.com/windowsexperience/2019/04/01/windows-10-tip-dark-theme-in-file-explorer/), [macOS](https://developer.apple.com/design/human-interface-guidelines/dark-mode), [Android](https://www.theverge.com/2019/5/7/18530599/google-android-q-features-hands-on-dark-mode-gestures-accessibility-io-2019), or [other platforms](https://support.mozilla.org/en-US/questions/1271928).
