import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, decodePDFRawStream } from "pdf-lib";
import { guestPassPdf } from "../server/guestPass.js";

const pass = {title:"Performance",venue:"Venue",dateStart:"2099-01-01T21:00",token:"a".repeat(32)};
const font = fontkit.create(await readFile(new URL("../server/pass-art/barlow.ttf", import.meta.url)));

async function holderLines(holder) {
  const pdf = await PDFDocument.load(await guestPassPdf({...pass,holder}));
  const page = pdf.getPages()[0];
  const streams = page.node.Contents().asArray().map(ref =>
    Buffer.from(decodePDFRawStream(pdf.context.lookup(ref)).decode()).toString("ascii")
  ).join("\n");
  const lines=[];
  for (const segment of streams.matchAll(/\bBT\b([\s\S]*?)\bET\b/g)) {
    const block=segment[1];
    const matrix=block.match(/1 0 0 1 ([-.\d]+) ([-.\d]+) Tm/);
    if (!matrix) continue;
    const x=Number(matrix[1]),y=Number(matrix[2]);
    // PDF coordinates start in the lower left. The adjacent date baseline is 384.
    if (y<=329 || y>=384) continue;
    const size=Number(block.match(/([.\d]+) Tf/)[1]);
    const glyphs=[...block.matchAll(/<([\da-f]+)> Tj/gi)].reduce((count,part)=>count+part[1].length/4,0);
    lines.push({x,y,size,glyphs});
  }
  return lines;
}

test("80-character unbroken comp names fit the PDF text area and clear the QR quiet zone",async ()=>{
  for (const character of ["W","Æ"]) {
    const lines=await holderLines(character.repeat(80));
    assert.ok(lines.length>1);
    assert.equal(lines.reduce((total,line)=>total+line.glyphs,0),80);
    for (const line of lines) {
      const run=font.layout(character.repeat(line.glyphs));
      const advance=run.positions.reduce((sum,glyph)=>sum+glyph.xAdvance,0)*line.size/font.unitsPerEm;
      assert.ok(line.size>=10);
      assert.ok(line.x>=24 && line.x+advance<=336);
      assert.ok(line.y+font.descent*line.size/font.unitsPerEm>329);
      assert.ok(line.y+font.ascent*line.size/font.unitsPerEm<384);
    }
  }
});

test("short extended-Latin and Vietnamese names keep the original 16-point single-line treatment",async ()=>{
  const name="Łukasz Nguyễn";
  assert.ok([...name].every(c=>font.hasGlyphForCodePoint(c.codePointAt(0))));
  const lines=await holderLines(name);
  assert.equal(lines.length,1);
  assert.equal(lines[0].size,16);
  assert.equal(lines[0].y,352);
});
