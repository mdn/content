---
title: Contribute a recipe
slug: Web/CSS/How_to/Layout_cookbook/Contribute_a_recipe
page-type: guide
sidebar: cssref
---

If you would like to contribute an example for the Layout Cookbook, then this page explains the steps to take to have your example published.

## What makes a good recipe?

**The simplest possible version of any useful web design pattern**. Each line of CSS that you include should be there to help demonstrate the pattern, so leave out anything there purely to make the example look pretty. The idea is that someone can take the pattern and use it in a site with their own styles.

A recipe is a page in the [CSS layout cookbook](/en-US/docs/Web/CSS/How_to/Layout_cookbook) section of the site, with one or more live examples, which should include the following components:

1. Introduction
2. Requirements
3. Recipe
4. Choices made
5. Useful fallbacks or alternative methods (when relevant)
6. Accessibility concerns (when relevant)
7. See also

## Steps to publish a recipe

To create a recipe and add it to the CSS layout cookbook, follow these steps.

### 1. Build a pattern

Before turning your example into a recipe, start by creating your pattern as a basic HTML page. Think about what you are trying to demonstrate and keep it as simple as possible. Use descriptive words like "container" or "item" if adding class names.

Ensure that you've tested the HTML and CSS across multiple browsers, viewport sizes, and devices. Also ensure that any CSS styling follows accessibility guidelines. While it's okay to use CSS properties with limited support, be sure to mention it on the page. In some cases, creating a second version of your example with fallback support can be helpful.

### 2. Create your page

Create a new page in the [Layout Cookbook directory](https://github.com/mdn/content/tree/main/files/en-us/web/css/how_to/layout_cookbook).
Use our [template for Cookbook pages](https://github.com/mdn/content/blob/main/files/en-us/web/css/how_to/layout_cookbook/contribute_a_recipe/cookbook_template/index.md?plain=1).
The template explains the requirements of each section, and you can refer to other cookbook examples for more help.

The live examples on cookbook pages, such as for [centering an element](/en-US/docs/Web/CSS/How_to/Layout_cookbook/Center_an_element), allow readers to see the result and to open the code in the MDN Playground to play with it. Add the HTML and CSS of your pattern to the page as code blocks, and show the result with the `{{EmbedLiveSample}}` macro. See [Live samples](/en-US/docs/MDN/Writing_guidelines/Page_structures/Live_samples) for how this works.

Remember to add a link to your new recipe on the main [Layout cookbook](/en-US/docs/Web/CSS/How_to/Layout_cookbook) page.

### 3. Open a pull request

Open a pull request (PR) on the [MDN content repo](https://github.com/mdn/content/pulls). In your PR, explain the pattern and what you are demonstrating. See our [guidelines for opening a pull request](/en-US/docs/MDN/Community/Pull_requests#open_a_pull_request).

If you have any questions or want someone to take a look at your page, get in touch via any of our [communication channels](/en-US/docs/MDN/Community/Communication_channels).

## See also

- [Cookbook page template](/en-US/docs/Web/CSS/How_to/Layout_cookbook/Contribute_a_recipe/Cookbook_template)
- [Live samples](/en-US/docs/MDN/Writing_guidelines/Page_structures/Live_samples)
