const authMiddleware = require('../middleware/authMiddleware');
const isAdmin = require('../middleware/isAdmin')
const express = require('express');
const userRouter = express.Router();
const {
    registerUser,
    getAllUsers,
    getOneUser,
    deleteUser,
    login,
    updateUserProfile,
    updateAdminProfile,
    getUserByEmail
}= require("../controller/userController");

userRouter.post("/registerUser",registerUser);
userRouter.get("/getAllUsers", authMiddleware, isAdmin, getAllUsers);
userRouter.get("/getOneUser/:id",getOneUser);
userRouter.get("/getUserByEmail/:email",getUserByEmail);
userRouter.delete("/deleteUser/:id",deleteUser);
userRouter.post("/login",login);
userRouter.patch("/updateUserProfile/:id",authMiddleware,updateUserProfile);
userRouter.patch("/updateAdminProfile/:id",authMiddleware,isAdmin,updateAdminProfile);
module.exports = userRouter