const Router = require('express');
const typeController = require('../controllers/typeController');
const router = new Router();

router.post('/create', typeController.create);
router.get('/getAll', typeController.getAll);

module.exports = router;