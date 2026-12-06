const router = require('express').Router();
const controller = require('../controllers/profileController');
const { protect, allow } = require('../middleware/auth');
const validateId = require('../middleware/validateId');

router.param('destinationId', validateId);
router.param('travellerId', validateId);
router.use(protect);

router.put('/', controller.updateProfile);
router.post('/travellers', allow('traveller'), controller.addTraveller);
router.delete('/travellers/:travellerId', allow('traveller'), controller.removeTraveller);
router.get('/saved', allow('traveller'), controller.getSaved);
router.post('/saved/:destinationId', allow('traveller'), controller.saveDestination);
router.delete('/saved/:destinationId', allow('traveller'), controller.unsaveDestination);

module.exports = router;
