---
title: "ARIA: sectionfooter role"
short-title: sectionfooter
slug: Web/Accessibility/ARIA/Reference/Roles/sectionfooter_role
page-type: aria-role
spec-urls: https://w3c.github.io/aria/#sectionfooter
sidebar: accessibilitysidebar
---

The `sectionfooter` role defines information about a section of a page, such as who wrote it, links to related documents, or copyright information that applies to that section only.

```html
<article>
  <h2>Everyday Pad Thai</h2>
  <!-- article content -->
  <div role="sectionfooter">
    <p>Written by Dara. <a href="#">More recipes by Dara</a>.</p>
  </div>
</article>
```

This is the footer of an article. Using the {{HTMLElement('footer')}} element instead is recommended:

```html
<article>
  <h2>Everyday Pad Thai</h2>
  <!-- article content -->
  <footer>
    <p>Written by Dara. <a href="#">More recipes by Dara</a>.</p>
  </footer>
</article>
```

## Description

The `sectionfooter` role identifies the footer of the section it's nested in, such as an {{HTMLElement('article')}}, a {{HTMLElement('section')}}, or an element with the [`region`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/region_role) role. It's the section-level counterpart of the [`contentinfo`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/contentinfo_role) landmark role. A `contentinfo` landmark contains information about the whole page or site, such as copyright information and privacy statements found on every page. A `sectionfooter` contains information about its own section only.

The `sectionfooter` role isn't a [landmark role](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles#3._landmark_roles), so a page can have as many section footers as it has sections.

A {{HTMLElement('footer')}} element has the `sectionfooter` role when it's nested, at any depth, in an {{HTMLElement('article')}}, {{HTMLElement('aside')}}, {{HTMLElement('main')}}, {{HTMLElement('nav')}}, or {{HTMLElement('section')}} element. Otherwise, it has the `contentinfo` role.

### Associated ARIA roles, states, and properties

- [`aria-label`](/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-label) and [`aria-labelledby`](/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-labelledby)
  - : Give the section footer an accessible name. Browsers and assistive technologies may not expose the `sectionfooter` role of an element that has no accessible name, isn't focusable, and has no other global ARIA attributes.

> [!NOTE]
> Using the {{HTMLElement('footer')}} element inside a section automatically communicates that the element has the `sectionfooter` role. Prefer the semantic HTML element over the ARIA role.

## Best practices

### Prefer HTML

Using the {{HTMLElement('footer')}} element inside an {{HTMLElement('article')}}, {{HTMLElement('aside')}}, {{HTMLElement('main')}}, {{HTMLElement('nav')}}, or {{HTMLElement('section')}} element gives it the `sectionfooter` role. If at all possible, prefer using `<footer>` instead of `role="sectionfooter"`.

### Use `contentinfo` for the site footer

Don't use `sectionfooter` for content that's repeated on every page of a site. Use the [`contentinfo`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/contentinfo_role) role for it, or a `<footer>` element that isn't nested in a sectioning element.

## Examples

### Site footer and article footer

In the following example, the page has two {{HTMLElement('footer')}} elements. The first one is nested in an {{HTMLElement('article')}}, so it has the `sectionfooter` role. The second one is a direct descendant of {{HTMLElement('body')}}, so it has the `contentinfo` role.

```html
<body>
  <main>
    <article>
      <h2>Everyday Pad Thai</h2>
      <!-- article content -->
      <footer>
        <p>
          Filed under <a href="#">Noodles</a> and <a href="#">Thai</a>.
          <a href="#">Leave a comment</a>.
        </p>
      </footer>
    </article>
  </main>
  <footer>
    <p>© 2026 Recipes. <a href="#">Privacy policy</a>.</p>
  </footer>
</body>
```

## Specifications

{{Specifications}}

## See also

- The {{HTMLElement('footer')}} element
- [ARIA: `contentinfo` role](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/contentinfo_role)
- [ARIA: `sectionheader` role](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/sectionheader_role)
- [ARIA: `region` role](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/region_role)
- [Using HTML sections and outlines](/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements)
