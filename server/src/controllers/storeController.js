const Store = require('../models/Store');

async function registerStore(req, res) {
  const { name, address, phone, email, medicines, location } = req.body;
  if (!name || !address) return res.status(400).json({ message: 'name and address are required' });

  const normalizedMeds = Array.isArray(medicines) ? medicines.map(m => ({
    name: String(m.name || '').toLowerCase().trim(),
    dosage: m.dosage ? String(m.dosage).trim() : '',
    quantity: Number(m.quantity || 0),
    price: Number(m.price || 0),
  })) : [];

  const store = await Store.create({
    name,
    address,
    phone: phone || '',
    email: email || '',
    medicines: normalizedMeds,
    location: location && location.coordinates ? { type: 'Point', coordinates: location.coordinates } : undefined,
  });

  res.status(201).json(store);
}

async function searchStores(req, res) {
  const { medicine } = req.query;
  if (!medicine) return res.status(400).json({ message: 'medicine query is required' });
  const name = String(medicine).toLowerCase().trim();

  const stores = await Store.find({ 'medicines.name': name }).lean();
  const results = stores.map(s => {
    const med = s.medicines.find(m => m.name === name);
    return {
      storeId: s._id,
      name: s.name,
      address: s.address,
      phone: s.phone,
      email: s.email,
      medicine: med ? { name: med.name, dosage: med.dosage, quantity: med.quantity, price: med.price } : null,
    };
  });

  res.json({ count: results.length, results });
}

module.exports = { registerStore, searchStores }; 