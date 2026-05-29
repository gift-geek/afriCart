const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require ('../model/userModel');

const registerUser = async(req,res)=>{
    try{
        const {name,email,password,street,apartment,city,zip,country,phone} = req.body
        const passwordHash = bcrypt.hashSync(password, 10);
        const newUser = await userModel.create({name,email: email.toLowerCase(),passwordHash,street,apartment,city,zip,country,phone});
        return res.status(201).json({message : "User registered", data : newUser})
    }catch(error){
        return res.status(500).json({message : "Error Registring user", error : error.message })
    }
};
const getAllUsers = async(req,res)=>{
    try{
        const users = await userModel.find()
        if(users.length === 0){
            return res.status(404).json({message : "Users not found"})
        }
        return res.status(200).json({message : "All users", data : users})
    }catch(error){
        return res.status(500).json({Message : "Error getting users", error : error.message})
    }
};
const getOneUser = async(req,res)=>{
    try{
        const {id} = req.params;
        const user = await userModel.findById(id);
        if(!user){
            return res.status(404).json({message : "No user found"})
        }
        return res.status(200).json({data : user})
    }catch(error){
        return res.status(500).json({message : "Error getting user", error : error.message})
    }
};
const deleteUser = async(req,res)=>{
    try{
        const {id} = req.params;
        const user = await userModel.findByIdAndDelete(id);
        if(!user){
            return res.status(404).json({message : "User not found"})
        }
        return res.status(200).json({message : "User deleted"})
    }catch(error){
        return res.status(500).json({message : "Error deleting user", error : error.message})
    }
};
const login = async(req,res)=>{
    try{
        console.log('JWT Secret:',process.env.JWT_SECRET);
        const {email, password} = req.body;
        const user = await userModel.findOne({email :req.body.email.toLowerCase()});
        if(!user){
            return res.status(404).json({message : "User not found"});
        }
        const isMatch = bcrypt.compareSync(password, user.passwordHash);
        if(!isMatch){
            return res.status(400).json({message : "Invalid password"});
        }
        const token = jwt.sign(
            {
                userId : user._id,
                isAdmin : user.isAdmin
            },
            process.env.JWT_SECRET,
            {expiresIn : '1d'}
        );
        return res.status(200).json({message : "Login successful", token : token});
    }catch(error){
        return res.status(500).json({message : "Error logging in user", error : error.message})
    }
}
const updateUserProfile = async(req,res)=>{
    try{
        const {id} = req.params;
        if(req.user.userId !== id){
            return res.status(403).json({message : "You can only update your own profile"})
        }
        const {password ,name,phone,email,street,apartment,city,zip,country}=req.body;
        let passwordHash;
        if(password){
            passwordHash = bcrypt.hashSync(password,10);
        }
        const updateProfile = await userModel.findByIdAndUpdate(
            id,
            {
                ...(passwordHash && {passwordHash}),
                name,
                phone,
                email,
                street,
                apartment,
                city,
                zip,
                country
            },
            {new:true}
        );
        if(!updateProfile){
            return res.status(404).json({message : "User not found"})
        }
        return res.status(200).json({message : "User profile updated", data : updateProfile})
    }catch(error){
        return res.status(500).json({message : "Error updating user", error : error.message})
    }
};
const updateAdminProfile = async(req,res)=>{
    try{
        const {id} = req.params;
        const {password,name,phone,email,street,apartment,city,zip,country,isAdmin}=req.body;
        let passwordHash;
        if(password){
            passwordHash = bcrypt.hashSync(password,10);
        }
        const updateAdminProfile = await userModel.findByIdAndUpdate(id,
            {
                ...(passwordHash && {passwordHash}),
                name,
                phone,
                email,
                street,
                apartment,
                city,
                zip,
                country,
                isAdmin
            },
            {new:true}
        );
        if(!updateAdminProfile){
            return res.status(404).json({message : "User not found"})
        }
        return res.status(200).json({message : "User profile updated", data : updateAdminProfile})
    }catch(error){
        return res.status(500).json({message : "Error updating user", error : error.message})
    }
};
const getUserByEmail = async(req, res)=>{
    try{
        const{email} = req.params;
        const user = await userModel.findOne({
            email : {$regex: email, $options: "i"}
        });
        if(!user){
            return res.status(404).json({message : "User not found"})
        }
        return res.status(200).json({mesage : "User found", data : user})
    }catch(error){
        return res.status(500).json({message : "Error finding user", error : error.message })
    }
};

module.exports = {
    registerUser,
    getAllUsers,
    getOneUser,
    deleteUser,
    login,
    updateUserProfile,
    updateAdminProfile,
    getUserByEmail
}