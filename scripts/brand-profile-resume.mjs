import { readFile, writeFile } from "node:fs/promises";
import { PDFDocument } from "pdf-lib";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  throw new Error("Usage: node scripts/brand-profile-resume.mjs <source.pdf> <output.pdf>");
}

const pdf = await PDFDocument.load(await readFile(inputPath));
const logo = await pdf.embedPng(await readFile("public/brand/luna1-logo-horizontal.png"));
const scale = Math.min(78 / logo.width, 18 / logo.height);
pdf.getPages()[0].drawImage(logo, {
  x: 53,
  y: 15,
  width: logo.width * scale,
  height: logo.height * scale,
});
await writeFile(outputPath, await pdf.save());
