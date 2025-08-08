const Product = require('../models/product');

// GET all items
exports.all = async (req, res) => { 
  const [rows] = await Product.all();
  res.json(rows);
};

// GET single item
exports.find = async (req, res) => {    
  const [rows] = await Product.find(req.params.id);
  if (rows.length === 0) return res.status(404).json({ message: 'Item not found' });
  res.json(rows[0]);
};

// CREATE item
exports.save = async (req, res) => {
  const { name, offer_price,regular_price,description,photo,manufacturer_id,uom_id,barcode,product_category_id,product_section_id,product_unit_id,product_type_id} = req.body; 
  const [result] = await Product.save(name, offer_price,description);
  res.status(201).json({id: result.insertId});
};

// UPDATE item
exports.update = async (req, res) => {
  const { name, offer_price } = req.body; 
  await Product.update(req.params.id, name, offer_price);
  res.json({ message: 'Item updated' });
};

// DELETE item
exports.delete = async (req, res) => {
 await Product.delete(req.params.id);
  res.json({ message: 'Item deleted' });
};