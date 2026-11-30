// Adapted from the production pass renderer for sandbox assets and origin.
import { createHash, sign } from "node:crypto";
import { readFile } from "node:fs/promises";
import qr from "qrcode-generator";
import { readFileSync } from "node:fs";
import { parsePacificDateTime } from "../src/shared/pacificTime.js";

// PDF and native wallet formats cannot resolve CSS variables. Read the source
// token file once, then hand each renderer the color format it understands.
const tokens = readFileSync(new URL("../src/tokens.css", import.meta.url), "utf8");
function color(name) {
  const hex = tokens.match(new RegExp("--" + name + ":\\s*(#[a-f0-9]{6})", "i"))[1];
  const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  return { hex, css: "rgb(" + channels.join(",") + ")", pdf: channels.map((v) => v / 255) };
}
const colors = {
  background: color("z-black"),
  accent: color("acid-yellow"),
  white: color("ink"),
  black: color("z-oled"),
};
function qrMatrix(token) {
  const code = qr(0, "M");
  code.addData(token);
  code.make();
  const size = code.getModuleCount();
  return Array.from({ length: size }, (_, y) => Array.from({ length: size }, (_, x) => code.isDark(y, x)));
}

function env(key) {
  return process.env[key]?.trim().replace(/\\n/g, "\n") || "";
}
export function walletAvailability() {
  return {
    apple: [
      "APPLE_PASS_TYPE_ID",
      "APPLE_TEAM_ID",
      "APPLE_PASS_WWDR_PEM",
      "APPLE_PASS_CERT_PEM",
      "APPLE_PASS_KEY_PEM",
    ].every((k) => !!env(k)),
    google: ["GOOGLE_WALLET_CLASS_ID", "GOOGLE_WALLET_CLIENT_EMAIL", "GOOGLE_WALLET_PRIVATE_KEY"].every(
      (k) => !!env(k),
    ),
  };
}
function publicFile(name) {
  return readFile(new URL(name, import.meta.url));
}
function when(pass) {
  const time = parsePacificDateTime(pass.dateStart);
  return time == null
    ? pass.dateStart
    : new Intl.DateTimeFormat("en-US", {
        dateStyle: "long",
        timeStyle: "short",
        timeZone: "America/Los_Angeles",
      }).format(time);
}
const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });

function drawHolder(page, font, name, color) {
  const words = name.normalize("NFC").trim().split(/\s+/u);
  const width = 310; // one point of ink clearance inside each 24pt margin
  const top = 378;
  const bottom = 332; // the QR quiet zone can reach 329pt
  for (let size = 16; size >= 1; size--) {
    const lines = [];
    let line = "";
    for (const word of words) {
      const joined = line ? line + " " + word : word;
      if (font.widthOfTextAtSize(joined, size) <= width) {
        line = joined;
        continue;
      }
      if (line) lines.push(line);
      line = "";
      // PDF word wrapping cannot split an unbroken surname. Preserve its full text.
      for (const { segment } of graphemes.segment(word)) {
        if (line && font.widthOfTextAtSize(line + segment, size) > width) {
          lines.push(line);
          line = "";
        }
        line += segment;
      }
    }
    if (line) lines.push(line);
    if (!lines.length) return;
    const leading = size + 2;
    const ascent = font.heightAtSize(size, { descender: false });
    const descent = font.heightAtSize(size) - ascent;
    const baselineSpan = (lines.length - 1) * leading;
    if (ascent + baselineSpan + descent > top - bottom || lines.some(text => font.widthOfTextAtSize(text, size) > width)) continue;
    const firstBaseline = lines.length === 1 ? 352 : (top + bottom - ascent + descent + baselineSpan) / 2;
    for (const [index, text] of lines.entries()) {
      page.drawText(text, { x: 25, y: firstBaseline - index * leading, size, font, color });
    }
    return;
  }
}
export async function guestPassPdf(pass) {
  const [{ PDFDocument, rgb }, { default: fontkit }] = await Promise.all([
    import("pdf-lib"),
    import("@pdf-lib/fontkit"),
  ]);
  const doc = await PDFDocument.create();
  doc.setTitle(`${pass.title} · Zay'list guest pass`);
  doc.registerFontkit(fontkit);
  const font = await doc.embedFont(await publicFile("./pass-art/barlow.ttf"), { subset: true });
  const page = doc.addPage([360, 520]);
  page.drawRectangle({ x: 0, y: 0, width: 360, height: 520, color: rgb(...colors.background.pdf) });
  page.drawRectangle({ x: 24, y: 481, width: 312, height: 2, color: rgb(...colors.accent.pdf) });
  const write = (text, y, size) => {
    let actual = size;
    while (actual > 10 && font.widthOfTextAtSize(text, actual) > 312) actual--;
    page.drawText(text.replace(/[\r\n]+/g, " "), {
      x: 24,
      y,
      size: actual,
      font,
      maxWidth: 312,
      lineHeight: actual + 2,
      color: rgb(...colors.white.pdf),
    });
  };
  write("ZAY'LIST   /   GUEST PASS", 493, 13);
  write(pass.title, 453, 24);
  write(pass.venue, 409, 15);
  write(when(pass), 384, 13);
  drawHolder(page, font, pass.holder || "", rgb(...colors.white.pdf));
  const matrix = qrMatrix(pass.token);
  const scale = Math.min(7, 245 / (matrix.length + 8));
  const edge = (matrix.length + 8) * scale;
  const left = (360 - edge) / 2;
  page.drawRectangle({ x: left, y: 84, width: edge, height: edge, color: rgb(...colors.white.pdf) });
  matrix.forEach((row, y) =>
    row.forEach((ink, x) => {
      if (ink)
        page.drawRectangle({
          x: left + (x + 4) * scale,
          y: 84 + (matrix.length + 3 - y) * scale,
          width: scale,
          height: scale,
          color: rgb(...colors.black.pdf),
        });
    }),
  );
  write("Show this code at the door.", 53, 15);
  write(pass.token, 28, 10);
  return Buffer.from(await doc.save());
}
export async function appleGuestPass(pass) {
  const { PKPass } = await import("passkit-generator");
  const images = {};
  for (const file of ["icon.png", "icon@2x.png", "icon@3x.png"])
    images[file] = await publicFile("./pass-art/" + file);
  const pk = new PKPass(
    images,
    {
      wwdr: env("APPLE_PASS_WWDR_PEM"),
      signerCert: env("APPLE_PASS_CERT_PEM"),
      signerKey: env("APPLE_PASS_KEY_PEM"),
      signerKeyPassphrase: env("APPLE_PASS_KEY_PASSPHRASE") || undefined,
    },
    {
      formatVersion: 1,
      passTypeIdentifier: env("APPLE_PASS_TYPE_ID"),
      teamIdentifier: env("APPLE_TEAM_ID"),
      serialNumber: String(pass.entryId),
      organizationName: "Zaylist",
      description: "Zay'list guest pass",
      logoText: "ZAY'LIST",
      backgroundColor: colors.background.css,
      foregroundColor: colors.white.css,
      labelColor: colors.accent.css,
    },
  );
  pk.type = "eventTicket";
  pk.primaryFields.push({ key: "event", label: "EVENT", value: pass.title });
  pk.secondaryFields.push(
    { key: "venue", label: "VENUE", value: pass.venue },
    { key: "when", label: "WHEN", value: when(pass) },
  );
  pk.auxiliaryFields.push({ key: "holder", label: "GUEST", value: pass.holder || "" });
  pk.setBarcodes({
    format: "PKBarcodeFormatQR",
    message: pass.token,
    messageEncoding: "iso-8859-1",
    altText: pass.token,
  });
  return pk.getAsBuffer();
}
export function googleGuestPass(pass) {
  const classId = env("GOOGLE_WALLET_CLASS_ID");
  const issuerId = classId.split(".")[0];
  const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const localized = (value) => ({ defaultValue: { language: "en-US", value } });
  const id = `${issuerId}.guest_${pass.entryId}_${createHash("sha256").update(pass.token).digest("hex").slice(0, 16)}`;
  const claims = {
    iss: env("GOOGLE_WALLET_CLIENT_EMAIL"),
    aud: "google",
    typ: "savetowallet",
    iat: Math.floor(Date.now() / 1000),
    ...(env("SANDBOX_ORIGIN") ? { origins: [env("SANDBOX_ORIGIN")] } : {}),
    payload: {
      genericObjects: [
        {
          id,
          classId,
          state: "ACTIVE",
          cardTitle: localized("Zay'list guest pass"),
          header: localized(pass.title),
          subheader: localized([pass.venue, when(pass)].filter(Boolean).join(" · ")),
          hexBackgroundColor: colors.background.hex,
          textModulesData: [{ id: "holder", header: "GUEST", body: pass.holder || "" }],
          barcode: { type: "QR_CODE", value: pass.token, alternateText: pass.token },
        },
      ],
    },
  };
  const input = `${encode({ alg: "RS256", typ: "JWT" })}.${encode(claims)}`;
  return `https://pay.google.com/gp/v/save/${input}.${sign("RSA-SHA256", Buffer.from(input), env("GOOGLE_WALLET_PRIVATE_KEY")).toString("base64url")}`;
}
