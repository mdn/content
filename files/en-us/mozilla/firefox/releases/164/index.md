---
title: Firefox 164 release notes for developers (Nightly)
short-title: Firefox 164 (Nightly)
slug: Mozilla/Firefox/Releases/164
page-type: firefox-release-notes-active
sidebar: firefox
---

This article provides information about the changes in Firefox 164 that affect developers.
Firefox 164 is the current [Nightly version of Firefox](https://www.firefox.com/en-US/channel/desktop/#nightly) and ships on [January 26, 2027](https://whattrainisitnow.com/release/?version=164).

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

<!-- ### CSS -->

<!-- #### Removals -->

<!-- ### JavaScript -->

<!-- No notable changes. -->

<!-- #### Removals -->

<!-- ### HTTP -->

<!-- #### Removals -->

<!-- ### Security -->

<!-- #### Removals -->

<!-- ### APIs -->

<!-- #### DOM -->

<!-- #### Media, WebRTC, and Web Audio -->

<!-- #### Removals -->

<!-- ### WebAssembly -->

<!-- #### Removals -->

<!-- ### WebDriver conformance (WebDriver BiDi, Marionette) -->

<!-- #### General -->

<!-- #### WebDriver BiDi -->

<!-- #### Marionette -->

## Changes for add-on developers

### Removals

- The `urlClassification` property is no longer included in the `details` passed to {{WebExtAPIRef("webRequest")}} event listeners and {{WebExtAPIRef("proxy.onRequest")}} listeners, and `webRequest.UrlClassificationFlags` is no longer defined. Setting the `extensions.webRequest.urlClassification.enabled` preference to `true` temporarily restores them, but the preference will be removed in a future release. ([Firefox bug 2089613](https://bugzil.la/2089613))

<!-- ### Other -->

## Experimental web features

These features are shipping in Firefox 164 but are disabled by default.
To experiment with them, search for the appropriate preference on the `about:config` page and set it to `true`.
You can find more such features on the [Experimental features](/en-US/docs/Mozilla/Firefox/Experimental_features) page.
