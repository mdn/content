---
title: "Geolocation: getCurrentPosition() method"
short-title: getCurrentPosition()
slug: Web/API/Geolocation/getCurrentPosition
page-type: web-api-instance-method
browser-compat: api.Geolocation.getCurrentPosition
---

{{securecontext_header}}{{APIRef("Geolocation API")}}

The **`getCurrentPosition()`** method of the {{domxref("Geolocation")}} interface is used to get the current position of the device.

Note that in addition to requiring a secure context this feature may be blocked by the [`geolocation`](/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy/geolocation) `Permissions-Policy`, and also requires that explicit permission be granted by the user.
If required, the user will be prompted when this method is called.
The permission state can be queried using the `geolocation` user permission in the [Permissions API](/en-US/docs/Web/API/Permissions_API).

## Syntax

```js-nolint
getCurrentPosition(success)
getCurrentPosition(success, error)
getCurrentPosition(success, error, options)
```

### Parameters

- `success`
  - : A callback function that takes a {{domxref("GeolocationPosition")}} object as its
    sole input parameter.
- `error` {{optional_inline}}
  - : An optional callback function that takes a {{domxref("GeolocationPositionError")}}
    object as its sole input parameter.
- `options` {{optional_inline}}
  - : An optional object including the following parameters:
    - `accuracyMode` {{optional_inline}} {{experimental_inline}}
      - : An enumerated value that specifies whether the browser should try to retrieve approximate or precise geolocation data. Possible values are:
        - `approximate`
          - : The browser should retrieve approximate data, using the underlying device's approximate location data setting.
        - `precise`
          - : The default value: The browser should retrieve precise data, using the underlying device's precise location data setting.

        > [!NOTE]
        > The specification doesn't specify precisely how browsers should distinguish between approximate and precise data permissions, for example when prompting users for permission grants. Chrome does the following, but other browsers may use a different approach:
        >
        > - If the value is set to `precise` (or not set at all), the user is asked to choose between approximate and precise data.
        > - If the value is set to `approximate`, the user is asked if they wish to share approximate data. If they grant permission, associated {{domxref("Permissions.query()")}} results will report `granted`.
        > - If a subsequent `getCurrentLocation()` call then specifies `precise`, the user is prompted again to ask if they wish to grant permission to share precise data or stick with approximate.
    - `enableHighAccuracy` {{optional_inline}}
      - : A boolean value that hints whether the application would like to receive the most accurate possible result at the expense of speed or power consumption.
        - When `true`, the device will provide a more accurate position, if possible, for example using a GPS chip on a mobile device. This may be slower or use more power.
        - When `false` (the default), the device will provide less accuracy (for example using WiFi or cell-tower positioning), but more quickly and/or using less power.

        This option does not affect what `accuracyMode` setting is used. It hints at what data retrieval hardware should be used, not the software accuracy setting.
    - `maximumAge` {{optional_inline}}
      - : A positive `long` value indicating the maximum age in milliseconds of a possible cached position that is acceptable to return. If set to `0`, it means that the device cannot use a cached position and must attempt to retrieve the real current position. If set to {{jsxref("Infinity")}} the device must return a cached position regardless of its age. Default: `0`.
    - `timeout` {{optional_inline}}
      - : A positive `long` value representing the maximum length of time (in milliseconds) the device is allowed to take in order to return a position. The default value is {{jsxref("Infinity")}}, meaning that `getCurrentPosition()` won't return until the position is available.

### Return value

None ({{jsxref("undefined")}}).

## Examples

```js
const options = {
  accuracyMode: "approximate",
  enableHighAccuracy: true,
  timeout: 5000,
  maximumAge: 0,
};

function success(pos) {
  const crd = pos.coords;

  console.log("Your current position is:");
  console.log(`Latitude: ${crd.latitude}`);
  console.log(`Longitude: ${crd.longitude}`);
  console.log(`More or less ${crd.accuracy} meters.`);
}

function error(err) {
  console.warn(`ERROR(${err.code}): ${err.message}`);
}

navigator.geolocation.getCurrentPosition(success, error, options);
```

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [Using the Geolocation API](/en-US/docs/Web/API/Geolocation_API/Using_the_Geolocation_API)
- {{domxref("Navigator.geolocation")}}
