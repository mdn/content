---
title: Range
slug: Web/API/Range
page-type: web-api-interface
browser-compat: api.Range
---

{{APIRef("DOM")}}

The **`Range`** interface of the [DOM](/en-US/docs/Web/API/Document_Object_Model) represents a range of content in a document. The browser adjusts a range's start and end as the DOM changes, so that it stays matched to the content.

{{InheritanceDiagram}}

## Constructor

- {{ domxref("Range.Range()", "Range()") }}
  - : Returns a `Range` object with the global {{domxref("Document")}} as its start and end.

## Instance properties

_Also inherits properties from its parent interface, {{domxref("AbstractRange")}}._

- {{domxref("Range.commonAncestorContainer")}} {{ReadOnlyInline}}
  - : Returns the deepest {{ domxref("Node") }} that contains the `startContainer` and `endContainer` nodes.

## Instance methods

_There are no inherited methods._

- {{ domxref("Range.collapse()")}}
  - : Collapses the `Range` to one of its boundary points.
- {{ domxref("Range.compareBoundaryPoints()")}}
  - : Compares the boundary points of the `Range` with another `Range`.
- {{ domxref("Range.compareNode()")}} {{Deprecated_Inline}} {{Non-standard_Inline}}
  - : Returns a constant representing whether the {{domxref("Node")}} is before, after, inside, or surrounding the range.
- {{ domxref("Range.comparePoint()")}}
  - : Returns -1, 0, or 1 indicating whether the point occurs before, inside, or after the `Range`.
- {{ domxref("Range.cloneContents()")}}
  - : Returns a {{ domxref("DocumentFragment") }} copying the nodes of a `Range`.
- {{ domxref("Range.cloneRange()")}}
  - : Returns a `Range` object with boundary points identical to the cloned `Range`.
- {{ domxref("Range.createContextualFragment()")}}
  - : Returns a {{ domxref("DocumentFragment") }} created from a given string of code.
- {{ domxref("Range.deleteContents()")}}
  - : Removes the contents of a `Range` from the {{ domxref("Document") }}.
- {{ domxref("Range.detach()")}} {{deprecated_inline}}
  - : Does nothing. Kept for compatibility.
- {{ domxref("Range.extractContents()")}}
  - : Moves contents of a `Range` from the document tree into a {{ domxref("DocumentFragment") }}.
- {{ domxref("Range.getBoundingClientRect()") }}
  - : Returns a {{ domxref("DOMRect") }} object which bounds the entire contents of the `Range`; this would be the union of all the rectangles returned by {{ domxref("range.getClientRects()") }}.
- {{ domxref("Range.getClientRects()") }}
  - : Returns a list of {{ domxref("DOMRect") }} objects that aggregates the results of {{ domxref("Element.getClientRects()") }} for all the elements in the `Range`.
- {{ domxref("Range.isPointInRange()")}}
  - : Returns a `boolean` indicating whether the given point is in the `Range`.
- {{ domxref("Range.insertNode()")}}
  - : Insert a {{ domxref("Node") }} at the start of a `Range`.
- {{ domxref("Range.intersectsNode()")}}
  - : Returns a `boolean` indicating whether the given node intersects the `Range`.
- {{ domxref("Range.selectNode()")}}
  - : Sets the `Range` to contain the {{ domxref("Node") }} and its contents.
- {{ domxref("Range.selectNodeContents()")}}
  - : Sets the `Range` to contain the contents of a {{ domxref("Node") }}.
- {{ domxref("Range.setEnd()")}}
  - : Sets the end position of a `Range`.
- {{ domxref("Range.setStart()")}}
  - : Sets the start position of a `Range`.
- {{ domxref("Range.setEndAfter()")}}
  - : Sets the end position of a `Range` relative to another {{ domxref("Node") }}.
- {{ domxref("Range.setEndBefore()")}}
  - : Sets the end position of a `Range` relative to another {{ domxref("Node") }}.
- {{ domxref("Range.setStartAfter()")}}
  - : Sets the start position of a `Range` relative to another {{ domxref("Node") }}.
- {{ domxref("Range.setStartBefore()")}}
  - : Sets the start position of a `Range` relative to another {{ domxref("Node") }}.
- {{ domxref("Range.surroundContents()")}}
  - : Moves content of a `Range` into a new {{ domxref("Node") }}.
- {{ domxref("Range.toString()")}}
  - : Returns the text of the `Range`.

## Description

A range can start and end inside text nodes, so it can contain parts of text nodes as well as whole nodes.

You can create a range with the {{domxref("Range.Range()", "Range()")}} constructor or the {{domxref("Document.createRange()")}} method. You can also get ranges from the {{domxref("Selection/getRangeAt", "getRangeAt()")}} method of the {{domxref("Selection")}} object or the {{domxref("Document/caretRangeFromPoint", "caretRangeFromPoint()")}} method of the {{domxref("Document")}} object.

Updating ranges as the DOM changes has a performance cost. If you only need to mark where some content starts and ends (for example, for a highlight) and don't need it to stay matched to the content, use a {{domxref("StaticRange")}} instead. A `StaticRange` has none of the `Range` methods, and can't be passed to methods that expect a `Range`, such as {{domxref("Selection.addRange()")}}.

Ranges can be styled with the [CSS Custom Highlight API](/en-US/docs/Web/API/CSS_Custom_Highlight_API).

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("AbstractRange")}}
- {{domxref("StaticRange")}}
- [CSS Custom Highlight API](/en-US/docs/Web/API/CSS_Custom_Highlight_API)
