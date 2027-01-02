---
title: Is Element Enabled
short-title: Is Element Enabled
slug: Web/WebDriver/Reference/Classic/Commands/IsElementEnabled
page-type: webdriver-command
browser-compat: webdriver.classic.IsElementEnabled
sidebar: webdriver
---

The _Is Element Enabled_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API returns whether an element is enabled.

A form control, such as a {{HTMLElement("button")}}, {{HTMLElement("fieldset")}}, {{HTMLElement("input")}}, {{HTMLElement("select")}} or {{HTMLElement("textarea")}} element, is disabled in any of the following cases:

- It has the [`disabled`](/en-US/docs/Web/HTML/Reference/Attributes/disabled) attribute.
- It's inside a {{HTMLElement("fieldset")}} element that has the `disabled` attribute, and not inside that fieldset's first {{HTMLElement("legend")}} element.
- It's an {{HTMLElement("option")}} or {{HTMLElement("optgroup")}} element inside an `<optgroup>` or `<select>` element that is disabled.

Elements that aren't form controls, such as links, are enabled, including elements with the [`aria-disabled`](/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled) attribute.

If the current document is an XML document rather than an HTML document, including an XHTML document served as `application/xhtml+xml`, the command returns `false` for every element.

## Syntax

| Method                                              | URI template                                         |
| --------------------------------------------------- | ---------------------------------------------------- |
| [`GET`](/en-US/docs/Web/HTTP/Reference/Methods/GET) | `/session/{session id}/element/{element id}/enabled` |

### URL parameters

- `session id`
  - : Identifier of the session.
- `element id`
  - : Identifier of the element: the value of the `element-6066-11e4-a52e-4f735466cecf` field of a web element reference, such as one returned by [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement).

### Return value

`false` if the element is a disabled form control or the current document is an XML document, and `true` otherwise.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
- `no such element`
  - : The element identified by `element id` is not known in the current browsing context, for example because it was found in another frame.
    This error is also returned if the reference identifies a node that isn't an element, such as a shadow root.
- `no such window`
  - : The [`window`](/en-US/docs/Web/API/Window) object has been discarded, indicating that the tab or window has been closed.
    This error is also returned if the current frame has been removed from its document.
- [`stale element reference`](/en-US/docs/Web/WebDriver/Reference/Errors/StaleElementReference)
  - : The element identified by `element id` is no longer in its document, or its document is no longer the one displayed, for example after a reload.
- `unexpected alert open`
  - : A user prompt, such as [`window.alert`](/en-US/docs/Web/API/Window/alert), is open, and the session's user prompt handler reports it.
    By default, the browser dismisses the prompt and returns this error, except for a `beforeunload` prompt, which it accepts without an error.
    The `unhandledPromptBehavior` [capability](/en-US/docs/Web/WebDriver/Reference/Capabilities) changes how prompts are handled.
    The prompt is handled before the element identified by `element id` is checked.

## Examples

### Checking a disabled button

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/checkout` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command. The page has a "Place order" button with the `disabled` attribute.

Assume also that you found the button using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#place-order`, which returned its web element reference.

To check whether the button is enabled, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i http://localhost:4444/session/ID/element/3be28343-afd3-4dea-a2b6-a863fbbb80e1/enabled
```

The server responds with `false`:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":false}
```

### Checking the button after the page enables it

Using the same server, session, and page as in the first example, assume the page then enables the button by setting its {{domxref("HTMLButtonElement.disabled", "disabled")}} property to `false`. Send the same request again:

```bash
curl -i http://localhost:4444/session/ID/element/3be28343-afd3-4dea-a2b6-a863fbbb80e1/enabled
```

The server responds with `true`:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":true}
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) command
- [Is Element Selected](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/IsElementSelected) command
- HTML [`disabled`](/en-US/docs/Web/HTML/Reference/Attributes/disabled) attribute
- CSS {{cssxref(":disabled")}} pseudo-class
