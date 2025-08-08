const express = require('express');
const app = express();

require('dotenv').config();
const itemsRoutes = require('./routes/product_route.js');
const categoryRoutes = require('./routes/category_route.js');

app.use(express.json());
app.use('/api/products', itemsRoutes);
app.use('/api/categories', categoryRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});