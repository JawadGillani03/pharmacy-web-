const Tesseract = require('tesseract.js');
const pdfParse = require('pdf-parse');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function extractTextFromImage(filePath) {
  // Preprocess image for better OCR: grayscale and increase contrast
  const preprocessedPath = `${filePath}.preprocessed.png`;
  await sharp(filePath)
    .grayscale()
    .normalize()
    .toFormat('png')
    .toFile(preprocessedPath);

  const { data } = await Tesseract.recognize(preprocessedPath, 'eng', {
    tessedit_char_whitelist: undefined,
    logger: () => {},
  });

  try { fs.unlinkSync(preprocessedPath); } catch (_) {}
  return data.text || '';
}

async function extractTextFromPdf(filePath) {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  // If pdf has images only, pdf-parse may return little text; fallback could rasterize pages (omitted for brevity)
  return data.text || '';
}

async function extractText(filePath, mimetype) {
  const ext = path.extname(filePath).toLowerCase();
  if (mimetype === 'application/pdf' || ext === '.pdf') {
    return await extractTextFromPdf(filePath);
  }
  return await extractTextFromImage(filePath);
}

module.exports = { extractText }; 