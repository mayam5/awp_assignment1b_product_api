const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.post('/products', productController.addProduct);
router.get('/products', productController.getProducts);
router.get('/products/:name', productController.getProductByName);
router.delete('/products/:name', productController.deleteProduct);

module.exports = router;