---
title: EXSLT
slug: Web/XML/EXSLT
page-type: landing-page
status:
  - deprecated
sidebar: xmlsidebar
---

EXSLT is a set of extensions to [XSLT](/en-US/docs/Web/XML/XSLT) organized into modules that provide functions for performing transformations on an XML document.
To use an EXSLT function, you need to declare the namespace the function is in, and then use the appropriate prefix when calling the function.

To use the regular expressions package, for example:

```xml
<xsl:stylesheet version="1.0"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
                xmlns:regexp="http://exslt.org/regular-expressions">
  <xsl:template match="/">
    <!-- … -->
    <xsl:value-of select="regexp:replace(/root/@value, 'before', 'gi', 'AFTER')"/>
    <!-- … -->
  </xsl:template>
</xsl:stylesheet>
```

## Reference

The [EXSLT reference](/en-US/docs/Web/XML/EXSLT/Reference) describes namespaces and functions for common operations, math, regular expressions, set manipulation, and string manipulation.

### Common

The EXSLT Common package provides basic functions that expand upon the capabilities of XSLT. The namespace for the Common package is `http://exslt.org/common`.

- [`exsl:node-set()`](/en-US/docs/Web/XML/EXSLT/Reference/exsl/node-set)
- [`exsl:object-type()`](/en-US/docs/Web/XML/EXSLT/Reference/exsl/object-type)

### Math

The EXSLT Math package provides functions for working with numeric values and comparing nodes. The namespace for the Math package is `http://exslt.org/math`.

- [`math:highest()`](/en-US/docs/Web/XML/EXSLT/Reference/math/highest)
- [`math:lowest()`](/en-US/docs/Web/XML/EXSLT/Reference/math/lowest)
- [`math:max()`](/en-US/docs/Web/XML/EXSLT/Reference/math/max)
- [`math:min()`](/en-US/docs/Web/XML/EXSLT/Reference/math/min)

### Regular expressions

The EXSLT Regular Expressions package provides functions that allow testing, matching, and replacing text using JavaScript style regular expressions.
The EXSLT Regular Expressions namespace is `http://exslt.org/regular-expressions`.

- [`regexp:match()`](/en-US/docs/Web/XML/EXSLT/Reference/regexp/match)
- [`regexp:replace()`](/en-US/docs/Web/XML/EXSLT/Reference/regexp/replace)
- [`regexp:test()`](/en-US/docs/Web/XML/EXSLT/Reference/regexp/test)

### Sets

The EXSLT Sets package offers functions that let you perform set manipulation. The namespace for these functions is `http://exslt.org/sets`.

- [`set:difference()`](/en-US/docs/Web/XML/EXSLT/Reference/set/difference)
- [`set:distinct()`](/en-US/docs/Web/XML/EXSLT/Reference/set/distinct)
- [`set:intersection()`](/en-US/docs/Web/XML/EXSLT/Reference/set/intersection)
- [`set:has-same-node()`](/en-US/docs/Web/XML/EXSLT/Reference/set/has-same-node)
- [`set:leading()`](/en-US/docs/Web/XML/EXSLT/Reference/set/leading)
- [`set:trailing()`](/en-US/docs/Web/XML/EXSLT/Reference/set/trailing)

### Strings

The EXSLT Strings package provides functions that allow the manipulation of strings. The namespace for the Strings package is `http://exslt.org/strings`.

- [`str:concat()`](/en-US/docs/Web/XML/EXSLT/Reference/str/concat)
- [`str:split()`](/en-US/docs/Web/XML/EXSLT/Reference/str/split)
- [`str:tokenize()`](/en-US/docs/Web/XML/EXSLT/Reference/str/tokenize)

## See also

- [EXSLT website](https://exslt.github.io/)
