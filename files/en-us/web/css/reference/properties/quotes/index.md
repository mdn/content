---
title: "`quotes` CSS property"
short-title: quotes
slug: Web/CSS/Reference/Properties/quotes
page-type: css-property
browser-compat: css.properties.quotes
sidebar: cssref
---

The [CSS](/en-US/docs/Web/CSS) **`quotes`** property sets the quotation marks that the browser uses for the `open-quote` or `close-quote` keyword values of the CSS {{cssxref("content")}} property.

{{InteractiveExample("CSS Demo: quotes")}}

```css interactive-example-choice
quotes: none;
```

```css interactive-example-choice
quotes: initial;
```

```css interactive-example-choice
quotes: "'" "'";
```

```css interactive-example-choice
quotes: "„" "“" "‚" "‘";
```

```css interactive-example-choice
quotes: "«" "»" "‹" "›";
```

```html interactive-example
<section id="default-example">
  <q id="example-element"
    >Show us the wonder-working <q>Brothers,</q> let them come out publicly—and
    we will believe in them!</q
  >
</section>
```

```css interactive-example
q {
  font-size: 1.2rem;
}
```

## Syntax

```css
/* Keyword values */
quotes: none;
quotes: auto;
quotes: match-parent;

/* <string> values */
quotes: "«" "»"; /* Set open-quote and close-quote to use French quotation marks */
quotes: "«" "»" "‹" "›"; /* Set two levels of quotation marks */

/* Global values */
quotes: inherit;
quotes: initial;
quotes: revert;
quotes: revert-layer;
quotes: unset;
```

### Values

This property is specified as one of the following keywords or a space-separated list of `<string>` values:

- `none`
  - : Specifies that the `open-quote` and `close-quote` values of the {{cssxref("content")}} property produce no quotation marks, as if `no-open-quote` and `no-close-quote` were set, respectively.
- `auto`
  - : Specifies that quotation marks that are typographically appropriate for the inherited language (i.e., via the [`lang`](/en-US/docs/Web/HTML/Reference/Global_attributes/lang) attribute set on the parent or other ancestor) should be used. This is the default value.
- `match-parent`
  - : A matched element uses quotation marks from the same set of quotation-mark pairs as its parent element. If the parent's `quotes` value is `auto`, the set is the one for the parent element's language (set by its `lang` attribute or inherited from an ancestor). Quotations nested inside the matched element inherit the same set, even if they are written in a different language. The specific pair of opening and closing quotation marks used depends on the nesting level of the quote.
- {{cssxref("&lt;string&gt;")}}
  - : Specifies one or more pairs of quotation marks, as a space-separated list of string pairs, such as `"«" "»" "‹" "›"`. Each quotation mark is a string wrapped in double (`"`) or single (`'`) quotes, and can be empty (`""`). In each pair, the first string is used as the `open-quote` value and the second as the `close-quote` value. The list must contain an even number of strings and can't include keywords; otherwise, the declaration is invalid.

    The first pair represents the quotation's outer level. The second pair, if present, represents the first nested level. The next pair is used for doubly nested levels, and so on. If the depth of quote nesting is greater than the number of pairs, the last pair in the `quotes` value is repeated.

    Which pair of quotes is used depends on the depth, or nesting level, of quotes: the number of occurrences of `<q>` quotes or `open-quote` (or `no-open-quote`) in all generated text before the current occurrence, minus the number of occurrences of closing quotes, either as `</q>`, `close-quote`, or `no-close-quote`. If the depth is 0, the first pair is used; if the depth is 1, the second pair is used, and so on.

## Description

This `quotes` property specifies the quotation marks (values) used by the {{cssxref("content")}} property's `open-quote` and `close-quote` keywords.

This property is mostly relevant to the {{htmlelement("q")}} element, as user agents add `content: open-quote` and `content: close-quote` as [generated content](/en-US/docs/Web/CSS/Reference/Properties/content) before and after the element's contents, respectively, but is relevant any time the {{cssxref("content")}} property value is set to a [`<quote>`](/en-US/docs/Web/CSS/Reference/Properties/content#quote) value.

The characters typically used as quotation marks depend on the language. Each language generally has a list of one or more pairs of quotation marks used to enclose quotes and quotes nested within other quotes. The first pair of quotes encloses a quotation. The next pair encloses the quotation nested inside it, and so on.

Which pair of quotes is used depends on the depth, or nesting level, of quotes: the number of occurrences of `open-quote` (or `no-open-quote`) in all generated text before the current occurrence, minus the number of occurrences of closing quotes, either as `close-quote` or `no-close-quote`. If the depth is `0`, the first pair is used; if the depth is `1`, the second pair is used, and so on.

Quotations nested more deeply than the number of pairs use the last pair of quotes in the series.

Most languages have only two pairs. For example, English uses `“` and `”` around a quotation, and `‘` and `’` around all more deeply nested quotations. German uses `„` and `“`, then `‚` and `‘`, and Japanese uses `「` and `」`, then `『` and `』`.

The `quotes` property is inherited, so a nested quotation uses the same quotation marks as its parent unless you set a different value on it, using a selector such as `q q`. Setting a new value doesn't reset the nesting depth: the pair that is used still depends on how deeply the quotation is nested in the whole document, not on where the new value was set.

### Language-based quotation marks

When `quotes` is set or defaults to `auto` (the initial value), any generated content set to `open-quote` or `close-quote`, such as that set on the `<q>` element, gets quotation marks for the language of its parent element. This language is set by the [`lang`](/en-US/docs/Web/HTML/Reference/Global_attributes/lang) attribute of its parent, if present. Otherwise, it is inherited from the nearest ancestor with the `lang` attribute set. The quotation's own `lang` attribute isn't used, because it is customary to quote text with the quotation marks of the surrounding text, not those of the language being quoted. This is why, for example, French text quoted in an English paragraph usually has English quotation marks.

Each nested quotation also gets quotation marks for its parent's language, using the pair for its nesting level. So if a German quotation (`<q lang="de">`) is nested inside a Japanese quotation (`<q lang="ja">`), in a document of any language (`<html lang="en">` as an example, the German quote gets the Japanese second-level quotation marks (`『` and `』`), while the Japanese quote gets the first-level quotation marks of its ancestor.

### Using one set of quotation marks for nested quotations

The `match-parent` value makes an element's `open-quote` and `close-quote` values use the same set of quotation marks as its parent element, whatever the element's language. This includes the quotation marks of {{htmlelement("q")}} elements, which browsers add using `open-quote` and `close-quote`. Nested elements inherit the same set, even if they are in a different language. If the parent's `quotes` value is `auto`, the set is the one for the parent's language. For example, if a Japanese quotation in an English paragraph is set to `match-parent`, a German quotation inside it gets the English second-level quotation marks (`‘` and `’`). If the parent has custom quotation marks, the element uses the same set.

### Custom quotation marks

The `<string>` value defines a custom set of quotation marks, with as many pairs as you like. You can define one style of quotation marks across all languages in a document, define different marks for deeper nesting, or even insert content other than quotation marks (see [Text as quotes and empty quotes](#text_as_quotes_and_empty_quotes)).

If you want to use quotation marks based on the language of the quote, apply the `quotes` with custom quotation marks, using the {{cssxref(":lang()")}} pseudo-class to select quotations in that language:

```css
q:lang(fr) {
  quotes: "«" "»";
}
```

### Removing quotation marks

The `none` value prevents the browser from inserting quotation marks, which is useful if quotation marks are already in the text or if quotations are shown differently. It makes `open-quote` and `close-quote` behave like `no-open-quote` and `no-close-quote` keywords. These values change the nesting level without inserting quotation marks. A quotation with `quotes: none` won't have quotes added via generated content, but it still counts as a nesting level, so any quotation nested inside it with generated quotation marks will get the second-level pair.

## Formal definition

{{cssinfo}}

## Formal syntax

{{csssyntax}}

## Examples

### Default quotes and overrides

This example compares the default quotes provided by the semantic HTML `<q>` element to those we define using the CSS `quotes` property.

The initial value of `quotes` is [`auto`](#auto). In this example, the first list item has `quotes: auto` set, so it gets the default quotes for the language specified; the same as if no `quotes` property was set. The second list item defines which quotation marks to use for quotes and nested quotes; these quotation marks will be used for descendants of an element with `specialQuotes` class regardless of the language (like any [`lang`](/en-US/docs/Web/HTML/Reference/Global_attributes/lang) attribute values set).

#### HTML

```html
<ul>
  <li>
    Default quotes:
    <p lang="ru">
      <q
        >Митч Макконнелл - это человек, который знает о России и ее влиянии
        меньше, чем даже Дональд Трамп, и <q>я ничего не знаю</q>, сказал
        Трамп</q
      >, - писал Раджу.
    </p>
  </li>
  <li class="specialQuotes">
    Defined by <code>quotes</code> property:
    <p lang="ru">
      <q
        >Митч Макконнелл - это человек, который знает о России и ее влиянии
        меньше, чем даже Дональд Трамп, и <q>я ничего не знаю</q>, сказал
        Трамп</q
      >, - писал Раджу.
    </p>
  </li>
</ul>
```

#### CSS

```css
li {
  quotes: auto;
}

.specialQuotes {
  quotes: "“" "”" "‘" "’";
}
```

#### Result

{{EmbedLiveSample('default_quotes_and_overrides', "100%", 200)}}

By default, browsers provide language-specific quotation marks when the `<q>` element is used. If the `quotes` property is defined, the values provided override the browser defaults. Note the `quotes` property is inherited. The `quotes` property is set on the `<li>` with the `specialQuotes` class, but the quotes are applied to the `<q>` elements.

Note that each open-quote and close-quote is replaced by one of the strings from the value of quotes, based on the depth of nesting.

### Auto quotes

This example demonstrates how quoting works natively with `auto`, the initial value of `quotes`.

#### HTML

```html
<ul>
  <li lang="fr">
    <q>Ceci est une citation française.</q>
  </li>
  <li lang="ru">
    <q>Это русская цитата</q>
  </li>
  <li lang="de">
    <q>Dies ist ein deutsches Zitat</q>
  </li>
  <li lang="en">
    <q>This is an English quote.</q>
  </li>
</ul>
```

#### CSS

```css
q {
  quotes: auto;
}
li:not(:last-of-type) {
  border-bottom: 1px solid;
}
```

```css hidden
li {
  padding: 0.5em 0;
}
```

#### Result

{{EmbedLiveSample('Auto_quotes', "100%", 200)}}

Note that the [`lang`](/en-US/docs/Web/HTML/Reference/Global_attributes/lang) attribute was placed on an ancestor of the `<q>`, not the `<q>` itself. If a quotation is in a different language than the surrounding text, it is customary to quote the text with the quote marks of the language of the surrounding text, not the language of the quotation itself.

### With generated content

In this example, instead of using the `<q>` element, we are adding quotation marks to the {{cssxref("::before")}} and {{cssxref("::after")}} pseudo-elements before and after the content of each element with a specific class name.

#### HTML

```html
<p>
  <span class="quote">I should be using quotes</span>, I thought,
  <span class="quote"
    >But why use semantic HTML elements when I can add classes to
    <span class="quote">ALL THE THINGS!</span>?
  </span>
</p>
```

#### CSS

```css
.quote {
  quotes: '"' '"' "'" "'";
}
.quote::before {
  content: open-quote;
}
.quote::after {
  content: close-quote;
}
```

#### Result

{{EmbedLiveSample('With generated content', "100%", 80)}}

### Text as quotes and empty quotes

This example demonstrates using `<string>` values that aren't quotation marks.

The open quote indicates the speaker. As there is no opening quotation mark, the closing quote is set to be empty. We set `auto` for the nested quotes. These nested quotes will be bookended by whatever the language dictates is normal for nested quotes.

#### HTML

```html
<ul>
  <li><q data-speaker="karen">Hello</q></li>
  <li><q data-speaker="chad">Hi</q></li>
  <li><q data-speaker="karen">this conversation is not interesting</q></li>
  <li>
    <q data-speaker="pat"
      >OMG! <q>Hi</q>? Seriously? at least <q>hello</q> is five letters long.</q
    >
  </li>
</ul>
```

#### CSS

The opening "quote" indicates the speaker, and the closing quote is an empty string (because nothing needs closing visually). Because `quotes` are inherited, we reset the `<q>` elements to auto so they use the language's own quotation marks instead of the speaker text. Because the speaker text has already opened one level of quotation, the `<q>` elements are rendered as nested quotes, using the language's second-level quotation marks.

```css
[data-speaker="karen" i] {
  quotes: "She said: " "";
}
[data-speaker="chad" i] {
  quotes: "He said: " "";
}
[data-speaker="pat" i] {
  quotes: "They said: " "";
}
[data-speaker] q {
  quotes: auto;
}
```

```css hidden
li {
  padding: 0.5em 0;
}
```

#### Result

{{EmbedLiveSample('Text as quotes and empty quotes', "100%", 200)}}

### Nested quotes in a different language

This example compares `auto` and `match-parent` for quotations nested inside other quotations that are in a different language.

#### HTML

Each list item below contains an English paragraph that quotes Japanese text, which quotes German text, which quotes French text. The text of each quotation names its language, so you can see which quotation marks it gets.

The first two list items use the default quotation marks for the outer quotation. The last two have a `custom` class, which sets custom quotation marks.

```html
<ul>
  <li class="auto">
    <code>auto</code>:
    <p lang="en">
      English
      <q lang="ja"
        >日本語 <q lang="de">Deutsch <q lang="fr">français</q></q></q
      >
    </p>
  </li>
  <li class="match-parent">
    <code>match-parent</code>:
    <p lang="en">
      English
      <q lang="ja"
        >日本語 <q lang="de">Deutsch <q lang="fr">français</q></q></q
      >
    </p>
  </li>
  <li class="custom auto">
    Custom quotes, <code>auto</code>:
    <p lang="en">
      English
      <q lang="ja"
        >日本語 <q lang="de">Deutsch <q lang="fr">français</q></q></q
      >
    </p>
  </li>
  <li class="custom match-parent">
    Custom quotes, <code>match-parent</code>:
    <p lang="en">
      English
      <q lang="ja"
        >日本語 <q lang="de">Deutsch <q lang="fr">français</q></q></q
      >
    </p>
  </li>
</ul>
```

#### CSS

The `custom` class sets two levels of quotation marks, which the outer quotation inherits. The `auto` rule, in the first custom example, uses the `q q` selector, which only matches `<q>` elements nested inside other `<q>` elements and the outer quotation keeps the quotation marks it inherits. The second `custom` example uses the `match-parent` rule, which applies to all quotations, so the outer quotation gets its quotation marks from the paragraph, and nested quotations inherit that set.

```css
.custom {
  quotes: "$" "&" "#" "@";
}

.auto q q {
  quotes: auto;
}

.match-parent q {
  quotes: match-parent;
}
```

```css hidden
li {
  padding: 0.5em 0;
}

p {
  margin: 0.25em 0 0;
}

@supports not (quotes: match-parent) {
  body::before {
    content: "Your browser doesn't support the 'match-parent' value of the 'quotes' property.";
    background-color: wheat;
    display: block;
    text-align: center;
    padding: 1rem 0;
  }
}
```

#### Result

With `auto`, each quotation gets quotation marks for its parent's language. With `match-parent`, the nested quotations use the same set as the outer quotation:

- **`auto`**:
  - The Japanese quotation is inside a paragraph with `lang="en"` (English), so it gets English quotation marks (`“` and `”`): `“日本語 …”`.
  - The German quotation is inside the Japanese quotation (`lang="ja"`), so it gets Japanese second-level quotation marks (`『` and `』`): `『Deutsch …』`.
  - The French quotation is inside the German quotation (`lang="de"`), so it gets German second-level quotation marks (`‚` and `‘`): `‚français‘`.
- **`match-parent`**:
  - The Japanese quotation is inside a paragraph with `lang="en"` (English), so it uses the English set. It's the outer quotation, so it gets the first pair (`“` and `”`): `“日本語 …”`.
  - The German and French quotations inherit the English set, even though their `lang` attributes are different, so they get English second-level quotation marks (`‘` and `’`): `‘Deutsch …’` and `‘français’`.
- **Custom quotes, `auto`**:
  - The Japanese quotation uses the first pair of custom quotation marks (`$` and `&`), which it inherits from the list item: `$日本語 …&`.
  - The `auto` value on the German and French quotations replaces the custom quotation marks with language-based ones, so they get the same quotation marks as in the first list item: `『Deutsch …』` and `‚français‘`.
- **Custom quotes, `match-parent`**:
  - The Japanese quotation's parent paragraph has the custom quotation marks (inherited from the list item), so it uses that set, and gets the first pair (`$` and `&`): `$日本語 …&`.
  - The German quotation inherits the custom set and uses its second pair (`#` and `@`): `#Deutsch …@`.
  - The French quotation is nested more deeply than the number of pairs, so it reuses the last pair (`#` and `@`): `#français@`.

{{EmbedLiveSample("Nested quotes in a different language", "100%", 380)}}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [CSS generated content](/en-US/docs/Web/CSS/Guides/Generated_content) module
- {{ Cssxref("contain") }}
- {{ Cssxref("content") }}
