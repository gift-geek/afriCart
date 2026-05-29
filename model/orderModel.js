const mongoose = require('mongoose');

const ordersSchema = new mongoose.Schema({
    orderItems : [{
        type : mongoose.Schema.ObjectId,
        ref : 'OrderItem',
        required : true
    }],
    shippingAddress1 : {
        type : String,
        required : true
    },
    shippingAddress2 : {
        type : String,
    },
    city : {
        type : String,
        required : true
    },
    zip : {
        type : String,
    },
    country : {
        type : String,
        required : true
    },
    phone : {
        type : Number,
        required : true
    },
    status : {
        type : String,
        default : 'Pending'
    },
    totalpPice : {
        type : Number,
    },
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User'
    },
    dateOrdered : {
        type : String,
        default : Date.now
    }
});

const orderModel = mongoose.model('Orders', ordersSchema)

module.exports = orderModel