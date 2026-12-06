const router = require('express').Router();
const controller = require('../controllers/bookingController');
const { protect, allow } = require('../middleware/auth');
const validateId = require('../middleware/validateId');

router.param('id', validateId);
router.use(protect);

router.get('/', controller.list);
router.post('/', allow('traveller'), controller.create);
router.get('/:id', controller.getOne);
router.post('/:id/pay', allow('traveller'), controller.pay);
router.patch('/:id/cancel', allow('traveller'), controller.cancel);
router.patch('/:id/status', allow('admin', 'partner'), controller.updateStatus);

module.exports = router;
