---
title: "RTCPeerConnection: getConfiguration() method"
short-title: getConfiguration()
slug: Web/API/RTCPeerConnection/getConfiguration
page-type: web-api-instance-method
browser-compat: api.RTCPeerConnection.getConfiguration
---

{{APIRef("WebRTC")}}

The **`getConfiguration()`** method of the {{domxref("RTCPeerConnection")}} interface returns an object which indicates the current configuration of the {{domxref("RTCPeerConnection")}} on which the method is called.

The returned configuration is the last configuration applied via {{domxref("RTCPeerConnection.setConfiguration","setConfiguration()")}}, or if `setConfiguration()` hasn't been called, the configuration the `RTCPeerConnection` was constructed with.
The configuration includes a list of the ICE servers used by the connection, information about transport policies, and identity information.

## Syntax

```js-nolint
getConfiguration()
```

### Parameters

None.

### Return value

An object describing the {{domxref("RTCPeerConnection")}}'s current configuration.
See [`RTCPeerConnection()`](/en-US/docs/Web/API/RTCPeerConnection/RTCPeerConnection#parameters) for more information on what options are allowed.

## Examples

### Allowing direct routes once the user trusts a caller

This example shows the common pattern for changing a configuration: getting the current configuration using `getConfiguration()`, modifying it, and then setting it with `setConfiguration()`.
Starting from the current configuration ensures that only one option is changed, which is important because only some of the options can be changed after the connection is created.
See the `setConfiguration()` [exceptions](/en-US/docs/Web/API/RTCPeerConnection/setConfiguration#exceptions) for more information.

The code first starts a call with `iceTransportPolicy` set to `"relay"`, which sends all traffic through a {{Glossary("TURN")}} server (so that an unknown caller can't learn the user's {{Glossary("IP address", "IP addresses")}}).

```js
const myPeerConnection = new RTCPeerConnection({
  iceServers: [
    {
      urls: "turn:turn.example.org",
      username: "webrtc",
      credential: "turnpassword",
    },
  ],
  iceTransportPolicy: "relay",
});
```

When the user adds the caller as a contact, `allowDirectRoutes()` is invoked to change the policy to `"all"`, so the connection can also use a direct route between the peers.
The function gets the current configuration, changes only its `iceTransportPolicy`, and passes it to {{domxref("RTCPeerConnection.setConfiguration()", "setConfiguration()")}}.

```js
// Called when the user adds the caller as a contact
function allowDirectRoutes() {
  const configuration = myPeerConnection.getConfiguration();
  configuration.iceTransportPolicy = "all";
  myPeerConnection.setConfiguration(configuration);
  myPeerConnection.restartIce();
}
```

The new policy will be used the next time the connection gathers ICE candidates (the possible network routes between the peers).
The function triggers this by calling {{domxref("RTCPeerConnection.restartIce()", "restartIce()")}}, which fires a {{domxref("RTCPeerConnection.negotiationneeded_event", "negotiationneeded")}} event.
The app's handler for that event sends a new offer to the other peer, and the connection then gathers candidates using the new policy.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- {{domxref("RTCPeerConnection.setConfiguration()")}}
- {{domxref("RTCPeerConnection.RTCPeerConnection", "RTCPeerConnection()")}}
- {{domxref("RTCPeerConnection")}}
