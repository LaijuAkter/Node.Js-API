const db = require('../db_config');

// GET all items
exports.all = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM core_product_categories');
  res.json(rows);
};

// GET single item
exports.find = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM core_products WHERE id = ?', [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ message: 'Item not found' });
  res.json(rows[0]);
};

// CREATE item
exports.save = async (req, res) => {
  const { name, offer_price,regular_price,description,photo,manufacturer_id,uom_id,barcode,product_category_id,product_section_id,product_unit_id,product_type_id} = req.body;

  const [result] = await db.query('INSERT INTO items (name,offer_price,description) VALUES (?,?,?)', [name, offer_price,description]);
 
  res.status(201).json({id: result.insertId});
};

// UPDATE item
exports.update = async (req, res) => {
  const { name, quantity } = req.body;
  await db.query('UPDATE items SET name = ?, quantity = ? WHERE id = ?', [name, quantity, req.params.id]);
  res.json({ message: 'Item updated' });
};

// DELETE item
exports.delete = async (req, res) => {
  await db.query('DELETE FROM items WHERE id = ?', [req.params.id]);
  res.json({ message: 'Item deleted' });
};