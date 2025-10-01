const mongoose = require('mongoose');

const ExtractedItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    dosage: { type: String },
  },
  { _id: false }
);

const PrescriptionSchema = new mongoose.Schema(
  {
    originalFilename: { type: String, required: true },
    storedFilename: { type: String, required: true },
    mimetype: { type: String, required: true },
    size: { type: Number, required: true },
    extractedText: { type: String },
    extractedItems: { type: [ExtractedItemSchema], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Prescription', PrescriptionSchema); 