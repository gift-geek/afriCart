const categoryModel = require('../model/categoryModel');

const getAllCategory = async(req,res)=>{
    try{
        const categories = await categoryModel.find()
        if(categories.length === 0){
            return res.status(404).json({message : "No category found"})
        }
        return res.status(200).json({message : "All categories", data : categories})
    }catch(error){
        return res.status(500).json({message : "Error getting categories", error : error.message})
    }
};
const getOneCategory = async(req,res)=> {
    try{
        const {id} = req.params
        const category = await categoryModel.findById(id);
        if(!category){
            return res.status(404).json({message : "No category found"})
        }
        return res.status(200).json({data : category})
    }catch(error){
        return res.status(500).json({message : "Error getting category", error : error.message})
    }
};
const createCategory = async(req,res)=> {
    try{
        const {name,color,icon} = req.body;
        const image = req.file ? req.file.path : '';
        const category = await categoryModel.create({name,color,icon,image});
        return res.status(201).json({message : "Category created", data : category})
    }catch(error){
        return res.status(500).json({message : "Error creating category", error : error.message})
    }
};
const updateCategory = async(req,res)=> {
    try{
        const {id} = req.params
        const {name,color,icon} = req.body;
        const image = req.file ? req.file.path : undefined;
        const category = await categoryModel.findByIdAndUpdate(id,{name,color,icon,image});
        if(!category){
            return res.status(404).json({message : "No category found"})
        }
        return res.status(200).json({message : "Category updated", data : category})
    }catch(error){
        return res.status(500).json({message : "Error updating category", error : error.message})
    }
};
const deleteCategory = async(req,res)=> {
    try{
        const {id} = req.params
        const category = await categoryModel.findByIdAndDelete(id);
        if(!category){
            return res.status(404).json({message : "No category found"})
        }
        return res.status(200).json({message : "category deleted"})
    }catch(error){
        return res.status(500).json({message : "Error deleting category", error : error.message})
    }
};
module.exports = {
    getAllCategory,
    getOneCategory,
    createCategory,
    updateCategory,
    deleteCategory,
}