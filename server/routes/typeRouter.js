const Router = require('express');
const router = new Router();
router.post('/', (req, res) => {
  res.json({ message: 'POST запит успішний!' });
});

router.get('/', (req, res) => {
  res.json({ message: 'GET запит — список пристроїв' });
});
module.exports = router;