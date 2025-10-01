const Prescription = require('../models/Prescription');
const Store = require('../models/Store');
const { extractText } = require('../services/ocrService');
const { extractItemsFromText } = require('../services/nlpService');

async function uploadPrescription(req, res) {
  if (!req.file) {
    return res.status(400).json({ message: 'File is required' });
  }
  const { originalname, filename, mimetype, size, path: filePath } = req.file;

  const extractedText = await extractText(filePath, mimetype);
  const extractedItems = extractItemsFromText(extractedText);

  const doc = await Prescription.create({
    originalFilename: originalname,
    storedFilename: filename,
    mimetype,
    size,
    extractedText,
    extractedItems,
  });

  // Find stores that have at least one of the medicines
  const names = extractedItems.map(i => i.name);
  const stores = await Store.find({ 'medicines.name': { $in: names } }).lean();

  // Basic availability scoring
  const results = stores.map(store => {
    const availability = [];
    for (const item of extractedItems) {
      const found = store.medicines.find(m => m.name.toLowerCase() === item.name);
      if (found) {
        availability.push({ item, available: true, quantity: found.quantity, price: found.price });
      } else {
        availability.push({ item, available: false });
      }
    }
    return { storeId: store._id, name: store.name, address: store.address, phone: store.phone, email: store.email, availability };
  });

  res.status(201).json({ prescriptionId: doc._id, extractedItems, results });
}

module.exports = { uploadPrescription }; 