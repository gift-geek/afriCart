const authMiddleware = require('../middleware/authMiddleware');
const isAdmin = require('../middleware/isAdmin');
const express = require ('express');
const categoryRouter = express.Router();
const {upload} = require('../config/cloudinary')
const {
    getAllCategory,
    getOneCategory,
    createCategory,
    updateCategory,
    deleteCategory,
} = require("../controller/categoryController");

categoryRouter.get("/getAllCategory",getAllCategory);
categoryRouter.get("/getOneCategory/:id",getOneCategory);
categoryRouter.post("/createCategory",authMiddleware,isAdmin,upload.single('image'), createCategory);
categoryRouter.patch("/updateCategory/:id",authMiddleware,isAdmin,upload.single('image'),updateCategory);
categoryRouter.delete("/deletecategory/:id",authMiddleware, isAdmin,deleteCategory);

module.exports = categoryRouter;