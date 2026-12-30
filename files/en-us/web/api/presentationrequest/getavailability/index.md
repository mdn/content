
---
title: "PresentationRequest: getAvailability() method"
short-title: getAvailability()
slug: Web/API/PresentationRequest/getAvailability
page-type: web-api-instance-method
status:
  - experimental
browser-compat: api.PresentationRequest.getAvailability
---

{{APIRef("Presentation API")}}{{SeeCompatTable}}{{SecureContext_Header}}

The `getAvailability()` method of the {{domxref("PresentationRequest")}} interface returns a {{jsxref("Promise")}} that resolves to a {{domxref("PresentationAvailability")}} object. The object's `value` property indicates whether a compatible presentation display is currently available for one or more of the request's presentation URLs.

## Syntax

```js-nolint
getAvailability()
```

### Parameters

None.

### Return value

A {{jsxref("Promise")}} that resolves to a {{domxref("PresentationAvailability")}} object. The object's read-only {{domxref("PresentationAvailability/value", "value")}} property is a Boolean indicating whether a compatible presentation display is currently available for at least one of the presentation URLs in the associated `PresentationRequest`.

### Exceptions

- `NotSupportedError` {{domxref("DOMException")}}
  - : The user agent cannot continuously monitor the availability of presentation displays in the background, but it can discover displays when a presentation connection is started.

## Description

A `PresentationRequest` identifies one or more URLs that can be loaded on a presentation display. Calling `getAvailability()` asks the user agent to determine whether a compatible display is currently available for any of those URLs.

The method does not start a presentation. To start one, call {{domxref("PresentationRequest.start()", "start()")}} in response to a user action that provides [transient activation](/en-US/docs/Glossary/Transient_activation).

The resolved `PresentationAvailability` object exposes the current availability through its `value` property. A value of `true` means that at least one compatible display is currently available for one of the request's URLs. A value of `false` means that none is currently reported as available. It does not explain why a display is unavailable, guarantee that a connection can be established, or prevent a display from becoming available later.

### Availability monitoring and the change event

When background monitoring is supported, the user agent can update the `PresentationAvailability` object's `value` as the availability of compatible displays changes. Listen for its `change` event to respond to updates. The initial value is available when the promise resolves; the initial value being set does not itself fire a `change` event.

The user agent may stop monitoring when the availability object is no longer observable by script. Keep a reference to the object while you need updates, and release it when monitoring is no longer needed.

### Repeated calls

For a given `PresentationRequest`, repeated calls to `getAvailability()` can resolve with the same `PresentationAvailability` object for the same presentation URLs. Each call returns a promise; the promise itself is not the object being reused.

### When continuous monitoring is unavailable

The method's result depends on why the user agent cannot monitor availability:

- If the user agent cannot monitor display availability for the entire lifetime of the controlling browsing context (for example, because the user has disabled the feature), the promise can resolve with a `PresentationAvailability` object whose `value` is `false`.
- If the user agent cannot continuously monitor displays in the background but can discover displays when a connection is started, the promise is rejected with `NotSupportedError`.

A rejected availability query does not necessarily mean that `PresentationRequest.start()` cannot discover a display. The application can still offer a user-initiated way to start a presentation.

## Examples

### Checking display availability and starting a presentation

This example checks whether a compatible display is available for a presentation page. It updates the status when availability changes and lets the user start a presentation from a button. Replace the example URL with the URL of a page that can receive the presentation.

```html
<button id="startButton" disabled>Start presentation</button>
<p id="status" role="status">Checking for presentation displays…</p>

<script>
  const startButton = document.querySelector("#startButton");
  const status = document.querySelector("#status");
  const presentationUrl = "https://example.com/presentation.html";

  if (!("PresentationRequest" in window)) {
    status.textContent = "The Presentation API is not supported in this browser.";
  } else {
    const request = new PresentationRequest(presentationUrl);

    request
      .getAvailability()
      .then((availability) => {
        const updateAvailability = () => {
          status.textContent = availability.value
            ? "A compatible presentation display is available."
            : "No compatible presentation display is currently available.";
        };

        updateAvailability();
        availability.addEventListener("change", updateAvailability);
      })
      .catch(() => {
        status.textContent =
          "Display availability cannot be monitored. You can still try to start a presentation.";
      });

    startButton.disabled = false;
    startButton.addEventListener("click", async () => {
      startButton.disabled = true;
      status.textContent = "Choose a presentation display…";

      try {
        const connection = await request.start();
        status.textContent = "Connecting to the presentation display…";

        connection.addEventListener("connect", () => {
          status.textContent = "The presentation is connected.";
        });

        const finish = () => {
          status.textContent = "The presentation connection has ended.";
          startButton.disabled = false;
        };

        connection.addEventListener("close", finish);
        connection.addEventListener("terminate", finish);

        if (connection.state === "connected") {
          status.textContent = "The presentation is connected.";
        } else if (
          connection.state === "closed" ||
          connection.state === "terminated"
        ) {
          finish();
        }
      } catch (error) {
        status.textContent = `Unable to start the presentation: ${error.name}.`;
        startButton.disabled = false;
      }
    });
  }
</script>
```

The call to `start()` is made inside the button's click handler because it requires transient activation. The availability query is separate and does not grant that activation.

## Security and privacy considerations

The Presentation API is available only in secure contexts. The `change` event reveals one bit of information about whether a presentation display is present. A user agent may discover displays through the local area network, so this information could contribute to fingerprinting when combined with other information. The specification notes that the risk is minimized by the dependence on the user's local network context. If a user agent uses DIAL to check whether a presentation URL is available, availability monitoring could also reveal which DIAL applications are installed on a display.

For further discussion, see [Personally identifiable information](https://www.w3.org/TR/2025/CRD-presentation-api-20250212/#personally-identifiable-information) in the Presentation API specification.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("PresentationRequest")}}
- {{domxref("PresentationAvailability")}}
- {{domxref("PresentationRequest.start()", "PresentationRequest.start()")}}
- [Presentation API](https://www.w3.org/TR/2025/CRD-presentation-api-20250212/) (2025)
