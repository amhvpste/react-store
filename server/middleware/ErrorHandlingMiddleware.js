const ApiError = require('../error/ApiError.js');

module.exports = function (err, req, res, next) {
    console.error(err); // Логування помилки на сервері консолі
    if (err instanceof ApiError) {
        return res.status(err.status).json({ message: err.message });
    }
    return res.status(500).json({ message: 'Невідома помилка' });
}
