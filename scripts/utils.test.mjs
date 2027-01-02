import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { getLocations, isImagePath } from "./utils.js";

describe("getLocations", () => {
  it("finds a match at the first column of a line", () => {
    assert.deepEqual(getLocations("foo\nbar", "bar"), [{ line: 2, column: 1 }]);
  });

  it("finds a match in the middle of a line", () => {
    assert.deepEqual(getLocations("abc def", "def"), [{ line: 1, column: 5 }]);
  });

  it("finds matches on several lines", () => {
    const content = "one\n# two\nthree # four";
    assert.deepEqual(getLocations(content, "#"), [
      { line: 2, column: 1 },
      { line: 3, column: 7 },
    ]);
  });

  it("returns no location when the value is absent", () => {
    assert.deepEqual(getLocations("abc", "xyz"), []);
  });
});

describe("isImagePath", () => {
  it("is stable across repeated calls", () => {
    // A global regex would keep lastIndex between .test() calls and
    // report every other image path as a non-image.
    assert.equal(isImagePath("a.png"), true);
    assert.equal(isImagePath("b.svg"), true);
    assert.equal(isImagePath("c.png"), true);
  });

  it("rejects non-image paths", () => {
    assert.equal(isImagePath("index.md"), false);
    assert.equal(isImagePath("style.css"), false);
  });
});
