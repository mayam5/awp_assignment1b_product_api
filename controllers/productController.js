const Electronics = require('../models/electronics');
const products = require('../data/productData');

// Add product
exports.addProduct = (req, res) => {
  const { name, price, brand } = req.body;

  const newProduct = new Electronics(name, price, brand);
  products.push(newProduct);

  res.json({
    message: "Product added successfully",
    data: newProduct
  });
};

// Get all products
exports.getProducts = (req, res) => {
  res.json(products);
};

// Get single product
exports.getProductByName = (req, res) => {
  const name = req.params.name;

  const product = products.find(p => p.name === name);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
};

// Delete product
exports.deleteProduct = (req, res) => {
  const name = req.params.name;

  const index = products.findIndex(p => p.name === name);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products.splice(index, 1);

  res.json({ message: "Product deleted successfully" });
};