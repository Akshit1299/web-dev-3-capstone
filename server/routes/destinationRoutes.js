const router = require('express').Router();
const controller = require('../controllers/destinationController');
const { protect, optionalAuth, allow } = require('../middleware/auth');
const validateId = require('../middleware/validateId');

router.param('id', validateId);

router.get('/', optionalAuth, controller.list);
router.get('/:id', controller.getOne);
router.post('/', protect, allow('admin', 'partner'), controller.create);
router.put('/:id', protect, allow('admin', 'partner'), controller.update);
router.delete('/:id', protect, allow('admin', 'partner'), controller.remove);

module.exports = router;
