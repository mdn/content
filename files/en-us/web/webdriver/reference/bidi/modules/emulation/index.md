---
title: "`emulation` module"
short-title: emulation
slug: Web/WebDriver/Reference/BiDi/Modules/emulation
page-type: listing-page
browser-compat: webdriver.bidi.emulation
sidebar: webdriver
---

The **`emulation`** module contains commands for overriding the behavior of certain Web APIs, such as the [Geolocation API](/en-US/docs/Web/API/Geolocation_API) and the [Screen Orientation API](/en-US/docs/Web/API/Screen_Orientation_API), to simulate different environments.

## Override scope

Emulation commands can apply overrides to specific [tabs](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browsingContext#top-level_context) (`contexts`), [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts) (`userContexts`), or the entire session, depending on the command.
For example:

- [`setLocaleOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setLocaleOverride), [`setTimezoneOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setTimezoneOverride), [`setScreenSettingsOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setScreenSettingsOverride), and [`setScreenOrientationOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setScreenOrientationOverride) require exactly one of `contexts` or `userContexts`.
- [`setNetworkConditions`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setNetworkConditions) and [`setUserAgentOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setUserAgentOverride) apply to the entire session if you omit both parameters.

For commands that accept `null` to clear an override, set the override parameter to `null` at the scope you want to clear.
A broader override can still apply.
For example, to clear a tab's user agent override ([`emulation.setUserAgentOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setUserAgentOverride)), set `userAgent` to `null` and include the tab's ID in `contexts`.
The tab then uses its user context's override if one is set.

## Commands

- [`emulation.setGeolocationOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setGeolocationOverride)
- [`emulation.setLocaleOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setLocaleOverride)
- [`emulation.setMediaFeaturesOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setMediaFeaturesOverride)
- [`emulation.setNetworkConditions`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setNetworkConditions)
- [`emulation.setScreenOrientationOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setScreenOrientationOverride)
- [`emulation.setScreenSettingsOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setScreenSettingsOverride)
- [`emulation.setTimezoneOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setTimezoneOverride)
- [`emulation.setUserAgentOverride`](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/emulation/setUserAgentOverride)

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}
