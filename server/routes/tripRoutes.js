const router = require('express').Router();
const controller = require('../controllers/tripController');
const { protect, allow } = require('../middleware/auth');
const validateId = require('../middleware/validateId');

router.param('id', validateId);
router.param('itemId', validateId);
router.use(protect, allow('traveller'));

router.get('/', controller.list);
router.post('/', controller.create);
router.get('/:id', controller.getOne);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);
router.post('/:id/items', controller.addItem);
router.put('/:id/reorder', controller.reorder);
router.put('/:id/items/:itemId', controller.updateItem);
router.delete('/:id/items/:itemId', controller.removeItem);

module.exports = router;
