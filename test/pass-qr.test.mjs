import assert from "node:assert/strict";
import test from "node:test";
import qr from "qrcode-generator";
import { createPassQrReader } from "../src/passes/readPassQr.ts";

test("door scanner reads the pass image when the browser lacks native QR support", async (t) => {
  const token = "Zaylist-sandbox-door-token";
  const code = qr(0, "M");
  code.addData(token);
  code.make();
  const scale = 4;
  const size = (code.getModuleCount() + 8) * scale;
  const data = new Uint8ClampedArray(size * size * 4).fill(255);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const row = Math.floor(y / scale) - 4;
      const col = Math.floor(x / scale) - 4;
      if (row < 0 || col < 0 || row >= code.getModuleCount() || col >= code.getModuleCount()) continue;
      if (code.isDark(row, col)) data.fill(0, 4 * (y * size + x), 4 * (y * size + x) + 3);
    }
  }
  const frame = { readyState: 4, videoWidth: size, videoHeight: size };
  globalThis.HTMLMediaElement = { HAVE_CURRENT_DATA: 2 };
  globalThis.document = {
    createElement: () => ({ getContext: () => ({ drawImage() {}, getImageData: () => ({ data }) }) }),
  };
  globalThis.window = {};
  t.after(() => {
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.HTMLMediaElement;
  });

  const unsupported = class {
    static getSupportedFormats() { return Promise.resolve(["ean_13"]); }
  };
  const broken = class {
    async detect() { throw new Error("Native media decoder unavailable"); }
  };
  for (const Detector of [undefined, unsupported, broken]) {
    window.BarcodeDetector = Detector;
    const read = await createPassQrReader();
    assert.equal(await read({ ...frame, readyState: 0 }), undefined);
    assert.equal(await read(frame), token);
  }
  window.BarcodeDetector = class {
    async detect() { return [{ rawValue: "native" }]; }
  };
  assert.equal(await (await createPassQrReader())(frame), "native");
});
