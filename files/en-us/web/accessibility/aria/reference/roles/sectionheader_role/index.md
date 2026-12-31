---
title: "ARIA: sectionheader role"
short-title: sectionheader
slug: Web/Accessibility/ARIA/Reference/Roles/sectionheader_role
page-type: aria-role
spec-urls: https://w3c.github.io/aria/#sectionheader
sidebar: accessibilitysidebar
---

The `sectionheader` role defines the introductory content of a section of a page, such as its heading, an introductory statement, or metadata like the author and the publication date.

```html
<article>
  <div role="sectionheader">
    <h2>Everyday Pad Thai</h2>
    <p>Posted on <time datetime="2026-09-23">September 23</time> by Dara.</p>
  </div>
  <!-- article content -->
</article>
```

This is the header of an article. Using the {{HTMLElement('header')}} element instead is recommended:

```html
<article>
  <header>
    <h2>Everyday Pad Thai</h2>
    <p>Posted on <time datetime="2026-09-23">September 23</time> by Dara.</p>
  </header>
  <!-- article content -->
</article>
```

## Description

The `sectionheader` role identifies the header of the section it's nested in, such as an {{HTMLElement('article')}}, a {{HTMLElement('section')}}, or an element with the [`region`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/region_role) role. It's the section-level counterpart of the [`banner`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/banner_role) landmark role. A `banner` contains site-oriented content that's repeated on every page, such as the logo and the global navigation. A `sectionheader` introduces its own section only.

The `sectionheader` role isn't a [landmark role](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles#3._landmark_roles), so a page can have as many section headers as it has sections.

A {{HTMLElement('header')}} element has the `sectionheader` role when it's nested, at any depth, in an {{HTMLElement('article')}}, {{HTMLElement('aside')}}, {{HTMLElement('main')}}, {{HTMLElement('nav')}}, or {{HTMLElement('section')}} element. Otherwise, it has the `banner` role.

### Associated ARIA roles, states, and properties

- [`aria-label`](/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-label) and [`aria-labelledby`](/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-labelledby)
  - : Give the section header an accessible name. Browsers and assistive technologies may not expose the `sectionheader` role of an element that has no accessible name, isn't focusable, and has no other global ARIA attributes.

> [!NOTE]
> Using the {{HTMLElement('header')}} element inside a section automatically communicates that the element has the `sectionheader` role. Prefer the semantic HTML element over the ARIA role.

## Best practices

### Prefer HTML

Using the {{HTMLElement('header')}} element inside an {{HTMLElement('article')}}, {{HTMLElement('aside')}}, {{HTMLElement('main')}}, {{HTMLElement('nav')}}, or {{HTMLElement('section')}} element gives it the `sectionheader` role. If at all possible, prefer using `<header>` instead of `role="sectionheader"`.

### Use `banner` for the site header

Don't use `sectionheader` for header content repeated on every page of a site. Use a `<header>` element that isn't nested in a sectioning element, or the [`banner`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/banner_role) role instead.

## Examples

### Site header and article header

In the following example, the page has two {{HTMLElement('header')}} elements. The first one is a direct descendant of {{HTMLElement('body')}}, so it has the `banner` role. The second one is nested in an {{HTMLElement('article')}}, so it has the `sectionheader` role.

```html
<body>
  <header>
    <a href="/">Recipes</a>
    <nav>
      <!-- site navigation -->
    </nav>
  </header>
  <main>
    <article>
      <header>
        <h2>Everyday Pad Thai</h2>
        <p>
          Posted on <time datetime="2026-09-23">September 23</time> by Dara.
        </p>
      </header>
      <!-- article content -->
    </article>
  </main>
</body>
```

## Specifications

{{Specifications}}

## See also

- The {{HTMLElement('header')}} element
- [ARIA: `banner` role](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/banner_role)
- [ARIA: `sectionfooter` role](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/sectionfooter_role)
- [ARIA: `region` role](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/region_role)
- [Using HTML sections and outlines](/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements)
