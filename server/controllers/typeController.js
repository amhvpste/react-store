class userTypeController {
  async create(req, res) {
    const { name } = req.body;
    // Логіка створення типу
    res.json({ message: 'Тип створено', name });
  }
  async getAll(req, res) {
    // Логіка отримання всіх типів
    res.json({ message: 'Список типів отримано' });
  }
}

  module.exports = new userTypeController();