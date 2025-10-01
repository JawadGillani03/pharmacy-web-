const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    dosage: { type: String, trim: true },
    quantity: { type: Number, default: 0 },
    price: { type: Number, default: 0 },
  },
  { _id: false }
);

const StoreSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
    medicines: { type: [MedicineSchema], default: [] },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: undefined }, // [lng, lat]
    },
  },
  { timestamps: true }
);

StoreSchema.index({ 'medicines.name': 'text' });
StoreSchema.index({ location: '2dsphere' }, { sparse: true });

module.exports = mongoose.model('Store', StoreSchema); 