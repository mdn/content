---
title: "FileSystemFileHandle: getFile() method"
short-title: getFile()
slug: Web/API/FileSystemFileHandle/getFile
page-type: web-api-instance-method
browser-compat: api.FileSystemFileHandle.getFile
---

{{securecontext_header}}{{APIRef("File System API")}}{{AvailableInWorkers}}

The **`getFile()`** method of the
{{domxref("FileSystemFileHandle")}} interface returns a {{jsxref('Promise')}} which resolves to a
{{domxref('File')}} object representing the state on disk of the entry represented by the handle.

If the file on disk changes or is removed after this method is called, the returned
{{domxref('File')}} object will likely be no longer readable.

## Syntax

```js-nolint
getFile()
```

### Parameters

None.

### Return value

A {{jsxref('Promise')}} which resolves to a {{domxref('File')}} object.

### Exceptions

- `NotAllowedError` {{domxref("DOMException")}}
  - : Thrown if the {{domxref('PermissionStatus.state')}} is not `granted` in `read` mode.
- `NotFoundError` {{domxref("DOMException")}}
  - : Thrown if current entry is not found.

## Examples

The following asynchronous function presents a file picker and once a file is chosen,
uses the `getFile()` method to retrieve the {{domxref('File')}} object.

```js
async function getTheFile() {
  const pickerOpts = {
    types: [
      {
        description: "Images",
        accept: {
          "image/*": [".png", ".gif", ".jpeg", ".jpg"],
        },
      },
    ],
    excludeAcceptAllOption: true,
    multiple: false,
  };

  // open file picker
  const [fileHandle] = await window.showOpenFilePicker(pickerOpts);
  // get the File object
  const fileObject = await fileHandle.getFile();
  return fileObject;
}
```

You can then read the file's content using {{domxref('File')}}'s methods such as {{domxref('Blob.arrayBuffer()', 'arrayBuffer()')}}, {{domxref('Blob.text()', 'text()')}} or {{domxref('Blob.stream()', 'stream()')}}.

## Specifications

{{Specifications}}

## Browser compatibility

{{Compat}}

## See also

- [File System API](/en-US/docs/Web/API/File_System_API)
- [The File System Access API: simplifying access to local files](https://developer.chrome.com/docs/capabilities/web-apis/file-system-access)
