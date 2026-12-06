const router = require('express').Router();
const controller = require('../controllers/dashboardController');
const { protect, allow } = require('../middleware/auth');

router.use(protect);

router.get('/traveller', allow('traveller'), controller.traveller);
router.get('/partner', allow('partner'), controller.partner);
router.get('/admin', allow('admin'), controller.admin);

module.exports = router;
