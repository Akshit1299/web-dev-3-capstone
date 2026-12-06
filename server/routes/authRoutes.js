const router = require('express').Router();
const controller = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', controller.register);
router.post('/login', controller.login);
router.post('/forgot-password', controller.forgotPassword);
router.post('/reset-password/:token', controller.resetPassword);
router.get('/me', protect, controller.me);
router.post('/logout', protect, controller.logout);
router.put('/change-password', protect, controller.changePassword);

module.exports = router;
