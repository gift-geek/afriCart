const mongoose = require('mongoose');
const orderModel = require('../model/orderModel');
const orderItemsModel = require('../model/orderItemsModel')
const productModel = require('../model/productModel')

const createOrder = async(req,res)=>{
    try{
        const {orderItems,shippingAddress1,shippingAddress2,city,zip,country,phone} = req.body;
        const orderItemIds = await Promise.all(
            orderItems.map(async(item)=>{
                const newOrderItem = await orderItemsModel.create({
                    product: item.product,
                    quantity: item.quantity
                });
                return newOrderItem._id;
            })
        );
        const orderItemsPrice = await Promise.all(
            orderItemIds.map(async(orderItemId)=>{
                const orderItem = await orderItemsModel
                .findById(orderItemId)
                .populate('product');
                return orderItem.product.price * orderItem.quantity;
            })
        );
        const totalPrice = orderItemsPrice.reduce((a,b)=>a+b,0);
        const order = await orderModel.create({
            orderItems: orderItemIds,
            shippingAddress1,
            shippingAddress2,
            city,
            zip,
            country,
            phone,
            totalPrice,
            user: req.user.userId,
            status: 'Pending'
        });
        return res.status(201).json({message: "Order created", data: order});
    }catch(error){
        return res.status(500).json({message : "Error creating order", error : error.message})
    }
};
const getAllOrder = async(req,res)=>{
    try{
        console.log('Starting getAllOrder...');
        const order = await orderModel.find()
        console.log('Orders found:',order.length);
        const populated = await orderModel.find()
        .populate('user')
        .populate({
            path: 'orderItems',
            populate: {
                path: 'product',
                populate: {
                    path: 'category'
                }
            }
        });
        console.log('Populated successfully')
        if(order.length===0){
            return res.status(404).json({message : "No orders found"})
        }
        return res.status(200).json({message : "All orders", data : order})
    }catch(error){
        return res.status(500).json({message : "Error getting all orders", error : error.message})
    }
};
const getOneOrder = async(req,res)=>{
    try{
        const{id} = req.params;
        const order = await orderModel.findById(id)
        const populated = await orderModel.find()
        .populate('user')
        .populate({
            path: 'orderItems',
            populate: {
                path: 'product',
                populate:{
                    path: 'category'
                }
            }
        });
        if(!order){
            return res.status(404).json({message : "Order not found"})
        }
        return res.status(200).json({data : order})
    }catch(error){
        return res.status(500).json({message:"Error getting order", error: error.message})
    }
};
const updateOrder = async(req,res)=>{
    try{
        const{id} = req.params;
        const{status} = req.body;
        const order = await orderModel.findByIdAndUpdate(
            id,
        {status },
        {new:true}
    )
        if(!order){
            return res.status(404).json({message : "Order not found"})
        }
        return res.status(200).json({message : "Order updated", data : order})
    }catch(error){
        return res.status(500).json({message : "Error updating order", error : error.message})
    }
};
const deleteOrder = async(req,res)=>{
    try{
        const {id} = req.params;
        const order = await orderModel.findByIdAndDelete(id)
        if(!order){
            return res.status(404).json({message : "Order not found"})
        }
        return res.status(200).json({message : "Order deleted"})
    }catch(error){
        return res.status(500).json({message : "Error deleting order", error : error.message})
    }
};
const getUsersOrder = async(req,res)=>{
    try{
        const{id} = req.params;
        const order = await orderModel.find({user: id})
        .populate('user')
        .populate({
            path: 'orderItems',
            populate: {
                path: 'product',
                populate: {
                    path: 'category'
                }
            }
        });
        if(!order){
            return res.status(404).json({message : "No orders found for this user"})
        }
        return res.status(200).json({messahe : "Users order",data : order})
    }catch(error){
        return res.status(500).json({message : "Error getting users order", error : error.message})
    }
};
const getPendingOrders = async(req,res)=>{
    try{
        const order = await orderModel.find({
            user : req.user.userId,
            status : 'Pending'
        }).populate ({
        path: 'orderItems',
        populate : {
            path: 'product'
            }
        });
        return res.status(200).json({message : "Pending orders", data : order})
    }catch(error){
        return res.status(500).json({message : "Error getting pending orders", error : error.message })
    }
};
const getTotalSales = async(req,res)=>{
    try{
        const totalSales = await orderModel.aggregate([
            {$group : {_id:null, total:{$sum: '$totalPrice'}}}
        ]);
        if(!totalSales){
            return res.status(404).json({message : "No sales found"})
        }
        return res.status(200).json({message : "Total sales", totalSales: totalSales.pop().total})
    }catch(error){
        return res.status(500).json({message : "Error getting sales",error : error.message})
    }
};

module.exports = {
    createOrder,
    getAllOrder,
    getOneOrder,
    updateOrder,
    deleteOrder,
    getUsersOrder,
    getPendingOrders,
    getTotalSales,
}