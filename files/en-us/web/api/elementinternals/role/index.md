---
title: "ElementInternals: role property"
short-title: role
slug: Web/API/ElementInternals/role
page-type: web-api-instance-property
browser-compat: api.ElementInternals.role
---

{{APIRef("Web Components")}}

The **`role`** property of the {{domxref("ElementInternals")}} interface holds the default [WAI-ARIA role](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles) for the custom element. For example, a checkbox might have [`role="checkbox"`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/checkbox_role).

Unlike {{domxref("Element.role")}}, this property does not reflect the element's [`role`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles) attribute, and setting it does not change that attribute. The default role is used unless the page author sets the `role` attribute on the element.

## Value

A string which contains an ARIA role. A full list of ARIA roles can be found on the [ARIA techniques page](/en-US/docs/Web/Accessibility/ARIA/Guides/Techniques).

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
