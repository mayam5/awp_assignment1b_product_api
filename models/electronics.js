const Product = require('./product');

class Electronics extends Product {
  constructor(name, price, brand) {
    super(name, price);
    this.brand = brand;
  }
}

module.exports = Electronics;