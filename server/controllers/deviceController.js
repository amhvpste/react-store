class deviceController {
  async create(req, res) {
    const { name } = req.body;
    // Логіка створення типу
    res.json({ message: 'Тип створено', name });
  }
  async getAll(req, res) {
    // Логіка отримання всіх типів
    res.json({ message: 'Список типів отримано' });
  }
  async getOne(req, res) {
    const { id } = req.params;
    // Логіка отримання одного типу
    res.json({ message: `Тип з ID ${id} отримано` });
  }
}

  module.exports = new deviceController();