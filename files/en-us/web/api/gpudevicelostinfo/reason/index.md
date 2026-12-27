---
title: "GPUDeviceLostInfo: reason property"
short-title: reason
slug: Web/API/GPUDeviceLostInfo/reason
page-type: web-api-instance-property
browser-compat: api.GPUDeviceLostInfo.reason
---

{{APIRef("WebGPU API")}}{{SecureContext_Header}}{{AvailableInWorkers}}

The **`reason`** read-only property of the
The **`reason`** read-only property of the {{domxref("GPUDeviceLostInfo")}} interface returns a string that indicates why the device was lost.

## Value

An enumerated value, which can be one of the following:

- `"destroyed"`
  - : The device was destroyed by a call to {{domxref("GPUDevice.destroy()")}}.
- `"unknown"`
  - : The device was lost for any other reason, including when the promise returned by {{domxref("GPUAdapter.requestDevice()")}} resolves to a device that is already lost.

## Examples

See the main [`GPUDevice.lost` page](/en-US/docs/Web/API/GPUDevice/lost#examples) for an example.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- The [WebGPU API](/en-US/docs/Web/API/WebGPU_API)
