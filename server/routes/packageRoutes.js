const router = require('express').Router();
const controller = require('../controllers/packageController');
const { protect, optionalAuth, allow } = require('../middleware/auth');
const validateId = require('../middleware/validateId');

router.param('id', validateId);

router.get('/', controller.list);
router.get('/manage', protect, allow('admin', 'partner'), controller.listMine);
router.get('/:id', optionalAuth, controller.getOne);
router.get('/:id/availability', controller.availability);
router.post('/', protect, allow('admin', 'partner'), controller.create);
router.put('/:id', protect, allow('admin', 'partner'), controller.update);
router.delete('/:id', protect, allow('admin', 'partner'), controller.remove);

module.exports = router;
