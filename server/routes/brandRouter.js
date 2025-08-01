const Router = require('express');
const brandController = require('../controllers/brandController');
const router = new Router();

router.post('/create', brandController.create);
router.get('/getAll', brandController.getAll);

module.exports = router;