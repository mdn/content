---
title: StaticRange
slug: Web/API/StaticRange
page-type: web-api-interface
browser-compat: api.StaticRange
---

{{APIRef("DOM")}}

The **`StaticRange`** interface of the [DOM](/en-US/docs/Web/API/Document_Object_Model) represents a fixed range of content in a document: its start and end stay the same, even if the document changes.

`AbstractRange` and `StaticRange` are not available from [web workers](/en-US/docs/Web/API/Web_Workers_API).

{{InheritanceDiagram}}

## Constructor

- {{domxref("StaticRange.StaticRange", "StaticRange()")}}
  - : Creates a new `StaticRange` object given options specifying the default values for its properties.

## Instance properties

_Inherits properties from its parent interface, {{domxref("AbstractRange")}}._

## Description

Because a static range's start and end don't move, after the DOM changes it might cover different content than before (for example, if text is inserted earlier in the same text node), or it might no longer be valid.

A static range is valid only if all of the following are true:

- Its start and end are in the same tree of nodes.
- Each offset is no larger than the length of its node. For text and comment nodes, the length is the number of characters in their text; for other nodes, such as elements, it's the number of child nodes.
- Its start isn't after its end.

The {{domxref("StaticRange.StaticRange", "StaticRange()")}} constructor doesn't check this, so you can create a static range that isn't valid without getting an error.

If the DOM might change while you're using static ranges, watch for changes (for example, with a {{domxref("MutationObserver")}}) and replace the ranges after each change.

Using static ranges instead of {{domxref("Range")}} objects can make DOM changes faster, because the browser doesn't have to update static ranges when the DOM changes.

Static ranges are returned by {{domxref("InputEvent.getTargetRanges()")}} and {{domxref("Selection.getComposedRanges()")}}. You can also add them to {{domxref("Highlight")}} objects in the [CSS Custom Highlight API](/en-US/docs/Web/API/CSS_Custom_Highlight_API). A `Highlight` ignores static ranges that aren't valid.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- Live updating range of content within the DOM: {{domxref("Range")}}
- {{domxref("AbstractRange")}}, the abstract interface from which all ranges are derived
- [CSS Custom Highlight API](/en-US/docs/Web/API/CSS_Custom_Highlight_API)
