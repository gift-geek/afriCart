const express = require ('express');
const orderItemRouter = express.Router();
const{
    createOrderItem,
    getOrderItem
}=require('../controller/orderItemsController')

orderItemRouter.post("/createOrderItem",createOrderItem);
orderItemRouter.get("/getOrderItem/:id",getOrderItem);

module.exports = orderItemRouter