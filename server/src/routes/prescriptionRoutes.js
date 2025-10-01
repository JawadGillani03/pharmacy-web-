const { Router } = require('express');
const { upload } = require('../middleware/upload');
const { uploadPrescription } = require('../controllers/prescriptionController');

const router = Router();

router.post('/', upload.single('file'), uploadPrescription);

module.exports = router; 