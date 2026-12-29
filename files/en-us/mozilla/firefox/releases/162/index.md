---
title: Firefox 162 release notes for developers (Stable)
short-title: Firefox 162 (Stable)
slug: Mozilla/Firefox/Releases/162
page-type: firefox-release-notes-active
sidebar: firefox
---

This article provides information about the changes in Firefox 162 that affect developers.
Firefox 162 was released on [December 8, 2026](https://whattrainisitnow.com/release/?version=162).

## Changes for web developers

### Accessibility

- The [`sectionheader`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/sectionheader_role) and [`sectionfooter`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/sectionfooter_role) ARIA roles are now supported. They identify the header and footer of a section, distinct from the page-level landmark roles [`banner`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/banner_role) and [`contentinfo`](/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/contentinfo_role). A {{HTMLElement("header")}} or {{HTMLElement("footer")}} element nested in an `<article>`, `<aside>`, `<main>`, `<nav>`, or `<section>` element now has the `sectionheader` or `sectionfooter` role, instead of `generic`. ([Firefox bug 1893684](https://bugzil.la/1893684)).

### HTML

- The [`headingoffset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset) and [`headingreset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingreset) global attributes are now supported, along with the corresponding {{domxref("HTMLElement.headingOffset")}} and {{domxref("HTMLElement.headingReset")}} properties. The `headingoffset` attribute increases the computed heading level of the headings inside an element. For example, if a reusable card uses an `<h1>` for its title, putting the card inside `<section headingoffset="1">` makes the title a level 2 heading, without changing the card's markup. The `headingreset` attribute stops the offsets of ancestor elements from applying to the headings inside the element it's set on. ([Firefox bug 2044348](https://bugzil.la/2044348))
- The `blocking="render"` attribute of the {{HTMLElement("link",,"blocking")}}, {{HTMLElement("script",,"blocking")}}, and {{HTMLElement("style",,"blocking")}} elements is now supported.
  This lets you {{Glossary("Render blocking", "block rendering")}} of the page until the marked stylesheet has loaded or script has run, so the page doesn't first appear unstyled or incomplete.
  You can also use [`<link rel="expect">`](/en-US/docs/Web/HTML/Reference/Attributes/rel#expect) with `blocking="render"` to block rendering until a particular element in the document has been parsed.
  ([Firefox bug 2088945](https://bugzil.la/2088945)).
- A document can now contain more than one [`<script type="importmap">`](/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap) element. Firefox [merges multiple import maps](/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap#merging_multiple_import_maps) into a single map as it registers them. As a result, you no longer need to declare all module mappings up front in one import map. ([Firefox bug 2093267](https://bugzil.la/2093267)).

### CSS

- The [CSS Typed Object Model (CSS Typed OM)](/en-US/docs/Web/API/CSS_Typed_OM_API) API is now enabled by default on all channels. It exposes CSS property values as typed JavaScript objects, accessible through {{domxref("HTMLElement.attributeStyleMap")}} and {{domxref("Element.computedStyleMap()")}}, and provides [CSS numeric factory functions](/en-US/docs/Web/API/CSS/factory_functions_static) such as `CSS.px()` and `CSS.em()`. ([Firefox bug 2089681](https://bugzil.la/2089681))
- The `border-area` value for the {{cssxref("background-clip")}} property is now supported. It clips the background to the area inside the element's border, including beneath any transparent border areas. ([Firefox bug 2093287](https://bugzil.la/2093287))
- The {{cssxref(":heading")}} and {{cssxref(":heading_function", ":heading()")}} pseudo-classes are now supported. `:heading` matches all heading elements (`<h1>` to `<h6>`), and `:heading()` matches the heading elements whose level is in a comma-separated list of integers, such as `:heading(2, 3)`. `:heading()` uses the computed heading level, so it takes the [`headingoffset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset) and [`headingreset`](/en-US/docs/Web/HTML/Reference/Global_attributes/headingreset) attributes into account. ([Firefox bug 2044348](https://bugzil.la/2044348))

### JavaScript

- The [`\A`, `\z`, and `\Z` buffer boundary assertions](/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Buffer_boundary_assertion) are now supported in regular expressions with the `u` or `v` flag. `\A` matches the start of the whole string and `\z` matches its end, even when the [`m`](/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/multiline) flag makes `^` and `$` match at line boundaries. `\Z` matches the end of the string like `\z`, and it also matches before a line break at the end of the string. ([Firefox bug 2059792](https://bugzil.la/2059792)).

### HTTP

- Request bodies can now be streamed, allowing web applications to send data incrementally using a {{domxref("ReadableStream")}} (without buffering the entire body first). The `ReadableStream` can be passed as the [`body`](/en-US/docs/Web/API/RequestInit#body) of a {{domxref("Window.fetch()", "fetch()")}} call or a {{domxref("Request")}}, with the [`duplex`](/en-US/docs/Web/API/RequestInit#duplex) option set to `"half"`. Streaming uploads require an HTTP/2 or HTTP/3 connection. The {{domxref("Request.body")}} and {{domxref("Request.duplex")}} properties are also now supported. ([Firefox bug 2089458](https://bugzil.la/2089458))

### APIs

- The [`raw-secret`](/en-US/docs/Web/API/SubtleCrypto/importKey#raw_secret) and [`raw-public`](/en-US/docs/Web/API/SubtleCrypto/importKey#raw_public) key format aliases are now supported in the [Web Crypto API](/en-US/docs/Web/API/Web_Crypto_API). These can be used as the `format` argument to {{domxref("SubtleCrypto.importKey()")}}, {{domxref("SubtleCrypto.exportKey()")}}, {{domxref("SubtleCrypto.wrapKey()")}}, and {{domxref("SubtleCrypto.unwrapKey()")}}. ([Firefox bug 2086697](https://bugzil.la/2086697)).

#### DOM

- [Cross-document view transitions](/en-US/docs/Web/API/View_Transition_API/Using#basic_mpa_view_transition) are now supported, using the {{cssxref("@view-transition")}} at-rule.
  These animate the change between two same-origin pages when the user navigates from one to the other in a multi-page application.
  The at-rule's `types` descriptor can set [view transition types](/en-US/docs/Web/API/View_Transition_API/Using_types#using_types_with_cross-document_view_transitions_via_view-transition), so you can apply different animations to different kinds of navigation.
  The transition can be customized with JavaScript using the {{domxref("Window.pageswap_event", "pageswap")}} and {{domxref("Window.pagereveal_event", "pagereveal")}} events, and the at-rule can be inspected using the {{domxref("CSSViewTransitionRule")}} interface.
  ([Firefox bug 2088945](https://bugzil.la/2088945)).
- Declarative Web Push is now supported as part of the [Push API](/en-US/docs/Web/API/Push_API). Push messages sent in the declarative format are shown directly as notifications, without involving a service worker. The notification's {{domxref("Notification.navigate", "navigate")}} URL is opened when the user clicks it. Push subscriptions can now also be managed without a service worker registration, through the {{domxref("PushManager")}} object returned by `window.pushManager`. ([Firefox bug 1935325](https://bugzil.la/1935325))
- Mouse buttons 4 and 5 (typically the _Browser Back_ and _Browser Forward_ buttons, if present) now fire {{domxref("Element/mousedown_event", "mousedown")}}, {{domxref("Element/mouseup_event", "mouseup")}}, and {{domxref("Element/auxclick_event", "auxclick")}} events on desktop, with the {{domxref("MouseEvent.button")}} property set to `3` and `4`, respectively. Calling {{domxref("Event.preventDefault()", "preventDefault()")}} on the `mouseup` event (but not `auxclick`) stops the back or forward navigation, so you can use the buttons for your own actions. ([Firefox bug 2073171](https://bugzil.la/2073171), [Firefox bug 2094975](https://bugzil.la/2094975))

#### Media, WebRTC, and Web Audio

- The {{domxref("RTCAudioSourceStats.audioLevel", "audioLevel")}}, {{domxref("RTCAudioSourceStats.totalAudioEnergy", "totalAudioEnergy")}}, and {{domxref("RTCAudioSourceStats.totalSamplesDuration", "totalSamplesDuration")}} properties of {{domxref("RTCAudioSourceStats")}} are now supported. These report the volume and duration of the audio captured from a local track that is being sent over an {{domxref("RTCPeerConnection")}}, so you can, for example, show a microphone level meter or check that audio is actually being sent. You can find them in the `media-source` statistics returned by {{domxref("RTCPeerConnection.getStats()")}} for audio tracks. ([Firefox bug 1728364](https://bugzil.la/1728364))
- The [`iceCandidatePoolSize`](/en-US/docs/Web/API/RTCPeerConnection/RTCPeerConnection#icecandidatepoolsize) option of the {{domxref("RTCPeerConnection.RTCPeerConnection", "RTCPeerConnection()")}} constructor and {{domxref("RTCPeerConnection.setConfiguration()")}} is now supported. It lets you gather ICE candidates in advance, before {{domxref("RTCPeerConnection.setLocalDescription()")}} is called, so that a connection can be set up faster. ([Firefox bug 1529398](https://bugzil.la/1529398))

#### Removals

- The non-standard {{domxref("Gamepad.hand", "hand")}}, {{domxref("Gamepad.hapticActuators", "hapticActuators")}}, and {{domxref("Gamepad.pose", "pose")}} properties of the {{domxref("Gamepad")}} interface are now deprecated, and using them logs a warning in the console. These properties are only supported in Firefox and are expected to be removed in a future release. ([Firefox bug 2089662](https://bugzil.la/2089662) and [Firefox bug 2091012](https://bugzil.la/2091012))

### WebDriver conformance (WebDriver BiDi, Marionette)

#### WebDriver BiDi

- Implemented capability matching for the `session.new` command. Firefox now checks the `browserName`, `browserVersion`, and `platformName` capabilities against the running browser, and returns a `session not created` error if they don't match. ([Firefox bug 1836288](https://bugzil.la/1836288)).

#### Marionette

- Fixed the `marionette.navigate-after-click.enabled` and `marionette.navigate-after-click.timeout` preferences, which previously had no effect. You can now use them to turn off the wait for a possible navigation after an element click, or to change how long it lasts. ([Firefox bug 2086148](https://bugzil.la/2086148)).

## Changes for add-on developers

- {{WebExtAPIRef("omnibox.setDefaultSuggestion")}} now returns a {{jsxref("Promise")}}. Previously, it returned `undefined`. This change provides compatibility with Chrome. ([Firefox bug 2090052](https://bugzil.la/2090052))

## Experimental web features

These features are shipping in Firefox 162 but are disabled by default.
To experiment with them, search for the appropriate preference on the `about:config` page and set it to `true`.
You can find more such features on the [Experimental features](/en-US/docs/Mozilla/Firefox/Experimental_features) page.

- **`ident()` CSS function** (`layout.css.ident-function.enabled`): The {{cssxref("ident_function", "ident()")}} CSS function joins one or more strings, integers, and identifiers into a single CSS identifier, for example to build a name from a {{cssxref("var()")}} or {{cssxref("attr()")}} value. It can be used in CSS property values where an identifier is accepted. This feature is enabled by default in Nightly. ([Firefox bug 2088337](https://bugzil.la/2088337))
- **`inherit()` CSS function** (`layout.css.inherit-function.enabled`): The [`inherit()`](/en-US/docs/Web/CSS/Reference/Values/inherit_function) CSS function returns the parent element's computed value for a [custom property](/en-US/docs/Web/CSS/Reference/Properties/--*) and accepts an optional fallback. This makes it possible to derive a new value from the parent's value or the fallback, for example when nesting `inherit()` inside `calc()`. ([Firefox bug 2091710](https://bugzil.la/2091710))
- **`random-item()` CSS function** (`layout.css.random-item.enabled`): The {{cssxref("random-item")}} CSS function selects one value at random from a list of values, and uses it in a property value. ([Firefox bug 2092915](https://bugzil.la/2092915))
- **Cookie blocking for `file:` URLs** (`network.cookie.blockFileScheme`): A new preference blocks cookies for `file:` URLs, preventing local HTML files from setting or reading cookies. This is enabled by default in Nightly. ([Firefox bug 2094146](https://bugzil.la/2094146))
- **Document load promises** (`dom.document.load_promises.enabled`): The `document.parsed`, `document.contentLoaded`, and `document.loaded` properties are now supported. Each returns a {{jsxref("Promise")}} that resolves when the document has finished parsing, when `DOMContentLoaded` has fired, or when the document and its subresources have finished loading, respectively. ([Firefox bug 2091511](https://bugzil.la/2091511)).
- **MP3 audio in Media Source Extensions** (`media.mediasource.mp3.enabled`): [Media Source Extensions](/en-US/docs/Web/API/Media_Source_Extensions_API) now support MPEG audio, including MP3 (the `audio/mpeg` MIME type), so you can pass `audio/mpeg` without a `codecs` parameter to {{domxref("MediaSource.isTypeSupported_static", "MediaSource.isTypeSupported()")}} and {{domxref("MediaSource.addSourceBuffer()")}} and append raw MP3 data to a {{domxref("SourceBuffer")}}. {{domxref("MediaCapabilities.decodingInfo()")}} also accepts `audio/mpeg` for `media-source` configurations. This feature is enabled by default in Nightly. ([Firefox bug 1169485](https://bugzil.la/1169485), [Firefox bug 2094470](https://bugzil.la/2094470)).
