## Pharmacy AI Backend (Node.js + Express + MongoDB)

### Setup
1. Copy `.env.example` to `.env` and set values.
2. Install deps:
```bash
cd server
npm install
```
3. Run dev server:
```bash
npm run dev
```

### API Endpoints
- POST `/api/upload-prescription`
  - multipart/form-data with `file` (image or PDF)
  - Runs OCR (Tesseract) + NLP to extract medicines/dosages
  - Saves `Prescription` and returns JSON with extracted items and store availability
- POST `/api/store/register`
  - JSON body: `{ name, address, phone?, email?, medicines: [{ name, dosage?, quantity?, price? }], location?: { coordinates: [lng, lat] } }`
- GET `/api/stores/search?medicine=name`
  - Returns stores that have the medicine by normalized name

### Models
- `Store`: name, address, contact, medicines array `{ name, dosage, quantity, price }`
- `Prescription`: file metadata, `extractedText`, `extractedItems`

### Frontend Integration
- Upload prescription from React:
```ts
const formData = new FormData();
formData.append('file', file);
const res = await fetch('/api/upload-prescription', { method: 'POST', body: formData });
const data = await res.json();
// data: { prescriptionId, extractedItems, results }
```
- Register store:
```ts
await fetch('/api/store/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
```
- Search stores:
```ts
const res = await fetch(`/api/stores/search?medicine=${encodeURIComponent(name)}`);
```

### Notes
- Tesseract.js performs OCR in-process; for PDFs, text extraction uses `pdf-parse`.
- Medicine name normalization is lowercased; ensure store inventory uses lowercase names.
- Uploaded files are stored under `server/uploads` and served at `/uploads`. 