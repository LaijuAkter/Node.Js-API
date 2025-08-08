const db = require('../db_config.js');

// Get all items
exports.all = async () => {
  return await db.query('SELECT * FROM core_products');
};

// Get item by ID
exports.find = (id) => {
  return db.query('SELECT * FROM core_products WHERE id = ?', [id]);
};

// Create new item
exports.save = (name, quantity) => {
  return db.query('INSERT INTO items (name, quantity) VALUES (?, ?)', [name, quantity]);
};

// Update item
exports.update = (id, name, quantity) => {
  return db.query('UPDATE items SET name = ?, quantity = ? WHERE id = ?', [name, quantity, id]);
};

// Delete item
exports.delete = (id) => {
  return db.query('DELETE FROM items WHERE id = ?', [id]);
};