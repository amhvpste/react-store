const Router = require('express');
const router = new Router();

const deviceRouter = require('./deviceRouter.js');
const userRouter = require('./userRouter.js');
const typeRouter = require('./typeRouter.js');
const brandRouter = require('./brandRouter.js');

router.use('/user', userRouter);
router.use('/device', deviceRouter);
router.use('/type', typeRouter);
router.use('/brand', brandRouter);

module.exports = router;