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

Emulation commands can apply overrides to specific tabs, [user contexts](/en-US/docs/Web/WebDriver/Reference/BiDi/Modules/browser#user_contexts), or the entire session, depending on the command.
Check the command's parameters to see which scopes it supports and whether you need to specify one.

For commands that accept `null` to clear an override, set the override parameter to `null` at the scope you want to clear.
A broader override can still apply.
For example, clearing a tab's user agent override can make the tab use its user context's override.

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
