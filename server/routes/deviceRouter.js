const Router = require('express');
const deviceController = require('../controllers/deviceController');
const router = new Router();

router.post('/create', deviceController.create);
router.get('/getAll', deviceController.getAll);
router.get('/:id', deviceController.getOne);

module.exports = router;