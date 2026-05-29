const productModel = require("../model/productModel");
const{cloudinary} = require('../config/cloudinary')

const getAllProduct = async(req,res)=>{
    try{
        const product = await productModel.find().populate('category');
        if(product.length === 0){
            return res.status(404).json({message : "No products found"})
        }
        return res.status(200).json({message : "All products", data : product})
    }catch(error){
        return res.status(500).json({message : "Error getting all products", error : error.message})
    }
};
const getOneProduct = async(req,res)=>{
    try{
        const {id} = req.params
        const product = await productModel.findById(id).populate('category');
        if(!product){
            return res.status(404).json({message : "Product not found"})
        }
        return res.status(200).json({data : product})
    }catch(error){
        return res.status(500).json({message : "Error getting post", error : error.message})
    }
};
const createProduct = async(req,res)=>{
    try{
        const {name,description,richDescription,brand,price,category,countInStock,rating,isFeatured} = req.body
        const image = req.files && req.files['image']
        ? req.files['image'][0].path
        : '';
        const images = req.files && req.files['images']
        ? req.files['images'].map(file => file.path)
        : [];
        const product = await productModel.create({name,description,richDescription,image,images,brand,price,category,countInStock,rating,isFeatured});
        return res.status(201).json({message : "Post created", data : product})
    }catch(error){
        return res.status(500).json({message : "Error creating product", error : error.message})
    }
};
const updateProduct = async(req,res)=>{
    try{
        const {id} = req.params
        const {name,description,richDescription,brand,price,category,countInStock,rating,isFeatured} = req.body
        const image = req.files && req.files['image']
        ? req.files['image'][0].path
        : undefined;
        const images = req.files && req.files['images']
        ? req.files['images'].map(file => file.path)
        : undefined;
        const product = await productModel.findByIdAndUpdate(id,
            {
                name,
                description,
                richDescription,
                ...(image && {image}),
                ...(images && {images}),
                brand,
                price,
                category,
                countInStock,
                rating,
                isFeatured
            },
            {new : true})
        if(!product){
            return res.status(404).json({message : "Product not found"})
        }
        return res.status(200).json({message : "Product updated", data : product})
    }catch(error){
        return res.status(500).json({message : "Error updating product", error : error.message})
    }
};
const deleteProduct = async(req,res)=>{
    try{
        const {id} = req.params
        const product = await productModel.findByIdAndDelete(id);
        if(!product){
            return res.status(404).json({message : "Product not found"})
        }
        if(product.image){
            const imageName = product.image.split('/').pop().split('.')[0];
            await cloudinary.uploader.destroy(`afriCart/${imageName}`);
        }
        if(product.images && product.images.length > 0){
            await Promise.all(
                product.images.map(async(image)=>{
                    const imageName = image.split('/').pop().split('.')[0];
                    await cloudinary.uploader.destroy(`afriCart/${imageName}`);
                })
            );
        }
        await productModel.findByIdAndDelete(id);
        return res.status(200).json({message : "Product deleted"})
    }catch(error){
        return res.status(500).json({message : "Error deleting product", error : error.message})
    }
};
const getFeaturedProducts = async(req,res)=>{
    try{
        const product = await productModel.find({isFeatured : true}).populate('category');
        if(product.length === 0){
            return res.status(404).json({message : "No featured products found"})
        }
        return res.status(200).json({message : "Featured products", data : product})
    }catch(error){
        return res.status(500).json({message : "Error getting featured products", error :error.message})
    }
};
const getProductCount = async(req,res)=>{
    try{
        const count = await productModel.countDocuments();
        return res.status(200).json({message : "Product count", count:count})
    }catch(error){
        return res.status(500).json({message : "Error getting product count", error : error.message})
    }
};
const searchName = async(req,res)=>{
    try{
        const {name} = req.params;
        const names = await productModel.find({
            name :{$regex : name, $options : "i"}
        }).populate('category');
        if (names.length ===0){
            return res.status(404).json({message : "No name found"})
        }
        return res.status(200).json({data : names})
    }catch(error){
        return res.status(500).json({message : "Error searching name", error : error.message})
    }
};
const searchCategory = async(req,res)=>{
    try{
        const {category} = req.params;
        const categories = await productModel.find().populate({
            path : 'category',
            match :{name : {$regex : category, $options : "i"} }
        });
        const filtered = categories.filter(p => p.category !==null);
        if (categories.length === 0){
            return res.status(404).json({message : "No product found in this category"})
        }
        return res.status(200).json({data : categories})
    }catch(error){
        return res.status(500).json({message : "Error searching category", error : error.message})
    }
};
const searchBrand = async(req,res)=>{
    try{
        const {brand} = req.params;
        const brands = await productModel.find({
            brand : {$regex : brand, $options : "i"}
        }).populate('category')
        if (brands.length === 0){
            return res.status(404).json({message : "No brand found in this category"})
        }
        return res.status(200).json({data : brands})
    }catch(error){
        return res.status(500).json({message : "Error searching for brand", error : error.message})
    }
};
const searchDescription = async(req,res)=>{
    try{
        const {description} = req.params;
        const descriptions = await productModel.find({
            description : {$regex : description, $options : "i"}
        }).populate('category')
        if (descriptions.length === 0){
            return res.status(404).json({message : "No description found"})
        }
        return res.status(200).json({data : descriptions})
    }catch(error){
        return res.status(500).json({message : "Error searching for description", error : error.message})
    }
}

module.exports = {
    getAllProduct,
    getOneProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    searchName,
    searchCategory,
    searchBrand,
    searchDescription,
    getFeaturedProducts,
    getProductCount
}