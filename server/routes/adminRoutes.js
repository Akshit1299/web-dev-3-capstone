const router = require('express').Router();
const controller = require('../controllers/adminController');
const { protect, allow } = require('../middleware/auth');
const validateId = require('../middleware/validateId');

router.param('id', validateId);
router.use(protect, allow('admin'));

router.get('/users', controller.listUsers);
router.patch('/users/:id', controller.updateUser);

module.exports = router;
