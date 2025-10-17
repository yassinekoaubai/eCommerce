const { Router } = require('express');
const { createOrder, getOneOrder, getAllOrder, updateOrder, deleteOrder } = require('../controllers/orderController');

const orderRouter = Router();

// create an order
orderRouter.post('/:id/:productId/:quantite', createOrder);

// get an order
orderRouter.get('/:id', getOneOrder);

// get all orders
orderRouter.get('/', getAllOrder);

// update order
orderRouter.put('/:id/:quantite', updateOrder);

// delete order 
orderRouter.delete('/:id', deleteOrder)


module.exports = { orderRouter };