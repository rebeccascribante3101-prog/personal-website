import assert from "node:assert/strict";
import test from "node:test";
import path from "node:path";
import {
  decodeImageData,
  detectImageFormat,
  resolveOutputDirectory,
  validateImageFilename,
} from "./index.js";

test("accepts only safe filenames with supported image extensions", () => {
  assert.equal(validateImageFilename("thermal-map.webp"), "webp");
  assert.equal(validateImageFilename("battery-model.jpeg"), "jpeg");
  assert.throws(() => validateImageFilename("../outside.png"), /plain filename/);
  assert.throws(() => validateImageFilename("image.svg"), /plain filename/);
});

test("limits output directories to public/images", () => {
  assert.ok(resolveOutputDirectory().endsWith(path.join("public", "images")));
  assert.ok(resolveOutputDirectory("public/images/project-art").endsWith("project-art"));
  assert.throws(
    () => resolveOutputDirectory("public/images/../../.env.local"),
    /only be saved inside public\/images/,
  );
  assert.throws(
    () => resolveOutputDirectory(path.resolve("README.md")),
    /only be saved inside public\/images/,
  );
});

test("checks Base64 image signatures against the requested extension", () => {
  const png = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const encodedPng = png.toString("base64");

  assert.equal(detectImageFormat(png), "png");
  assert.deepEqual(decodeImageData(encodedPng, "thermal-map.png"), png);
  assert.throws(() => decodeImageData(encodedPng, "thermal-map.webp"), /filename requires webp/);
  assert.throws(() => decodeImageData("not-base64", "thermal-map.png"), /valid Base64/);
});
