const { Router } = require('express');
const prescriptionRoutes = require('./prescriptionRoutes');
const storeRoutes = require('./storeRoutes');

const router = Router();

router.use('/upload-prescription', prescriptionRoutes);
// Support both /store/register and /stores/search per spec
router.use('/store', storeRoutes);
router.use('/stores', storeRoutes);

module.exports = router; 