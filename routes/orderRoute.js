const authMiddleware = require('../middleware/authMiddleware');
const isAdmin = require('../middleware/isAdmin');
const express = require ('express');
const orderRouter = express.Router()
const {
    createOrder,
    getAllOrder,
    getOneOrder,
    updateOrder,
    deleteOrder,
    getUsersOrder,
    getPendingOrders,
    getTotalSales
} = require("../controller/orderController")

orderRouter.post("/createOrder",authMiddleware,createOrder);
orderRouter.get("/getAllOrder",authMiddleware,isAdmin,getAllOrder);
orderRouter.get("/getOneOrder/:id",authMiddleware, getOneOrder);
orderRouter.patch("/updateOrder/:id",authMiddleware,isAdmin,updateOrder);
orderRouter.delete("/deleteOrder/:id",authMiddleware,isAdmin,deleteOrder);
orderRouter.get("/getUsersOrder/:id",authMiddleware,getUsersOrder);
orderRouter.get("/getPendingOrder",authMiddleware,getPendingOrders);
orderRouter.get("/getTotalSales",authMiddleware,isAdmin,getTotalSales)

module.exports = orderRouter