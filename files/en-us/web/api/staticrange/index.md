---
title: StaticRange
slug: Web/API/StaticRange
page-type: web-api-interface
browser-compat: api.StaticRange
---

{{APIRef("DOM")}}

The [DOM](/en-US/docs/Web/API/Document_Object_Model) **`StaticRange`** interface extends {{domxref("AbstractRange")}} to provide a lightweight range object representing a fixed span of content in the DOM whose boundary points do not update when the DOM mutates.

Unlike a {{domxref("Range")}}, a `StaticRange` is fixed in time and does not track subsequent changes in the document tree. If the DOM changes, the content spanned by a `StaticRange` may shift or no longer be valid, allowing the {{Glossary("user agent")}} to avoid the overhead of maintaining live ranges when updates are unnecessary.

Static ranges are commonly created manually for {{domxref("Highlight")}} objects in the [CSS Custom Highlight API](/en-US/docs/Web/API/CSS_Custom_Highlight_API), and are also returned by {{domxref("InputEvent.getTargetRanges()")}} and {{domxref("Selection.getComposedRanges()")}}.

`AbstractRange` and `StaticRange` are not available from [web workers](/en-US/docs/Web/API/Web_Workers_API).

{{InheritanceDiagram}}

## Constructor

- {{domxref("StaticRange.StaticRange", "StaticRange()")}}
  - : Creates a new `StaticRange` object given options specifying the default values for its properties.

## Instance properties

_Inherits properties from its parent interface, {{domxref("AbstractRange")}}._

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- Live updating range of content within the DOM: {{domxref("Range")}}
- {{domxref("AbstractRange")}}, the abstract interface from which all ranges are derived
- [CSS Custom Highlight API](/en-US/docs/Web/API/CSS_Custom_Highlight_API)
