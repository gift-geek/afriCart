const mongoose = require ('mongoose');

const orderItemSchema = new mongoose.Schema({
    product : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Product',
        required : true
    },
    quantity : {
        type : Number,
        required : true
    }
});

const orderItems = mongoose.model('OrderItem', orderItemSchema)

module.exports = orderItems