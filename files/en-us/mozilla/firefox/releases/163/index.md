---
title: Firefox 163 release notes for developers (Beta)
short-title: Firefox 163 (Beta)
slug: Mozilla/Firefox/Releases/163
page-type: firefox-release-notes-active
sidebar: firefox
---

This article provides information about the changes in Firefox 163 that affect developers.
Firefox 163 is the current [Beta version of Firefox](https://www.firefox.com/en-US/channel/desktop/#beta) and ships on [January 12, 2027](https://whattrainisitnow.com/release/?version=163).

> [!NOTE]
> The release notes for this Firefox version are still a work in progress.

<!-- Authors: Please uncomment any headings you are writing notes for -->

## Changes for web developers

<!-- ### Developer Tools -->

<!-- ### HTML -->

<!-- No notable changes. -->

<!-- #### Removals -->

<!-- ### MathML -->

<!-- #### Removals -->

<!-- ### SVG -->

<!-- #### Removals -->

### CSS

- The {{cssxref("ident_function", "ident()")}} function is now supported. It builds a CSS identifier by joining strings, integers, and other identifiers, so you can construct values such as {{cssxref("view-transition-name")}} or {{cssxref("anchor-name")}} dynamically, for example from {{cssxref("attr()")}} or {{cssxref("sibling-index()")}}. ([Firefox bug 2096355](https://bugzil.la/2096355)).

<!-- #### Removals -->

<!-- ### JavaScript -->

<!-- No notable changes. -->

<!-- #### Removals -->

### HTTP

- Stylesheets loaded using the {{httpheader("Link")}} header with `rel=stylesheet` now respect the `crossorigin` parameter, so they are fetched using [CORS](/en-US/docs/Web/HTTP/Guides/CORS) in the same way as a {{htmlelement("link")}} element with the [`crossorigin`](/en-US/docs/Web/HTML/Reference/Attributes/crossorigin) attribute. ([Firefox bug 2096556](https://bugzil.la/2096556)).

<!-- #### Removals -->

<!-- ### Security -->

<!-- #### Removals -->

### APIs

- The {{domxref("HTMLElement/drag_event", "drag")}} event now reports the pointer's coordinates in its {{domxref("MouseEvent.clientX", "clientX")}}, {{domxref("MouseEvent.clientY", "clientY")}}, {{domxref("MouseEvent.screenX", "screenX")}}, {{domxref("MouseEvent.screenY", "screenY")}}, and related properties, matching other browsers. Previously it reported a fixed position that didn't follow the pointer. ([Firefox bug 505521](https://bugzil.la/505521)).
- The {{domxref("IntersectionObserver.delay")}} property and the [`delay`](/en-US/docs/Web/API/IntersectionObserver/IntersectionObserver#delay) option of the {{domxref("IntersectionObserver.IntersectionObserver()", "IntersectionObserver()")}} constructor are now supported. They set the minimum time in milliseconds between notifications for a given target, so you can limit how often the observer reports changes, for example while the page is scrolling. ([Firefox bug 2067944](https://bugzil.la/2067944)).
- The [WebGPU](/en-US/docs/Web/API/WebGPU_API) `texture-component-swizzle` feature is now supported (see {{domxref("GPUSupportedFeatures")}}). When it is enabled on a device, the [`swizzle`](/en-US/docs/Web/API/GPUTexture/createView#swizzle) option of {{domxref("GPUTexture.createView()")}} can rearrange or replace a texture's red, green, blue, and alpha channels when a shader reads the view. ([Firefox bug 2005065](https://bugzil.la/2005065)).

<!-- #### DOM -->

#### Media, WebRTC, and Web Audio

- The {{domxref("AudioWorkletGlobalScope.performance", "performance")}} property of {{domxref("AudioWorkletGlobalScope")}} is now supported. It returns a {{domxref("WorkletPerformance")}} object whose {{domxref("WorkletPerformance.now()", "now()")}} method gives audio worklet code a high-resolution timestamp, on the same timeline as {{domxref("Performance.now()", "performance.now()")}} in the window that created the audio context. ([Firefox bug 2001624](https://bugzil.la/2001624)).

#### Removals

- WebRTC identity, which lets an {{Glossary("Identity provider", "identity provider")}} verify the identity of a remote peer, is now disabled by default. This affects the {{domxref("RTCPeerConnection.setIdentityProvider()", "setIdentityProvider()")}} and {{domxref("RTCPeerConnection.getIdentityAssertion()", "getIdentityAssertion()")}} methods and the {{domxref("RTCPeerConnection.peerIdentity", "peerIdentity")}} and {{domxref("RTCPeerConnection.idpLoginUrl", "idpLoginUrl")}} properties of {{domxref("RTCPeerConnection")}}, and the {{domxref("RTCIdentityAssertion")}} interface. The [`peerIdentity`](/en-US/docs/Web/API/RTCPeerConnection/RTCPeerConnection#peeridentity) option of the {{domxref("RTCPeerConnection.RTCPeerConnection", "RTCPeerConnection()")}} constructor is now ignored, so connections that set it no longer check the identity of the remote peer. You can re-enable the feature by setting the `media.peerconnection.identity` preference to `true`. ([Firefox bug 2101067](https://bugzil.la/2101067)).

<!-- ### WebAssembly -->

<!-- #### Removals -->

<!-- ### WebDriver conformance (WebDriver BiDi, Marionette) -->

<!-- #### General -->

<!-- #### WebDriver BiDi -->

<!-- #### Marionette -->

## Changes for add-on developers

<!-- ### Removals -->

<!-- ### Other -->

## Experimental web features

These features are shipping in Firefox 163 but are disabled by default.
To experiment with them, search for the appropriate preference on the `about:config` page and set it to `true`.
You can find more such features on the [Experimental features](/en-US/docs/Mozilla/Firefox/Experimental_features) page.

- **AAC audio in Media Source Extensions** (Nightly): `media.mediasource.aac.enabled`

  [Media Source Extensions](/en-US/docs/Web/API/Media_Source_Extensions_API) now support ADTS AAC audio (the `audio/aac` MIME type), so raw AAC streams can be passed to {{domxref("MediaSource.isTypeSupported_static", "MediaSource.isTypeSupported()")}} and {{domxref("MediaSource.addSourceBuffer()")}} and appended to a {{domxref("SourceBuffer")}} without first being repackaged as fragmented MP4. {{domxref("MediaCapabilities.decodingInfo()")}} also accepts `audio/aac` for `media-source` configurations.
  ([Firefox bug 1698881](https://bugzil.la/1698881)).

- **`line-clamp` CSS property** (Nightly): `layout.css.line-clamp.enabled`

  The {{cssxref("line-clamp")}} CSS property now works without the `-webkit-` vendor prefix. It limits a block's content to the specified number of lines, to the block's height limit (`auto`), or to the smaller of the two. Optionally, it also allows inserting an ellipsis, a custom `<string>`, or nothing (`no-ellipsis`) where the content is cut off. The prefixed `-webkit-line-clamp` property is now an alias of `line-clamp`.
  ([Firefox bug 2042986](https://bugzil.la/2042986) and [Firefox bug 2092739](https://bugzil.la/2092739)).

- **`runScripts` option for `setHTMLUnsafe()`** (Nightly): `dom.element.set-html-unsafe.run-scripts.enabled`

  The `runScripts` option of {{domxref("Element.setHTMLUnsafe()")}} and {{domxref("ShadowRoot.setHTMLUnsafe()")}} is now supported. Setting it to `true` allows {{htmlelement("script")}} elements in the inserted HTML to be run; by default, the inserted script elements do not run.
  ([Firefox bug 2074433](https://bugzil.la/2074433)).
