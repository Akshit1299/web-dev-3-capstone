const router = require('express').Router();
const controller = require('../controllers/reviewController');
const { protect, allow } = require('../middleware/auth');
const validateId = require('../middleware/validateId');

router.param('id', validateId);
router.use(protect);

router.get('/', controller.list);
router.post('/', allow('traveller'), controller.create);
router.put('/:id', allow('traveller'), controller.update);
router.delete('/:id', allow('traveller', 'admin'), controller.remove);

module.exports = router;
