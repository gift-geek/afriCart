const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    description : {
        type : String,
    },
    richDescription : {
        type : String,
    },
    image : {
        type : String,
    },
    images : [{
        type : String,
    }],
    brand : {
        type : String,
    },
    price : {
        type : Number,
        default : 0
    },
    category : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Category',
        required : true
    },
    countInStock : {
        type : Number,
        required : true
    },
    rating : {
        type : Number,
        default : 0
    },
    isFeatured : {
        type : Boolean,
        default : false
    },
    dateCreated : {
        type : Date,
        default : Date.now
    }
});

const productsModel = mongoose.model('Product', productSchema)

module.exports = productsModel