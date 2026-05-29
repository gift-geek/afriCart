const {upload} = require('../config/cloudinary');
const authMiddleware = require('../middleware/authMiddleware');
const isAdmin = require('../middleware/isAdmin')
const express = require('express');
const productRouter = express.Router();
const {
    getAllProduct,
    getOneProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    getFeaturedProducts,
    getProductCount,
    searchName,
    searchCategory,
    searchBrand,
    searchDescription
}=  require("../controller/productController")

productRouter.get("/getAllProduct",getAllProduct);
productRouter.get("/getOneProduct/:id",getOneProduct);
productRouter.post(
    "/createProduct",
    authMiddleware,
    isAdmin,
    upload.fields([
    {name: 'image', maxCount : 1},
    {name : 'images', maxCount : 10}
]), createProduct);
productRouter.patch(
    "/updateProduct/:id",
    authMiddleware,
    isAdmin,
    upload.fields([
    {name : 'image', maxCount : 1},
    {name : 'images', maxCount: 10}
]),updateProduct);
productRouter.delete("/deleteProduct/:id",authMiddleware, isAdmin,deleteProduct);
productRouter.get("/searchname/:name",searchName);
productRouter.get("/searchCategory/:category",searchCategory);
productRouter.get("/searchBrand/:brand",searchBrand);
productRouter.get("/searchDescription/:description",searchDescription)
productRouter.get("/getFeaturedProducts",getFeaturedProducts);
productRouter.get("/getProductCount",getProductCount);

module.exports = productRouter