---
title: Experimental features in Firefox
short-title: Experimental features
slug: Mozilla/Firefox/Experimental_features
page-type: guide
sidebar: firefox
---

This page lists Firefox's experimental and partially-implemented features, including evolving or proposed web platform standards.
Each entry below includes information about the builds in which a feature is included (Nightly, Beta, Developer Edition, or Release), whether it is activated by default or not, and the name of the **preference** you can use to activate or configure the feature.
The description of each feature also includes links to relevant [Bugzilla bugs](https://bugzilla.mozilla.org) that implement or enable the feature.
This information allows you to try out experimental features and provide feedback before they are officially released.

In terms of lifecycle, new features usually appear first in [Nightly](https://www.firefox.com/en-US/channel/desktop/#nightly), where they are often enabled by default for early feedback and testing.
If no major problems are found, they are included in [Beta](https://www.firefox.com/en-US/channel/desktop/#beta) and [Developer Edition](https://www.firefox.com/en-US/channel/desktop/developer/) pre-release builds. Finally, approved features ship in the [stable Release](https://www.firefox.com/en-US/) channel.
When a feature is enabled by default in a release, it is no longer considered experimental and is removed from this page.

To enable these features, enter `about:config` in the Firefox address bar, search for the associated **preference** and change its value, which is usually a toggle between `true` and `false`.
Depending on the feature, you might need to restart the browser for the change to take effect.
Check the [Firefox Configuration Editor](https://support.mozilla.org/en-US/kb/about-config-editor-firefox) support article for more information about managing preferences in Firefox.

## HTML

### Layout for input type="search"

Layout for `input type="search"` has been updated. This causes a search field to have a clear icon once someone starts typing in it, to match other browser implementations. (See [Firefox bug 558594](https://bugzil.la/558594) for more details.)

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 81            | No                  |
| Developer Edition | 81            | No                  |
| Beta              | 81            | No                  |
| Release           | 81            | No                  |

- `layout.forms.input-type-search.enabled`
  - : Set to `true` to enable.

### Toggle password display

HTML password input elements ([`<input type="password">`](/en-US/docs/Web/HTML/Reference/Elements/input/password)) include an "eye" icon that can be toggled to display or obscure the password text ([Firefox bug 502258](https://bugzil.la/502258)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 96            | No                  |
| Developer Edition | 96            | No                  |
| Beta              | 96            | No                  |
| Release           | 96            | No                  |

- `layout.forms.reveal-password-button.enabled`
  - : Set to `true` to enable.

### Time picker in `datetime-local` and `time` input elements

The HTML [`<input type="datetime-local">`](/en-US/docs/Web/HTML/Reference/Elements/input/datetime-local) and [`<input type="time">`](/en-US/docs/Web/HTML/Reference/Elements/input/time) elements support a time picker. ([Firefox bug 1726108](https://bugzil.la/1726108)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 144           | No                  |
| Developer Edition | 144           | No                  |
| Beta              | 144           | No                  |
| Release           | 144           | No                  |

- `dom.forms.datetime.timepicker`
  - : Set to `true` to enable.

### `alpha` and `colorspace` attributes in `color` input elements

The HTML [`<input type="color">`](/en-US/docs/Web/HTML/Reference/Elements/input/color) element supports [`alpha`](/en-US/docs/Web/HTML/Reference/Elements/input/color#alpha) & [`colorspace`](/en-US/docs/Web/HTML/Reference/Elements/input/color#colorspace) attributes. ([Firefox bug 1919718](https://bugzil.la/1919718)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 149           | Yes                 |
| Developer Edition | -             | -                   |
| Beta              | -             | -                   |
| Release           | -             | -                   |

- `dom.forms.html_color_picker.enabled`
  - : Set to `true` to enable.

### `headingoffset` and `headingreset` attributes

The [`headingoffset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset) global attribute increases the computed heading level of the [heading elements](/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) inside the element it is set on, so that a component can use the same heading markup wherever it appears in a page. The [`headingreset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingreset) attribute stops the offsets of ancestor elements from applying to the headings inside the element it is set on. ([Firefox bug 1974383](https://bugzil.la/1974383)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 153           | No                  |
| Developer Edition | 153           | No                  |
| Beta              | 153           | No                  |
| Release           | 153           | No                  |

- `dom.headingoffset.enabled`
  - : Set to `true` to enable.

### `<script type="speculationrules">`

The [Speculation Rules API](/en-US/docs/Web/API/Speculation_Rules_API) provides a mechanism to improve performance for future navigations by specifying which resources should be prefetched or prerendered based on factors such as user behavior towards links.

Initial support included [`prefetch`](/en-US/docs/Web/HTML/Reference/Elements/script/type/speculationrules#prefetch) only, with resources identified by a [`urls`](/en-US/docs/Web/HTML/Reference/Elements/script/type/speculationrules#urls) list and [`immediate`](/en-US/docs/Web/HTML/Reference/Elements/script/type/speculationrules#immediate) eagerness. This also includes support for the {{domxref("PerformanceResourceTiming.deliveryType")}} property's `navigational-prefetch` value. ([Firefox bug 2041381](https://bugzil.la/2041381)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 155           | Yes                 |
| Developer Edition | 155           | No                  |
| Beta              | 155           | No                  |
| Release           | 155           | No                  |

- `dom.speculation_rules.enabled`
  - : Set to `true` to enable.

#### Moderate eagerness

With [`moderate`](/en-US/docs/Web/HTML/Reference/Elements/script/type/speculationrules#moderate) eagerness, a matching prefetch starts once the user hovers over a link for a short time (200 milliseconds by default). ([Firefox bug 2061013](https://bugzil.la/2061013)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 158           | Yes                 |
| Developer Edition | 158           | No                  |
| Beta              | 158           | No                  |
| Release           | 158           | No                  |

- `dom.speculation_rules.enabled`
  - : Set to `true` to enable.

#### Speculation-Rules header

The {{httpheader("Speculation-Rules")}} HTTP response header lists the URLs of external files containing speculation rules, as an alternative to an inline `<script type="speculationrules">` element. The header applies to top-level documents only, and each file must be served with the `application/speculationrules+json` MIME type. ([Firefox bug 2020709](https://bugzil.la/2020709)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 160           | Yes                 |
| Developer Edition | 160           | No                  |
| Beta              | 160           | No                  |
| Release           | 160           | No                  |

- `dom.speculation_rules.enabled`
  - : Set to `true` to enable.

### Cross-document view transitions

[Cross-document view transitions](/en-US/docs/Web/API/View_Transition_API/Using#basic_mpa_view_transition) can be used to animate the transition between same-origin page navigations in a multi-page application.
Both pages must opt in to the transition using the CSS {{cssxref("@view-transition")}} at-rule.
To customize the transition with JavaScript, use the {{domxref("Window.pageswap_event", "pageswap")}} event ({{domxref("PageSwapEvent")}}), which fires on the old page just before it is replaced. You can also use the {{domxref("Window.pagereveal_event", "pagereveal")}} event ({{domxref("PageRevealEvent")}}), which fires on the new page when it is first shown.
The {{domxref("CSSViewTransitionRule")}} interface represents an `@view-transition` rule in the CSS Object Model.
Note that [render blocking](#render_blocking) may be used to ensure that important parts of the new page are loaded before the transition starts.
([Firefox bug 2084340](https://bugzil.la/2084340)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 161           | Yes                 |
| Developer Edition | 160           | No                  |
| Beta              | 160           | No                  |
| Release           | 160           | No                  |

- `dom.viewTransitions.cross-document.enabled`
  - : Set to `true` to enable.

### Render blocking

The `blocking="render"` attribute of the {{HTMLElement("link",,"blocking")}}, {{HTMLElement("script",,"blocking")}}, and {{HTMLElement("style",,"blocking")}} elements is supported.
This lets you block rendering of the page until the marked stylesheet has loaded or script has run, so the page doesn't first appear unstyled or incomplete.
You can also use [`<link rel="expect">`](/en-US/docs/Web/HTML/Reference/Attributes/rel#expect) with `blocking="render"` to block rendering until a particular element in the document has been parsed.
The {{domxref("PerformanceResourceTiming.renderBlockingStatus")}} property indicates whether a resource blocked rendering.
([Firefox bug 1751383](https://bugzil.la/1751383), [Firefox bug 2053279](https://bugzil.la/2053279)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 161           | Yes                 |
| Developer Edition | 160           | No                  |
| Beta              | 160           | No                  |
| Release           | 160           | No                  |

- `dom.element.blocking.enabled`
  - : Set to `true` to enable.

### Lazy loading for video and audio

The `loading` attribute of the {{HTMLElement("video", "", "#loading")}} and {{HTMLElement("audio", "", "#loading")}} elements, and the {{domxref("HTMLMediaElement.loading")}} property that reflects it, are now supported. With `loading="lazy"`, the browser defers loading the media, loading the video's poster image, and starting `autoplay` playback until the element is near the viewport. ([Firefox bug 2005072](https://bugzil.la/2005072)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 160           | No                  |
| Developer Edition | 160           | No                  |
| Beta              | 160           | No                  |
| Release           | 160           | No                  |

- `media.lazy_loading.enabled`
  - : Set to `true` to enable.

## CSS

### `circle()` and `ellipse()` allow `farthest-corner` and `closest-corner` keywords

The `farthest-corner` and `closest-corner` keywords can now be used for specifying the radii values of the [`ellipse()`](/en-US/docs/Web/CSS/Reference/Values/basic-shape/ellipse) and [`circle()`](/en-US/docs/Web/CSS/Reference/Values/basic-shape/circle) CSS basic shapes.
(See [Firefox bug 2037673](https://bugzil.la/2037673) for more details.)

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 153           | Yes                 |
| Developer Edition | 153           | No                  |
| Beta              | 153           | No                  |
| Release           | 153           | No                  |

- `layout.css.ellipse-corners.enabled`
  - : Set to `true` to enable.

### Hex boxes to display stray control characters

This feature renders control characters (Unicode category Cc) other than _tab_ (`U+0009`), _line feed_ (`U+000A`), _form feed_ (`U+000C`), and _carriage return_ (`U+000D`) as a hex box when they are not expected. (See [Firefox bug 1099557](https://bugzil.la/1099557) for more details.)

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 43            | Yes                 |
| Developer Edition | 43            | No                  |
| Beta              | 43            | No                  |
| Release           | 43            | No                  |

- `layout.css.control-characters.visible`
  - : Set to `true` to enable.

### initial-letter property

The {{cssxref("initial-letter")}} CSS property is part of the [CSS Inline Layout](https://drafts.csswg.org/css-inline/) specification and allows you to specify how dropped, raised, and sunken initial letters are displayed. (See [Firefox bug 1223880](https://bugzil.la/1223880) for more details.)

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 50            | No                  |
| Developer Edition | 50            | No                  |
| Beta              | 50            | No                  |
| Release           | 50            | No                  |

- `layout.css.initial-letter.enabled`
  - : Set to `true` to enable.

### fit-content() function

The [`fit-content()`](/en-US/docs/Web/CSS/Reference/Values/fit-content_function) function as it applies to {{cssxref("width")}} and other sizing properties. This function is already well-supported for CSS Grid Layout track sizing. (See [Firefox bug 1312588](https://bugzil.la/1312588) for more details.)

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 91            | No                  |
| Developer Edition | 91            | No                  |
| Beta              | 91            | No                  |
| Release           | 91            | No                  |

- `layout.css.fit-content-function.enabled`
  - : Set to `true` to enable.

### prefers-reduced-transparency media feature

The CSS {{cssxref("@media/prefers-reduced-transparency")}} media feature lets you detect if a user has enabled the setting to minimize the amount of transparent or translucent layer effects on their device.
See ([Firefox bug 1736914](https://bugzil.la/1736914)) for more details.

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 113           | No                  |
| Developer Edition | 113           | No                  |
| Beta              | 113           | No                  |
| Release           | 113           | No                  |

- `layout.css.prefers-reduced-transparency.enabled`
  - : Set to `true` to enable.

### inverted-colors media feature

The CSS {{cssxref("@media/inverted-colors")}} media feature lets you detect if a user agent or the underlying operating system is inverting colors.
See ([Firefox bug 1794628](https://bugzil.la/1794628)) for more details.

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 114           | No                  |
| Developer Edition | 114           | No                  |
| Beta              | 114           | No                  |
| Release           | 114           | No                  |

- `layout.css.inverted-colors.enabled`
  - : Set to `true` to enable.

### Vendor-prefixed transform properties

The `-moz-` prefixed [CSS transform](/en-US/docs/Web/CSS/Guides/Transforms) properties can be disabled by setting the `layout.css.prefixes.transforms` preference to `false`. The intent is to disable these once the standard CSS zoom properties are well supported. ([Firefox bug 1886134](https://bugzil.la/1886134), [Firefox bug 1855763](https://bugzil.la/1855763)).

Specifically, this preference will disable the following prefixed properties:

- `-moz-backface-visibility`
- `-moz-perspective`
- `-moz-perspective-origin`
- `-moz-transform`
- `-moz-transform-origin`
- `-moz-transform-style`

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 120           | Yes                 |
| Developer Edition | 120           | Yes                 |
| Beta              | 120           | Yes                 |
| Release           | 120           | Yes                 |

- `layout.css.prefixes.transforms`
  - : Set to `true` to enable.

### Symmetrical `letter-spacing`

The CSS {{cssxref("letter-spacing")}} property now splits the specified letter spacing evenly on both sides of each character. This is unlike the current behavior where spacing is added primarily to one side. This approach can improve text spacing, especially in mixed-directional text.
([Firefox bug 1891446](https://bugzil.la/1891446)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 128           | Yes                 |
| Developer Edition | 128           | Yes                 |
| Beta              | 127           | No                  |
| Release           | 127           | No                  |

- `layout.css.letter-spacing.model`
  - : Set to `true` to enable.

### Allow pseudo-elements after element-backed pseudo-elements

Work has started on allowing [pseudo-elements](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements) such as {{cssxref("::first-letter")}} and {{cssxref("::before")}} to be appended to [element-backed pseudo-elements](/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements#element-backed_pseudo-elements) such as {{cssxref("::details-content")}} and {{cssxref("::file-selector-button")}}.

This will allow users to, for example, style the first letter of the {{htmlElement("details")}} element by using the CSS selector `::details-content::first-letter` or add content before an {{HTMLElement("input") }} of [`type="file"`](/en-US/docs/Web/HTML/Reference/Elements/input/file) using the CSS selector `::file-selector-button::before`.

Currently, only support for `::details-content::first-letter` can be parsed using `@supports(::details-content::first-letter)`.
The `::file-selector-button` pseudo-element is not yet marked as an element-based pseudo-element, so there is no way to test this.
([Firefox bug 1953557](https://bugzil.la/1953557), [Firefox bug 1941406](https://bugzil.la/1941406)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 138           | No                  |
| Developer Edition | 138           | No                  |
| Beta              | 138           | No                  |
| Release           | 138           | No                  |

### `:heading` and `:heading()` pseudo-classes

The {{cssxref(":heading")}} pseudo-class allows you to style all [heading elements](/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) (`<h1>`-`<h6>`) at once, rather than targeting them individually. The {{cssxref(":heading()")}} functional pseudo-class allows you to style heading elements that match a comma-separated list of integers that match the heading levels. ([Firefox bug 1974386](https://bugzil.la/1974386) & [Firefox bug 1984310](https://bugzil.la/1984310)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 142           | No                  |
| Developer Edition | 142           | No                  |
| Beta              | 142           | No                  |
| Release           | 142           | No                  |

- `layout.css.heading-selector.enabled`
  - : Set to `true` to enable.

### `@custom-media` at-rule

The {{cssxref("@custom-media")}} CSS at-rule defines aliases for long or complex media queries. Instead of repeating the same hardcoded `<media-query-list>` in multiple `@media` at-rules, it can be defined once in a `@custom-media` at-rule and referenced throughout the stylesheet whenever needed. ([Firefox bug 1744292](https://bugzil.la/1744292)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 148           | No                  |
| Developer Edition | 148           | No                  |
| Beta              | 148           | No                  |
| Release           | 148           | No                  |

- `layout.css.custom-media.enabled`
  - : Set to `true` to enable.

### `base-select` value for `appearance` CSS property

The [`base-select`](/en-US/docs/Web/CSS/Reference/Properties/appearance#base-select) value for the {{cssxref("appearance")}} CSS property, relevant only to the {{htmlelement("select")}} element and {{cssxref("::picker()", "::picker(select)")}} pseudo-element, allows you to fully style them. Currently only styling of the `<select>` element is supported. Styling of the `::picker(select)` pseudo-element will be added in future versions. This feature is part of the [Customizable Select elements](/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select) work. Two preferences need be enabled to use it. ([Firefox bug 1974787](https://bugzil.la/1974787)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 149           | No                  |
| Developer Edition | 149           | No                  |
| Beta              | 149           | No                  |
| Release           | 149           | No                  |

- `dom.select.customizable_select.enabled`
  - : Set to `true` to enable.
- `layout.css.appearance-base.enabled`
  - : Set to `true` to enable.

### Absolutely positioned elements in multi-column containers and printing

Absolutely positioned elements inside [multi-column containers](/en-US/docs/Web/CSS/Guides/Multicol_layout) and when printing are now correctly positioned and fragmented.
This improves interoperability with other browsers and prevents layout issues such as overlapping text or content loss.
([Firefox bug 2018797](https://bugzil.la/2018797)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 150           | Yes                 |
| Developer Edition | 150           | No                  |
| Beta              | 150           | No                  |
| Release           | 150           | No                  |

- `layout.abspos.fragmentainer-aware-positioning.enabled`
  - : Set to `true` to enable.

### `@container style()` range syntax queries

The [`@container`](/en-US/docs/Web/CSS/Reference/At-rules/@container) CSS at-rule [`style()`](/en-US/docs/Web/CSS/Guides/Containment/Container_size_and_style_queries#container_style_queries) queries now supports the _range syntax_. This allows you to check if a container has a valid CSS custom property and compare its value with comparison operators like `>`, `<`, `>=`, and `<=` and apply styles to its children accordingly. ([Firefox bug 2024601](https://bugzil.la/2024601)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 151           | No                  |
| Developer Edition | 151           | No                  |
| Beta              | 151           | No                  |
| Release           | 151           | No                  |

- `layout.css.attr.enabled`
  - : Set to `true` to enable.

### Updating attributes of external resources

The {{cssxref("link-parameters")}} CSS property and {{cssxref("param")}} CSS function are now supported. This allows the user to update attributes of external resources, such as SVGs, that have their attributes set with the {{cssxref("env")}} CSS function. This means that a single external resource can be used rather than creating multiple variations that only have different colors or other values. ([Firefox bug 2046153](https://bugzil.la/2046153)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 154           | Yes                 |
| Developer Edition | 153           | No                  |
| Beta              | 153           | No                  |
| Release           | 153           | No                  |

- `layout.css.link-parameters.enabled`
  - : Set to `true` to enable.

### Truncating content with `line-clamp`

The {{cssxref("line-clamp")}} CSS property now works without the `-webkit-` vendor prefix, though at this stage it does not support the `no-ellipsis` and `<string>` values. ([Firefox bug 2042986](https://bugzil.la/2042986)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 154           | No                  |
| Developer Edition | 154           | No                  |
| Beta              | 154           | No                  |
| Release           | 154           | No                  |

- `layout.css.line-clamp.enabled`
  - : Set to `true` to enable.

### Percentage values for `text-decoration-inset`

The {{cssxref("text-decoration-inset")}} CSS property now supports percentages as values. The percentage value specifies the size of the inset as a percentage of the inline size of the decorating box or of each individual box fragment, depending on the value of {{cssxref("box-decoration-break")}}. ([Firefox bug 2044602](https://bugzil.la/2044602)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 154           | No                  |
| Developer Edition | 154           | No                  |
| Beta              | 154           | No                  |
| Release           | 154           | No                  |

- `layout.css.text-decoration-inset-percentage.enabled`
  - : Set to `true` to enable.

### `named-feature()` support queries

The `named-feature()` function in the {{cssxref("@supports")}} at-rule lets you test whether the browser supports a feature that has no other detectable syntax, for example `@supports named-feature(anchor-position-follows-transforms)`.
([Firefox bug 2042977](https://bugzil.la/2042977) and [Firefox bug 2055354](https://bugzil.la/2055354)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 156           | No                  |
| Developer Edition | 156           | No                  |
| Beta              | 156           | No                  |
| Release           | 156           | No                  |

- `layout.css.anchor-positioning.follows-transforms.enabled`
  - : Set to `true` to enable.

### `corner-shape` properties

The {{cssxref("corner-shape")}} shorthand property and its constituent longhand properties are now supported in Nightly. These properties let you customize corner shapes using one of the {{cssxref("corner-shape-value")}} keyword values or the {{cssxref("superellipse")}} function.
([Firefox bug 2070927](https://bugzil.la/2070927)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 158           | Yes                 |
| Developer Edition | 157           | No                  |
| Beta              | 157           | No                  |
| Release           | 157           | No                  |

- `layout.css.corner-shape.enabled`
  - : Set to `true` to enable.

### `margin-trim` property

The {{cssxref("margin-trim")}} property is now supported in Nightly for block containers. It removes the block-axis margins of child elements at the container's start edge, end edge, or both, while keeping the margins between siblings.
([Firefox bug 2051240](https://bugzil.la/2051240)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 161           | Yes                 |
| Developer Edition | 161           | No                  |
| Beta              | 161           | No                  |
| Release           | 161           | No                  |

- `layout.css.margin-trim.enabled`
  - : Set to `true` to enable.

### `match-parent` value for `quotes`

The {{cssxref("quotes", "match-parent", "#match-parent")}} value of the {{cssxref("quotes")}} CSS property is now supported in Nightly.

This value makes an element use the same set of quotation-mark pairs as its parent element.
If the parent's `quotes` value is an explicit list of pairs, the element uses quotation marks from that list.
If it is `auto`, the element uses the set for the parent element's language.
The specific pair of opening and closing quotation marks used depends on the nesting level of the quote.

Firefox's default styles for nested {{htmlelement("q")}} elements use this value.
As a result, a nested quote automatically uses the same quotation style as the outer quote, even when the nested quote is in a different language.
([Firefox bug 1752382](https://bugzil.la/1752382)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 161           | Yes                 |
| Developer Edition | 161           | No                  |
| Beta              | 161           | No                  |
| Release           | 161           | No                  |

- `layout.css.quotes.match-parent.enabled`
  - : Set to `true` to enable.

### `text-autospace-size` property

The {{cssxref("text-autospace-size")}} property is now supported in Nightly. It sets the amount of space that {{cssxref("text-autospace")}} adds between Chinese/Japanese/Korean (CJK) and non-CJK characters.
([Firefox bug 2086765](https://bugzil.la/2086765)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 161           | Yes                 |
| Developer Edition | 161           | No                  |
| Beta              | 161           | No                  |
| Release           | 161           | No                  |

- `layout.css.text-autospace-size.enabled`
  - : Set to `true` to enable.

### `prefers-color-scheme` reflects `<meta name="color-scheme">`

The {{cssxref("@media/prefers-color-scheme", "prefers-color-scheme")}} media feature reflects the color scheme declared by a [`<meta name="color-scheme">`](/en-US/docs/Web/HTML/Reference/Elements/meta/name/color-scheme) element, when the element specifies a single scheme. This allows better selection of images and videos by color scheme. It also makes theme switchers easier to implement.
([Firefox bug 2085572](https://bugzil.la/2085572)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 161           | Yes                 |
| Developer Edition | 161           | No                  |
| Beta              | 161           | No                  |
| Release           | 161           | No                  |

- `layout.css.prefers-color-scheme.meta-tag.enabled`
  - : Set to `true` to enable.

### `prefers-color-scheme` reflects `<meta name="color-scheme">`

The {{cssxref("random-item")}} CSS function selects one value at random from a list of values, and uses it in a property value.
([Firefox bug 2092915](https://bugzil.la/2092915)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 162           | Yes                 |
| Developer Edition | 162           | No                  |
| Beta              | 162           | No                  |
| Release           | 162           | No                  |

- `layout.css.random-item.enabled`
  - : Set to `true` to enable.

- **`random-item()` CSS function** (`layout.css.random-item.enabled`): The `random-item()` CSS function selects a random value from a provided list. An optional `<random-key>` parameter synchronizes the selection across elements or properties sharing the same key. ([Firefox bug 2092915](https://bugzil.la/2092915))

## SVG

**No experimental features in this release cycle.**

## MathML

### Disable `href` on non-`<a>` MathML elements

When enabled, the [`href`](/en-US/docs/Web/MathML/Reference/Global_attributes/href) global attribute no longer creates a hyperlink on MathML elements other than `<a>`, aligning Firefox with the [MathML Core specification](https://w3c.github.io/mathml-core/#the-a-element), which only defines hyperlinks on the `<a>` element. ([Firefox bug 2026848](https://bugzil.la/2026848)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 151           | Yes                 |
| Developer Edition | 151           | No                  |
| Beta              | 151           | No                  |
| Release           | 151           | No                  |

- `mathml.href_link_on_non_anchor_element.disabled`
  - : Set to `true` to enable.

### Implement the `MathMLAnchorElement` interface

When enabled, the MathML [`<a>`](/en-US/docs/Web/MathML/Reference/Element/a) element is correctly represented in the DOM by the [`MathMLAnchorElement`](/en-US/docs/Web/API/MathMLAnchorElement) interface rather than the generic [`MathMLElement`](/en-US/docs/Web/API/MathMLElement) interface. ([Firefox bug 2059312](https://bugzil.la/2059312)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 155           | Yes                 |
| Developer Edition | 155           | No                  |
| Beta              | 155           | No                  |
| Release           | 155           | No                  |

- `mathml.a.element.enabled`
  - : Set to `true` to enable.

### New `MathMLAnchorElement` properties

The {{domxref("MathMLAnchorElement")}} interface now supports the {{domxref("MathMLAnchorElement.download", "download")}}, {{domxref("MathMLAnchorElement.ping", "ping")}}, {{domxref("MathMLAnchorElement.rel", "rel")}}, {{domxref("MathMLAnchorElement.relList", "relList")}}, and {{domxref("MathMLAnchorElement.referrerPolicy", "referrerPolicy")}} properties. ([Firefox bug 2064612](https://bugzil.la/2064612)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 159           | Yes                 |
| Developer Edition | 159           | No                  |
| Beta              | 159           | No                  |
| Release           | 159           | No                  |

- `mathml.a.element.enabled`
  - : Set to `true` to enable.

## JavaScript

### TC39 Intl.Locale info proposal

The [TC39 Intl.Locale info proposal](https://github.com/tc39/proposal-intl-locale-info) is now supported.
This includes all the instance methods on `Intl.Locale` that are prefixed with "get" — {{jsxref("Intl/Locale/getCalendars", "Intl.Locale.prototype.getCalendars()")}}, {{jsxref("Intl/Locale/getCollations", "Intl.Locale.prototype.getCollations()")}}, {{jsxref("Intl/Locale/getHourCycles", "Intl.Locale.prototype.getHourCycles()")}}, {{jsxref("Intl/Locale/getNumberingSystems", "Intl.Locale.prototype.getNumberingSystems()")}}, {{jsxref("Intl/Locale/getTextInfo", "Intl.Locale.prototype.getTextInfo()")}}, {{jsxref("Intl/Locale/getTimeZones", "Intl.Locale.prototype.getTimeZones()")}}, {{jsxref("Intl/Locale/getWeekInfo", "Intl.Locale.prototype.getWeekInfo()")}}.
([Firefox bug 1693576](https://bugzil.la/1693576)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 152           | No                  |
| Developer Edition | —             | —                   |
| Beta              | —             | —                   |
| Release           | —             | —                   |

- `javascript.options.experimental.intl_locale_info`
  - : Set to `true` to enable on Nightly.

### Multiple import maps

Support for [multiple import maps](/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap#merging_multiple_import_maps).
These give developers more flexibility when structuring and loading JavaScript modules, because they no longer need to know all their module mappings up front, and declare them in a single import map loading any modules.
([Firefox bug 1916277](https://bugzil.la/1916277)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 150           | No                  |
| Developer Edition | 150           | No                  |
| Beta              | 150           | No                  |
| Release           | 150           | No                  |

- `dom.multiple_import_maps.enabled`
  - : Set to `true` to enable.

### Buffer boundary assertions in regular expressions

The [`\A`, `\z`, and `\Z` buffer boundary assertions](/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Buffer_boundary_assertion) are now supported.
`\A` and `\z` allow you to match the start or end of the entire input, while `\Z` matches the end of the input, ignoring a line terminator.
The assertions are unaffected by the [`m`](/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/multiline) flag (unlike `^` and `$`) and can only be used in [Unicode-aware mode](/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/unicode#unicode-aware_mode) (with `u` or `v` flag set).
([Firefox bug 2047706](https://bugzil.la/2047706)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 155           | No                  |
| Developer Edition | —             | —                   |
| Beta              | —             | —                   |
| Release           | —             | —                   |

- `javascript.options.experimental.regexp_buffer_boundaries`
  - : Set to `true` to enable on Nightly.

### TC39 export `*` default proposal

The [TC39 export `*` default proposal](https://github.com/tc39/proposal-export-star-default) allows [`export * from`](/en-US/docs/Web/JavaScript/Reference/Statements/export#re-exporting_aggregating) declarations to re-export a module's default export along with its named exports. Without this, `export * from` skips a module's default export.
([Firefox bug 2065611](https://bugzil.la/2065611)).

Note that this proposal is at a very early stage and subject to change.

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 157           | No                  |
| Developer Edition | 157           | No                  |
| Beta              | 157           | No                  |
| Release           | —             | —                   |

- `javascript.options.experimental.export_star_default`
  - : Set to `true` to enable.

### TC39 deferred module evaluation proposal

The [TC39 deferred module evaluation proposal](https://github.com/tc39/proposal-defer-import-eval) adds the [`import defer`](/en-US/docs/Web/JavaScript/Reference/Statements/import/defer) declaration and the [`import.defer()`](/en-US/docs/Web/JavaScript/Reference/Operators/import/defer) syntax. A module imported this way is loaded up front along with its dependencies, but its code runs only when one of its exports is first accessed, so modules that aren't needed right away don't slow down startup. Modules that use top-level `await` still run right away. ([Firefox bug 1952263](https://bugzil.la/1952263)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 158           | No                  |
| Developer Edition | —             | —                   |
| Beta              | —             | —                   |
| Release           | —             | —                   |

- `javascript.options.experimental.defer_import_eval`
  - : Set to `true` to enable on Nightly.

## APIs

### Crash Reporting

Crash reports can now be sent through the [Reporting API](/en-US/docs/Web/API/Reporting_API) to the `default` endpoint.
Note that Firefox does not support providing {{domxref("CrashReportContext")}} in the report body.
([Firefox bug 2036160](https://bugzil.la/2036160)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 152           | Yes                 |
| Developer Edition | 152           | No                  |
| Beta              | 152           | No                  |
| Release           | 152           | No                  |

- `dom.reporting.crash.enabled`
  - : Set to `true` to enable (enabled by default in Nightly).

### CSS numeric factory functions exposed in workers and worklets

The [numeric factory functions](/en-US/docs/Web/API/CSS/factory_functions_static) of the {{domxref("CSS")}} namespace, such as `CSS.px()`, are now exposed in workers and paint worklets, not only on `Window`.
([Firefox bug 2079188](https://bugzil.la/2079188), [Firefox bug 2079583](https://bugzil.la/2079583)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 161           | Yes                 |
| Developer Edition | 159           | No                  |
| Beta              | 159           | No                  |
| Release           | 159           | No                  |

- `layout.css.namespace.exposed-in-workers-and-worklets`
  - : Set to `true` to enable (enabled by default in Nightly).

### Streaming request bodies

You can now set a {{domxref("ReadableStream")}} as a request body (for example, via the {{domxref("Request.Request", "Request()")}} constructor or the {{domxref("Window.fetch()")}} method). This allows you to stream uploads incrementally rather than having to wait for the whole body to be available.
([Firefox bug 1594633](https://bugzil.la/1594633)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 158           | Yes                 |
| Developer Edition | 158           | No                  |
| Beta              | 158           | No                  |
| Release           | 158           | No                  |

- `dom.fetch.streaming_upload`
  - : Set to `true` to enable.

### Graphics: Canvas, WebGL, and WebGPU

#### Canvas 2D color space

The [`colorSpace`](/en-US/docs/Web/API/HTMLCanvasElement/getContext#colorspace) option of {{domxref("HTMLCanvasElement.getContext()")}} and {{domxref("OffscreenCanvas.getContext()")}} is supported for `2d` contexts. {{domxref("CanvasRenderingContext2D.getContextAttributes()")}} returns the selected color space. Image data also has a color space: the {{domxref("ImageData.colorSpace")}} property returns it. The `colorSpace` setting of the {{domxref("ImageData.ImageData", "ImageData()")}} constructor and the {{domxref("CanvasRenderingContext2D.createImageData()", "createImageData()")}} and {{domxref("CanvasRenderingContext2D.getImageData()", "getImageData()")}} methods sets it. The supported values are `"srgb"` and `"display-p3"`. Pixel data isn't converted between color spaces yet. ([Firefox bug 1841326](https://bugzil.la/1841326)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 160           | No                  |
| Developer Edition | 160           | No                  |
| Beta              | 160           | No                  |
| Release           | 160           | No                  |

- `gfx.canvas.colorspace.enabled`
  - : Set to `true` to enable.

#### WebGL: Draft extensions

When this preference is enabled, any WebGL extensions currently in "draft" status which are being tested are enabled for use. Currently, there are no WebGL extensions being tested by Firefox.

#### WebGPU API

The [WebGPU API](/en-US/docs/Web/API/WebGPU_API) provides low-level support for performing computation and graphics rendering using the [Graphics Processing Unit](https://en.wikipedia.org/wiki/Graphics_Processing_Unit) (GPU) of the user's device or computer.
From version 142 this is enabled in on Windows in all contexts except service workers.
From version 147 this is enabled in on macOS on Apple Silicon in all browsing contexts except service workers.
For other platforms such as Linux and macOS on Intel Silicon it is enabled in nightly.
See [Firefox bug 1602129](https://bugzil.la/1602129) for our progress on this API.

| Release channel   | Version added | Enabled by default?                                                           |
| ----------------- | ------------- | ----------------------------------------------------------------------------- |
| Nightly           | 141           | Yes                                                                           |
| Developer Edition | 141           | No (Yes on Windows and macOS on Apple silicon, not including service workers) |
| Beta              | 141           | No (Yes on Windows and macOS on Apple silicon, not including service workers) |
| Release           | 141           | No (Yes on Windows and macOS on Apple silicon, not including service workers) |

- `dom.webgpu.enabled`
  - : Set to `true` to enable (enabled in Nightly and on Windows in all releases)
- `dom.webgpu.service-workers.enabled`
  - : Set to `true` to enable (enabled in Nightly)

### WebRTC and media

The following experimental features include those found in media APIs such as the [WebRTC API](/en-US/docs/Web/API/WebRTC_API), the [Web Audio API](/en-US/docs/Web/API/Web_Audio_API), the [Media Source Extensions API](/en-US/docs/Web/API/Media_Source_Extensions_API), the [Encrypted Media Extensions API](/en-US/docs/Web/API/Encrypted_Media_Extensions_API), and the [Media Capture and Streams API](/en-US/docs/Web/API/Media_Capture_and_Streams_API).

#### Audio Session API

The [Audio Session API](/en-US/docs/Web/API/Audio_Session_API) provides a mechanism for web applications to control how their audio interacts with other audio playing on a device. ([Firefox bug 2055710](https://bugzil.la/2055710)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 155           | Yes                 |
| Developer Edition | 153           | No                  |
| Beta              | 153           | No                  |
| Release           | 153           | No                  |

- `dom.audio_session.enabled`
  - : Set to `true` to enable.

#### HTMLMediaElement properties: audioTracks and videoTracks

Enabling this feature adds the {{domxref("HTMLMediaElement.audioTracks")}} and {{domxref("HTMLMediaElement.videoTracks")}} properties to all HTML media elements. However, because Firefox doesn't currently support multiple audio and video tracks, the most common use cases for these properties don't work, so they're both disabled by default. See [Firefox bug 1057233](https://bugzil.la/1057233) for more details.

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 33            | No                  |
| Developer Edition | 33            | No                  |
| Beta              | 33            | No                  |
| Release           | 33            | No                  |

- `media.track.enabled`
  - : Set to `true` to enable.

#### Asynchronous SourceBuffer add and remove

This adds the promise-based methods {{domxref("SourceBuffer.appendBufferAsync", "appendBufferAsync()")}} and {{domxref("SourceBuffer.removeAsync", "removeAsync()")}} for adding and removing media source buffers to the {{domxref("SourceBuffer")}} interface. See [Firefox bug 1280613](https://bugzil.la/1280613) and [Firefox bug 778617](https://bugzil.la/778617) for more information.

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 62            | No                  |
| Developer Edition | 62            | No                  |
| Beta              | 62            | No                  |
| Release           | 62            | No                  |

- `media.mediasource.experimental.enabled`
  - : Set to `true` to enable.

#### AVIF compliance strictness

The `image.avif.compliance_strictness` preference can be used to control the _strictness_ applied when processing [AVIF](/en-US/docs/Web/Media/Guides/Formats/Image_types#avif_image) images.
This allows Firefox users to display images that render on some other browsers, even if they are not strictly compliant.

| Release channel   | Version added | Default value |
| ----------------- | ------------- | ------------- |
| Nightly           | 92            | 1             |
| Developer Edition | 92            | 1             |
| Beta              | 92            | 1             |
| Release           | 92            | 1             |

- `image.avif.compliance_strictness`
  - : Numeric value indicating a _strictness_ level. Permitted values are:
    - `0`: Permissive. Accept images with specification violations in both recommendations ("should" language) and requirements ("shall" language), provided they can be safely or unambiguously interpreted.
    - `1` **(default)**: Mixed. Reject violations of requirements ("shall"), but allow violations of recommendations ("should").
    - `2`: Strict. Reject any violations of specified requirements or recommendations.

### WebVR API (Disabled)

The deprecated [WebVR API](/en-US/docs/Web/API/WebVR_API) is on the path for removal.
It is disabled by default on all builds [Firefox bug 1750902](https://bugzil.la/1750902).

| Release channel   | Version removed | Enabled by default? |
| ----------------- | --------------- | ------------------- |
| Nightly           | 98              | No                  |
| Developer Edition | 98              | No                  |
| Beta              | 98              | No                  |
| Release           | 98              | No                  |

- `dom.vr.enabled`
  - : Set to `true` to enable.

### GeometryUtils methods: convertPointFromNode(), convertRectFromNode(), and convertQuadFromNode()

The `GeometryUtils` methods `convertPointFromNode()`, `convertRectFromNode()`, and `convertQuadFromNode()` map the given point, rectangle, or quadruple from the {{domxref("Node")}} on which they're called to another node. (See [Firefox bug 918189](https://bugzil.la/918189) for more details.)

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 31            | No                  |
| Developer Edition | 31            | No                  |
| Beta              | 31            | No                  |
| Release           | 31            | No                  |

- `layout.css.convertFromNode.enabled`
  - : Set to `true` to enable.

### GeometryUtils method: getBoxQuads()

The `GeometryUtils` method `getBoxQuads()` returns the CSS boxes for a {{domxref("Node")}} relative to any other node or viewport. (See [Firefox bug 917755](https://bugzil.la/917755) for more details.)

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 31            | No                  |
| Developer Edition | 31            | No                  |
| Beta              | 31            | No                  |
| Release           | 31            | No                  |

- `layout.css.getBoxQuads.enabled`
  - : Set to `true` to enable.

### Payment Request API

#### Primary payment handling

The [Payment Request API](/en-US/docs/Web/API/Payment_Request_API) provides support for handling web-based payments within web content or apps. Due to a bug that came up during testing of the user interface, we have decided to postpone shipping this API while discussions over potential changes to the API are held. Work is ongoing. (See [Firefox bug 1318984](https://bugzil.la/1318984) for more details.)

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 55            | No                  |
| Developer Edition | 55            | No                  |
| Beta              | 55            | No                  |
| Release           | 55            | No                  |

- `dom.payments.request.enabled`
  - : Set to `true` to enable.
- `dom.payments.request.supportedRegions`
  - : Country codes as a comma-separated allowlist of regions (e.g., `US,CA`).

### WebShare API

The [Web Share API](/en-US/docs/Web/API/Web_Share_API) allows sharing of files, URLs and other data from a site.
This feature is enabled on Android in all builds, but behind a preference on Desktop (unless specified below).

| Release channel   | Version changed | Enabled by default?                         |
| ----------------- | --------------- | ------------------------------------------- |
| Nightly           | 71              | No (default). Yes (Windows from version 92) |
| Developer Edition | 71              | No                                          |
| Beta              | 71              | No                                          |
| Release           | 71              | No (Desktop). Yes (Android).                |

- `dom.webshare.enabled`
  - : Set to `true` to enable.

### Notifications API

Notifications have the [`requireInteraction`](/en-US/docs/Web/API/Notification/requireInteraction) property set to true by default on Windows systems and in the Nightly release ([Firefox bug 1794475](https://bugzil.la/1794475)).

| Release channel   | Version changed | Enabled by default? |
| ----------------- | --------------- | ------------------- |
| Nightly           | 117             | Yes                 |
| Developer Edition | 117             | No                  |
| Beta              | 117             | No                  |
| Release           | 117             | Windows only        |

- `dom.webnotifications.requireinteraction.enabled`
  - : Set to `true` to enable.

### `navigate` option for notifications

The `navigate` option of the {{domxref("Notification.Notification", "Notification()")}} constructor and {{domxref("ServiceWorkerRegistration.showNotification()")}} takes a URL to open when the user clicks the notification, so you no longer need a click handler just to open a page. The new read-only {{domxref("Notification.navigate")}} property returns that URL. When the option is set, the {{domxref("Notification.click_event", "click")}} and {{domxref("ServiceWorkerGlobalScope.notificationclick_event", "notificationclick")}} events no longer fire for that notification. Each entry in the {{domxref("Notification.actions", "actions")}} option can set its own `navigate` URL, and an action button without one still fires `notificationclick` rather than using the notification's URL.
([Firefox bug 2066184](https://bugzil.la/2066184)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 157           | No                  |
| Developer Edition | 157           | No                  |
| Beta              | 157           | No                  |
| Release           | 157           | No                  |

- `dom.webnotifications.navigate.enabled`
  - : Set to `true` to enable.

### Container Timing API

The [Container Timing API](/en-US/docs/Web/API/PerformanceContainerTiming) reports when the contents of a container element are painted, letting you measure the render time of a region of the page rather than of the whole viewport.
([Firefox bug 1940240](https://bugzil.la/1940240)).

| Release channel   | Version changed | Enabled by default? |
| ----------------- | --------------- | ------------------- |
| Nightly           | 156             | No                  |
| Developer Edition | 156             | No                  |
| Beta              | 156             | No                  |
| Release           | 156             | No                  |

- `dom.enable_container_timing`
  - : Set to `true` to enable.

### Key encapsulation in Web Crypto

The [Web Crypto API](/en-US/docs/Web/API/Web_Crypto_API) supports ML-KEM, an algorithm that lets two parties agree on a shared secret key, and that is designed to stay secure against attacks by quantum computers. One party passes the other party's public key to the {{domxref("SubtleCrypto")}} methods `encapsulateKey()` or `encapsulateBits()`, which return the shared key along with a ciphertext to send to the other party. The other party passes that ciphertext and their own private key to `decapsulateKey()` or `decapsulateBits()` to arrive at the same shared key.

The `ML-KEM-512`, `ML-KEM-768`, and `ML-KEM-1024` algorithm names are supported, along with the matching {{domxref("CryptoKey.usages", "usages")}} and the new `raw-public` and `raw-seed` key formats for {{domxref("SubtleCrypto.importKey()")}} and {{domxref("SubtleCrypto.exportKey()")}}. ([Firefox bug 1943614](https://bugzil.la/1943614)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 157           | Yes                 |
| Developer Edition | 157           | No                  |
| Beta              | 157           | No                  |
| Release           | 157           | No                  |

- `dom.webcrypto.encapsulation.enabled`
  - : Set to `true` to enable.

## Security and privacy

### Insecure page labeling

The two `security.insecure_connection_text_*` preferences add a "Not secure" text label in the address bar next to the traditional lock icon when a page is loaded insecurely (that is, using {{Glossary("HTTP")}} rather than {{Glossary("HTTPS")}}). The `browser.urlbar.trimHttps` preference trims the `https:` prefix from address bar URLs. See [Firefox bug 1853418](https://bugzil.la/1853418) for more details.

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 121           | Yes                 |
| Developer Edition | 60            | No                  |
| Beta              | 60            | No                  |
| Release           | 60            | No                  |

- `security.insecure_connection_text.enabled`
  - : Set to `true` to enable the text label for normal browsing mode.
- `security.insecure_connection_text.pbmode.enabled`
  - : Set to `true` to enable the text label for private browsing mode.
- `browser.urlbar.trimHttps`
  - : Set to `true` to trim the `https:` prefix from address bar URLs.

### Restricting adult content with `<meta name="rating">`

The non-standard [`<meta name="rating">`](/en-US/docs/Web/HTML/Reference/Elements/meta) element can be included on a webpage to denote the page's content as restricted/adult. At the time of writing, there are two possible `content` values, `adult` ([defined by Google](https://developers.google.com/search/docs/specialty/explicit/guidelines#add-metadata)) and `RTA-5042-1996-1400-1577-RTA` ([defined by ASACP](https://www.rtalabel.org/?content=howto#top)), which have the same effect (more options may be added in future).

The following `<meta>` elements are equivalent:

```html
<meta name="rating" content="adult" />
<meta name="rating" content="RTA-5042-1996-1400-1577-RTA" />
```

Browsers that recognize this element can then take steps to restrict users from viewing the content. Firefox's implementation replaces the page with the content found at `about:restricted`, which explains to the user that they are trying to view restricted content, explains why they cannot view it, and gives them a back button to return from whence they came.

See [Firefox bug 1991135](https://bugzil.la/1991135) for more details.

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 146           | No                  |
| Developer Edition | 146           | No                  |
| Beta              | 146           | No                  |
| Release           | 146           | No                  |

- `security.restrict_to_adults.always`
  - : Set to `true` to restrict access to webpages that self-identify as adult by including a `<meta name="rating">` element.
- `security.restrict_to_adults.respect_platform`
  - : Set to `true` to restrict access to webpages that self-identify as adult by including a `<meta name="rating">` element only when appropriate parental controls are set on the underlying operating system (for example, the macOS _Content & Privacy_ settings are set to restrict explicit web content).

### Permissions Policy / Feature policy

[Permissions Policy](/en-US/docs/Web/HTTP/Guides/Permissions_Policy) allows web developers to selectively enable, disable, and modify the behavior of certain features and APIs in the browser. It is similar to CSP but controls features instead of security behavior.
This is implemented in Firefox as **Feature Policy**, the name used in an earlier version of the specification.

Note that supported policies can be set through the [`allow`](/en-US/docs/Web/HTML/Reference/Elements/iframe#allow) attribute on `<iframe>` elements even if the user preference is not set.

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 65            | No                  |
| Developer Edition | 65            | No                  |
| Beta              | 65            | No                  |
| Release           | 65            | No                  |

- `dom.security.featurePolicy.header.enabled`
  - : Set to `true` to enable.

### Privacy Preserving Attribution API (PPA)

[PPA API](https://support.mozilla.org/en-US/kb/privacy-preserving-attribution) provides an alternative to user tracking for ad attribution using the new `navigator.privateAttribution` object with `saveImpression()` and `measureConversion()` methods. Read more about PPA [in the original explainer](https://github.com/mozilla/explainers/tree/main/archive/ppa-experiment) and the [proposed spec](https://w3c.github.io/ppa/). This experiment can be enabled for websites via [origin trial](https://wiki.mozilla.org/Origin_Trials) or in the browser by setting the preference to `1`. ([Firefox bug 1900929](https://bugzil.la/1900929)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 128           | No                  |
| Developer Edition | 128           | No                  |
| Beta              | 128           | No                  |
| Release           | 128           | No                  |

- `dom.origin-trials.private-attribution.state`
  - : Set to `true` to enable.

## HTTP

### Integrity policy for stylesheet resources

The {{httpheader("Integrity-Policy")}} and {{httpheader("Integrity-Policy-Report-Only")}} HTTP headers are now supported for style resources. These allow websites to either enforce [subresource integrity guarantees](/en-US/docs/Web/Security/Defenses/Subresource_Integrity) for styles or only report violations of the policy, respectively.
Note that Firefox ignores reporting endpoints, and logs violations to the developer console.
When `Integrity-Policy` is used, the browser blocks the loading of styles referenced in a {{HTMLElement("link")}} element with [`rel="stylesheet"`](/en-US/docs/Web/HTML/Reference/Attributes/rel#stylesheet) that either lack the [`integrity`](/en-US/docs/Web/HTML/Reference/Elements/script#integrity) attribute or have an integrity hash that doesn't match the resource on the server.
([Firefox bug 1976656](https://bugzil.la/1976656)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 142           | No                  |
| Developer Edition | 142           | No                  |
| Beta              | 142           | No                  |
| Release           | 142           | No                  |

- `security.integrity_policy.stylesheet.enabled`
  - : Set to `true` to enable.

### Idempotency-Key

The {{httpheader("Idempotency-Key")}} HTTP request header can be used by website client code to make a {{HTTPMethod("POST")}} or {{HTTPMethod("PATCH")}} requests {{glossary("idempotent")}} when used with a server that supports it.
The specification indicates that the server should document and advertise which endpoints require this header, the format of the key, and expected error responses.

Firefox _automatically_ adds the header with a unique key for each new `POST` request if it has not already been added by the page client-side code.
This simplifies the client-side code required to work with servers that support the feature.

([Firefox bug 1830022](https://bugzil.la/1830022)).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 135           | No                  |
| Developer Edition | 135           | No                  |
| Beta              | 135           | No                  |
| Release           | 135           | No                  |

- `network.http.idempotencyKey.enabled`
  - : Set to `true` to enable.

### SameSite=Lax by default

[`SameSite` cookies](/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie#samesitesamesite-value) have a default value of `Lax`.
With this setting, cookies are only sent when a user is navigating to the origin site, not for cross-site subrequests to load images or frames into a third-party site and so on.
For more details see [Firefox bug 1617609](https://bugzil.la/1617609).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 69            | No                  |
| Developer Edition | 69            | No                  |
| Beta              | 69            | No                  |
| Release           | 69            | No                  |

- `network.cookie.sameSite.laxByDefault`
  - : Set to `true` to enable.

### Access-Control-Allow-Headers wildcard does not cover Authorization

The [`Access-Control-Allow-Headers`](/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Allow-Headers) is a response header to a [CORS preflight request](/en-US/docs/Glossary/Preflight_request), that indicates which request headers may be included in the final request.
The response directive can contain a wildcard (`*`), which indicates that the final request may include all headers except the `Authorization` header.

By default, Firefox includes the `Authorization` header in the final request after receiving a response with `Access-Control-Allow-Headers: *`.
Set the preference to `false` to ensure Firefox does not include the `Authorization` header.
For more details see [Firefox bug 1687364](https://bugzil.la/1687364).

| Release channel   | Version added | Enabled by default? |
| ----------------- | ------------- | ------------------- |
| Nightly           | 115           | Yes                 |
| Developer Edition | 115           | Yes                 |
| Beta              | 115           | Yes                 |
| Release           | 115           | Yes                 |

- `network.cors_preflight.authorization_covered_by_wildcard`
  - : Set to `true` to enable.

## Developer tools

Mozilla's developer tools are constantly evolving. We experiment with new ideas, add new features, and test them on the Nightly and Developer Edition channels before letting them go through to beta and release. The features below are the current crop of experimental developer tool features.

**No experimental features in this release cycle.**

## See also

- [Firefox developer release notes](/en-US/docs/Mozilla/Firefox/Releases)
- [Firefox Nightly](https://www.firefox.com/en-US/channel/desktop/)
- [Firefox Developer Edition](https://www.firefox.com/en-US/channel/desktop/developer/)
