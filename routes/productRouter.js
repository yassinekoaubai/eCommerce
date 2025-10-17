const { Router } =  require('express');
const { createProduct, getAllProducts, getOneProduct, updateOneProduct, deleteProduct } =  require('../controllers/productController');

const productRouter = Router();

// create a product
productRouter.post('/', createProduct);

// get all products
productRouter.get('/', getAllProducts);

// get product by id
productRouter.get('/:id', getOneProduct);

// update a product 
productRouter.put('/:id', updateOneProduct);

// delete a product 
productRouter.delete('/:id', deleteProduct);



module.exports = { productRouter }