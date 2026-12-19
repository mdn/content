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

- On Linux, Firefox now looks for [native manifests](/en-US/docs/Mozilla/Add-ons/WebExtensions/Native_manifests) in the per-user `$XDG_CONFIG_HOME/mozilla` directory, or `~/.config/mozilla` if `XDG_CONFIG_HOME` isn't set, before the `~/.mozilla` directory and the global locations. This location follows the [XDG Base Directory Specification](https://specifications.freedesktop.org/basedir/latest/). ([Firefox bug 2005167](https://bugzil.la/2005167))

<!-- ### Removals -->

<!-- ### Other -->

## Experimental web features

These features are shipping in Firefox 164 but are disabled by default.
To experiment with them, search for the appropriate preference on the `about:config` page and set it to `true`.
You can find more such features on the [Experimental features](/en-US/docs/Mozilla/Firefox/Experimental_features) page.
