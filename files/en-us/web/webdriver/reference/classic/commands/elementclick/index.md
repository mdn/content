---
title: Element Click
short-title: Element Click
slug: Web/WebDriver/Reference/Classic/Commands/ElementClick
page-type: webdriver-command
browser-compat: webdriver.classic.ElementClick
sidebar: webdriver
---

The _Element Click_ [command](/en-US/docs/Web/WebDriver/Reference/Classic/Commands) of the [WebDriver](/en-US/docs/Web/WebDriver) API clicks an element with the left mouse button, after scrolling it into view if needed.

The command clicks at the center of the part of the element's first box with a non-zero width and height, as returned by {{domxref("Element.getClientRects()")}}, that is inside the viewport. The browser moves a mouse pointer to that point, then presses and releases the left mouse button, so the element receives the same events as for a user's click, such as {{domxref("Element/mousedown_event", "mousedown")}}, {{domxref("Element/mouseup_event", "mouseup")}} and {{domxref("Element/click_event", "click")}}. A disabled element, such as a {{HTMLElement("button")}} element with the [`disabled`](/en-US/docs/Web/HTML/Reference/Attributes/disabled) attribute, can be clicked without an error, but, as for a user's click, its `click` event handlers don't run.

An {{HTMLElement("option")}} element in a {{HTMLElement("select")}} element is selected instead, as a user would select it, unless the option is disabled. In a `<select>` element with the [`multiple`](/en-US/docs/Web/HTML/Reference/Attributes/multiple) attribute, clicking an enabled option toggles whether it's selected.

Before clicking, the browser checks that the click can reach the element:

- If the element isn't in view, the browser scrolls it into view. If the element still isn't in view, for example because it's hidden with [`display: none`](/en-US/docs/Web/CSS/Reference/Properties/display), has no size, or is positioned outside the page, the command returns an `element not interactable` error.
- If another element would receive the click at that point, for example an overlay that covers the element, the command returns an `element click intercepted` error.

For an `<option>` element, these checks apply to its `<select>` element. Unlike [Element Clear](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementClear) and [Element Send Keys](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementSendKeys), the command doesn't wait for the element to become interactable: it checks once.

If the click starts a navigation in the current browsing context, such as following a link or submitting a form, the command can wait for the new page to load before it returns. A link that opens in another tab or window isn't waited for. First, the browser waits up to a short time, which depends on the browser, for a navigation to start. When the command returns then depends on the session's page load strategy, as for [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo): with the `"none"` strategy, it returns at once. If the page doesn't load within the session's [page load timeout](/en-US/docs/Web/WebDriver/Reference/Classic/Timeouts#pageload), the command returns a `timeout` error.

To select files in a file input (`<input type="file">`), use [Element Send Keys](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementSendKeys) instead: Element Click returns an `invalid argument` error for it.

## Syntax

| Method                                                | URI template                                       |
| ----------------------------------------------------- | -------------------------------------------------- |
| [`POST`](/en-US/docs/Web/HTTP/Reference/Methods/POST) | `/session/{session id}/element/{element id}/click` |

### URL parameters

- `session id`
  - : Identifier of the session.
- `element id`
  - : Identifier of the element to click: the value of the `element-6066-11e4-a52e-4f735466cecf` field of a web element reference, such as one returned by [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement).

### Return value

`null` if successful.

### Errors

- [`invalid session id`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidSessionID)
  - : Session does not exist.
- `element click intercepted`
  - : Another element would receive the click at the point where the command clicks, for example because it covers the element.
    For an `<option>` element, this applies to its `<select>` element.
- `element not interactable`
  - : The element can't be scrolled into view, for example because it's hidden with `display: none`, has no size, or is positioned outside the page.
    For an `<option>` element, this applies to its `<select>` element.
- [`insecure certificate`](/en-US/docs/Web/WebDriver/Reference/Errors/InsecureCertificate)
  - : The click started a navigation to a page whose [TLS](/en-US/docs/Glossary/TLS) certificate is invalid or untrusted, and the session's [`acceptInsecureCerts`](/en-US/docs/Web/WebDriver/Reference/Capabilities/acceptInsecureCerts) capability is `false`.
- [`invalid argument`](/en-US/docs/Web/WebDriver/Reference/Errors/InvalidArgument)
  - : The element is a file input (`<input type="file">`).
    This is checked before the element is scrolled into view, so a hidden file input also returns this error.
- `no such element`
  - : The element identified by `element id` is not known in the current browsing context, for example because it was found in another frame.
    This error is also returned if the reference identifies a node that isn't an element, such as a shadow root.
- `no such window`
  - : The [`window`](/en-US/docs/Web/API/Window) object has been discarded, indicating that the tab or window has been closed.
    This error is also returned if the current frame has been removed from its document.
- [`stale element reference`](/en-US/docs/Web/WebDriver/Reference/Errors/StaleElementReference)
  - : The element identified by `element id` is no longer in its document, or its document is no longer the one displayed, for example after a reload.
- `timeout`
  - : The click started a navigation, and the new page did not load before the session's page load timeout expired.
- `unexpected alert open`
  - : A user prompt, such as [`window.alert`](/en-US/docs/Web/API/Window/alert), is open, and the session's user prompt handler reports it.
    By default, the browser dismisses the prompt and returns this error, except for a `beforeunload` prompt, which it accepts without an error.
    The `unhandledPromptBehavior` [capability](/en-US/docs/Web/WebDriver/Reference/Capabilities) changes how prompts are handled.
    The prompt is handled before the element identified by `element id` is checked.
- [`unknown error`](/en-US/docs/Web/WebDriver/Reference/Errors/UnknownError)
  - : The click started a navigation that failed with a network error, for example because the browser can't resolve the host name.

## Examples

### Clicking a link

With a WebDriver server running on `localhost:4444`, assume an active session has navigated to `https://example.org/checkout` using the [Navigate To](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NavigateTo) command, with the default page load strategy. The page has the following link:

```html
<a id="confirm-link" href="/confirmation">Review your order</a>
```

Assume also that you found the link using [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) with the CSS selector `#confirm-link`, which returned its web element reference.

To click the link, send the following request, replacing `ID` with the `sessionId` from the [New Session](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/NewSession) response:

```bash
curl -i -H "Content-Type: application/json" -d '{}' \
  http://localhost:4444/session/ID/element/3be28343-afd3-4dea-a2b6-a863fbbb80e1/click
```

The server responds once the new page has loaded:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

[Get Current URL](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetCurrentURL) now returns `"https://example.org/confirmation"`, and [Get Title](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetTitle) returns the new page's title, `"Order confirmed"`.

### Clicking a button covered by a cookie banner

Using the same server and session as in the first example, assume the session has navigated to `https://example.org/newsletter`. The page has a long article that ends with a "Subscribe" button, and a cookie banner that stays at the bottom of the viewport until its "Accept" button hides it:

```html
<button type="button" id="subscribe" onclick="this.textContent = 'Subscribed'">
  Subscribe
</button>
<div id="cookie-banner">
  This site uses cookies.
  <button
    type="button"
    id="accept"
    onclick="document.getElementById('cookie-banner').hidden = true">
    Accept
  </button>
</div>
```

```css
#cookie-banner {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: 120px;
}
```

You found the "Subscribe" button using Find Element with the CSS selector `#subscribe`. Send the following request to click it:

```bash
curl -i -H "Content-Type: application/json" -d '{}' \
  http://localhost:4444/session/ID/element/f5a28998-91ba-47c6-a022-d409cad945a5/click
```

The command scrolls the page so that the button is at the bottom of the viewport, where the banner covers it. The server responds with an `element click intercepted` error (for brevity, the `stacktrace` and `data` fields have been omitted):

```http
HTTP/1.1 400 Bad Request
content-type: application/json; charset=utf-8

{"value":{"error":"element click intercepted","message":"Element <button id=\"subscribe\" type=\"button\"> is not clickable at point (45,704) because another element <div id=\"cookie-banner\"> obscures it"}}
```

You then found the banner's "Accept" button using Find Element with the CSS selector `#accept`. Send the following request to click it, which hides the banner:

```bash
curl -i -H "Content-Type: application/json" -d '{}' \
  http://localhost:4444/session/ID/element/3aa8f199-1935-4b1c-a317-c1e05ed9ef45/click
```

The server responds with `null`. Send the first request again to click the "Subscribe" button, which the banner no longer covers:

```bash
curl -i -H "Content-Type: application/json" -d '{}' \
  http://localhost:4444/session/ID/element/f5a28998-91ba-47c6-a022-d409cad945a5/click
```

This time, the server responds with `null`:

```http
HTTP/1.1 200 OK
content-type: application/json; charset=utf-8

{"value":null}
```

The button's click handler has run: [Get Element Text](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/GetElementText) now returns `"Subscribed"` for it.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Find Element](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/FindElement) command
- [Element Send Keys](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/ElementSendKeys) command
- [Perform Actions](/en-US/docs/Web/WebDriver/Reference/Classic/Commands/PerformActions) command
- {{domxref("HTMLElement.click()")}}
