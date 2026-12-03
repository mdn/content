---
title: Processing instruction
slug: Glossary/Processing_instruction
page-type: glossary-definition
sidebar: glossarysidebar
---

An **processing instruction** extends an {{Glossary("HTML")}} or {{Glossary("XML")}} {{Glossary("element")}} with an instruction targeting a specific application, which can be ignored by any application that doesn't recognize the instruction.

Processing instructions, as the name suggests, specify how to process a document. They can include stylesheets for XML documents, placeholders for HTML documents, or other instructions.

Processing instructions start with `<?` and end with `?>` (although, in HTML only, they may also end with just `>`), contain a `target` (or name) and may contain one or more attributes in between. In non-supporting browsers, processing instructions will be interpreted as comments and represented as {{domxref("Comment")}} objects in the DOM tree.

## XML example

In XML you can include a stylesheet to explain how to render the XML:

```xml
<?xml-stylesheet href="styles.css"?>
```

## HTML example

In HTML, processing instructions were introduced to allow [patching using `<template for>`](/en-US/docs/Web/HTML/Reference/Elements/template#out-of-order_patching):

```xml
<body>
  <div>
    <?start name="placeholder">
    Loading...
    <?end>
  </div>
  ...
  <template for="placeholder">
    Lorem Ipsum...
  </template>
  ...
</body>
```

Note that processing instructions do not create nesting since they are flat, as indicated by the fact that `Loading...` is not indented in the previous example.

## See also

- {{domxref("ProcessingInstruction")}}
- {{domxref("Comment")}}
