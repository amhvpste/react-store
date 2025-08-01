const ApiError = require('../error/ApiError.js');
class userController {
  async registration(req, res) {
    const { email, password } = req.body;
    // Логіка реєстрації користувача
    res.json({ message: 'Користувач зареєстрований', email });
  }

  async login(req, res) {
    const { email, password } = req.body;
    // Логіка входу користувача
    res.json({ message: 'Користувач увійшов', email });
  }

async auth(req, res, next) {
  const { id } = req.user;
  if (!id) {
    return next(ApiError.UnauthorizedError('Користувач не автентифікований'));
  }
  res.json({ message: 'Перевірка автентифікації пройшла успішно' });
}

}

module.exports = new userController();