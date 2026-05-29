const orderItemsModel = require('../model/orderItemsModel');
const productModel = require("../model/productModel")

const createOrderItem = async(req,res)=>{
    try{
        const {product,quantity} = req.body;
        const order = await orderItemsModel.create({product,quantity});
        return res.status(201).json({data : order})
    }catch(error){
        return res.status(500).json({message : "Error creating order items", error : error.message})
    }
};

const getOrderItem = async(req,res)=>{
    try{
        const{id} = req.params;
        const order = await orderItemsModel.findById(id).populate('product')
        if(!order){
            return res.status(404).json({message : "No order found"})
        }
        return res.status(200).json({message : "All orders", data : order})
    }catch(error){
        return res.status(500).json({message : "Error creating order items", error : error.message})
    }
};

module.exports = {
    createOrderItem,
    getOrderItem
}