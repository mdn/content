---
title: CSS Custom Highlight API
slug: Web/API/CSS_Custom_Highlight_API
page-type: web-api-overview
browser-compat:
  - api.Highlight
  - api.HighlightRegistry
  - css.selectors.highlight
spec-urls: https://drafts.csswg.org/css-highlight-api-1/
---

{{DefaultAPISidebar("CSS Custom Highlight API")}}

The CSS Custom Highlight API provides a mechanism for styling arbitrary text ranges on a document by using JavaScript to create the ranges, and CSS to style them.

## Concepts and usage

Styling text ranges on a webpage can be very useful. For example, text editing web apps highlight spelling or grammar errors, and code editors highlight syntax errors.

The CSS Custom Highlight API extends the concept of other highlight pseudo-elements such as {{cssxref("::selection")}}, {{cssxref("::spelling-error")}}, {{cssxref("::grammar-error")}}, and {{cssxref("::target-text")}} by providing a way to create and style arbitrary {{domxref("StaticRange")}} or {{domxref("Range")}} objects, rather than being limited to browser-defined ranges.

Using the CSS Custom Highlight API, you can programmatically create text ranges and highlight them without affecting the DOM structure in the page.

There are four steps to style text ranges on a webpage using the CSS Custom Highlight API:

1. Creating {{domxref("StaticRange")}} or {{domxref("Range")}} objects.
2. Creating {{domxref("Highlight")}} objects for these ranges.
3. Registering the highlights using the {{domxref("HighlightRegistry")}}.
4. Styling the highlights using the {{cssxref("::highlight", "::highlight()")}} pseudo-element.

### Create ranges

The first step is to create {{domxref("StaticRange")}} or {{domxref("Range")}} objects for the text ranges that you want to style.

Use `StaticRange` objects if the DOM won't change while the highlight is displayed or if your code watches for DOM changes and recreates the ranges after each change. A `StaticRange` isn't updated when the DOM changes. After a change, it might cover the wrong text or no longer be [valid](/en-US/docs/Web/API/StaticRange#description), and the highlight ignores ranges that aren't valid.

Use `Range` objects if you want the browser to keep the ranges matched to the content as the DOM changes. This is convenient, but updating ranges on every DOM change has a significant performance cost.

To create `StaticRange` objects, pass an object with `startContainer`, `startOffset`, `endContainer`, and `endOffset` properties to the {{domxref("StaticRange.StaticRange", "StaticRange()")}} constructor. This example and the next one create two ranges in the text of an element with the ID `foo`. The element must start with at least 60 characters of text:

```js
const textNode = document.getElementById("foo").firstChild;

const range1 = new StaticRange({
  startContainer: textNode,
  startOffset: 10,
  endContainer: textNode,
  endOffset: 20,
});

const range2 = new StaticRange({
  startContainer: textNode,
  startOffset: 40,
  endContainer: textNode,
  endOffset: 60,
});
```

If the DOM might change while the highlight is displayed, watch for changes (for example, with a {{domxref("MutationObserver")}}), and after each change, remove the stale static ranges from the highlight and add new ones that match the updated content.

To create {{domxref("Range")}} objects instead:

```js
const textNode = document.getElementById("foo").firstChild;

const range1 = new Range();
range1.setStart(textNode, 10);
range1.setEnd(textNode, 20);

const range2 = new Range();
range2.setStart(textNode, 40);
range2.setEnd(textNode, 60);
```

### Create highlights

The second step is to instantiate {{domxref("Highlight")}} objects for your text ranges.

Multiple ranges can be associated to one highlight. If you want to highlight multiple pieces of text the same way, you need to create a single highlight and initialize it with the corresponding ranges.

```js
const highlight = new Highlight(range1, range2);
```

But you can also create as many highlights as you need. For example, if you are building a collaborative text editor where each user gets a different text color, then you can create one highlight per user, as seen in the code snippet below:

```js
const user1Highlight = new Highlight(user1Range1, user1Range2);
const user2Highlight = new Highlight(user2Range1, user2Range2, user2Range3);
```

Each highlight can be styled differently.

### Register highlights

Once highlights have been created, register them by using the {{domxref("HighlightRegistry")}} available as {{domxref("CSS/highlights_static", "CSS.highlights")}}.

The registry is a {{jsxref("Map")}}-like object used to register highlights by names, as seen below:

```js
CSS.highlights.set("user-1-highlight", user1Highlight);
CSS.highlights.set("user-2-highlight", user2Highlight);
```

In the above code snippet, the `user-1-highlight` and `user-2-highlight` strings are custom identifiers that can be used in CSS to apply styles to the registered highlights.

You can register as many highlights as you need in the registry, as well as remove highlights and clear the entire registry.

```js
// Remove a single highlight from the registry.
CSS.highlights.delete("user-1-highlight");

// Clear the registry.
CSS.highlights.clear();
```

### Style highlights

The final step is to style the registered highlights. This is done by using the {{cssxref("::highlight", "::highlight()")}} pseudo-element. For example, to style the `user-1-highlight` highlight registered in the previous step:

```css
::highlight(user-1-highlight) {
  background-color: yellow;
  color: black;
}
```

### Accessibility

The custom highlights do not inherently provide semantic meaning in the document structure. The {{domxref("Highlight/type", "type")}} attribute exposes semantics (such as spelling or grammar errors) to assistive technologies, but support may vary across platforms and the type used.

If compatibility with assistive technologies is a concern, consider using semantic HTML elements such as {{HTMLElement("mark")}} or providing additional accessible cues for highlights that communicate important information.

## Interfaces

- {{domxref("Highlight")}}
  - : This interface is used to represent a collection of ranges to be styled on a document.
- {{domxref("HighlightRegistry")}}
  - : Accessible via {{domxref("CSS/highlights_static", "CSS.highlights")}}, this {{jsxref("Map")}}-like object is used to register highlights with custom identifiers.

### Related interfaces

- {{domxref("AbstractRange")}}
  - : The base interface for different types of ranges. A {{domxref("Highlight")}} can contain any type of range.
- {{domxref("StaticRange")}}
  - : A fixed range: its start and end stay the same, even if the DOM changes. Use it for highlights if the DOM won't change or if your code replaces the ranges after each change.
- {{domxref("Range")}}
  - : A range that the browser updates as the DOM changes, so that it stays matched to the content. Use it for highlights that must follow content as it changes.

## Examples

### Highlighting search results

This example shows how to use the CSS Custom Highlight API to highlight search results.

#### HTML

The HTML code snippet below defines a search field and an article with a few paragraphs of text:

```html
<label>Search within text <input id="query" type="text" /></label>
<article>
  <p>
    Maxime debitis hic, delectus perspiciatis laborum molestiae labore,
    deleniti, quam consequatur iure veniam alias voluptas nisi quo. Dolorem
    eaque alias, quo vel quas repudiandae architecto deserunt quidem, sapiente
    laudantium nulla.
  </p>
  <p>
    Maiores odit molestias, necessitatibus doloremque dolor illum reprehenderit
    provident nostrum laboriosam iste, tempore perferendis! Ab porro neque esse
    voluptas libero necessitatibus fugiat, ex, minus atque deserunt veniam
    molestiae tempora? Vitae.
  </p>
  <p>
    Dolorum facilis voluptate eaque eius similique ducimus dignissimos assumenda
    quos architecto. Doloremque deleniti non exercitationem rerum quam alias
    harum, nisi obcaecati corporis temporibus vero sapiente voluptatum est
    quibusdam id ipsa.
  </p>
</article>
```

#### CSS

The `::highlight()` pseudo-element is used in CSS to style the highlights registered by the JavaScript below:

```css
::highlight(search-results) {
  background-color: #ff0066;
  color: white;
}
```

#### JavaScript

JavaScript is used to listen to the `input` event on the search field. When the event is fired, the code locates matches for the input text in the article text, creates ranges for the matches, and uses the CSS Custom Highlight API to create and register a `search-results` highlight object. The code uses `StaticRange` objects because the article doesn't change while the highlights are shown, and the ranges are recreated on every `input` event:

```js
const query = document.getElementById("query");
const article = document.querySelector("article");

// Find all text nodes in the article. We'll search within
// these text nodes.
const treeWalker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
const allTextNodes = [];
let currentNode = treeWalker.nextNode();
while (currentNode) {
  allTextNodes.push(currentNode);
  currentNode = treeWalker.nextNode();
}

// Listen to the input event to run the search.
query.addEventListener("input", () => {
  // If the CSS Custom Highlight API is not supported,
  // display a message and bail-out.
  if (!CSS.highlights) {
    article.textContent = "CSS Custom Highlight API not supported.";
    return;
  }

  // Clear the HighlightRegistry to remove the
  // previous search results.
  CSS.highlights.clear();

  // Clean-up the search query and bail-out if
  // if it's empty.
  const str = query.value.trim().toLowerCase();
  if (!str) {
    return;
  }

  // Iterate over all text nodes and find matches.
  const ranges = allTextNodes
    .map((el) => ({ el, text: el.textContent.toLowerCase() }))
    .map(({ text, el }) => {
      const indices = [];
      let startPos = 0;
      while (startPos < text.length) {
        const index = text.indexOf(str, startPos);
        if (index === -1) break;
        indices.push(index);
        startPos = index + str.length;
      }

      // Create a StaticRange object for each instance of
      // str we found in the text node.
      return indices.map(
        (index) =>
          new StaticRange({
            startContainer: el,
            startOffset: index,
            endContainer: el,
            endOffset: index + str.length,
          }),
      );
    });

  // Create a Highlight object for the ranges.
  const searchResultsHighlight = new Highlight(...ranges.flat());

  // Register the Highlight object in the registry.
  CSS.highlights.set("search-results", searchResultsHighlight);
});
```

#### Result

The result is shown below. Type text within the search field to highlight matches in the article:

{{ EmbedLiveSample('Highlighting search results', 700, 300) }}

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- HTML [`contentEditable`](/en-US/docs/Web/HTML/Reference/Global_attributes/contenteditable) attribute
- CSS {{cssxref("pseudo-elements")}}
- [CSS custom highlight API](/en-US/docs/Web/CSS/Guides/Custom_highlight_API) module
- [CSS Custom Highlight API: The Future of Highlighting Text Ranges on the Web](https://css-tricks.com/css-custom-highlight-api-early-look/) via CSS-Tricks (2022)
