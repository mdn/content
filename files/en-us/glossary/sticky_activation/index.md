---
title: Sticky activation
slug: Glossary/Sticky_activation
page-type: glossary-definition
sidebar: glossarysidebar
---

**Sticky activation** (or "sticky user activation") is a window state that indicates a user has meaningfully and directly interacted with the window since page load, or that activation was carried over from the previous page in the same tab or frame.
Once active, the state lasts for the duration of the session.

Activation can only be carried over from a previous page if that page was on the same {{Glossary("Origin", "origin")}} and also had sticky activation. The previous page's activation may also have been carried over from its previous page, and so on, along a chain of same-origin pages.
This means a page can have sticky activation even if the user hasn't interacted with it.

The state is enabled following any user interaction, when the window has focus, that results in the browser generating one or more of the following:

- A `mousedown` or `pointerdown` event for a mouse.
- A `pointerup` event for any other kind of pointer.
- A `touchend` event.
- A `keydown` event, other than for the escape or browser shortcut keys.

The window is not user-activated by events that aren't necessarily caused by intentional interaction with the window, such as mouse move events or `wheel` events.

Sticky activation is used to control access to certain features, blocking them if the user hasn't interacted with the page.
For example, it can be used to ensure that controlled features in cross-origin frames don't run code on page load.
See [Features gated by user activation](/en-US/docs/Web/Security/Defenses/User_activation) for more information.

The {{domxref("UserActivation.hasBeenActive")}} property can be used to programmatically check the current window's sticky activation state.

## See also

- [Comparison between transient and sticky activation](/en-US/docs/Web/Security/Defenses/User_activation#comparison_between_transient_and_sticky_activation) in _Features gated by user activation_
- Related glossary terms:
  - {{Glossary("Transient activation")}}
- {{domxref("UserActivation")}}
- {{domxref("UserActivation.hasBeenActive")}}
- [HTML Living Standard > Sticky activation](https://html.spec.whatwg.org/multipage/interaction.html#sticky-activation)
