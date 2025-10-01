const { Router } = require('express');
const { registerStore, searchStores } = require('../controllers/storeController');

const router = Router();

router.post('/register', registerStore);
router.get('/search', searchStores);

module.exports = router; 