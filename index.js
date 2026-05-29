const {upload} = require('./config/cloudinary')
require('./model/productModel');
require('./model/orderItemsModel');
require('./model/orderModel');
require('./model/categoryModel');
require('./model/userModel');
require("dotenv").config();
const express = require ('express');
const cors = require ('cors');

port=process.env.PORT;
live_url=process.env.LIVE_URL;
local_url=process.env.LOCAL_URL;

const mongoose = require('mongoose')
const categoryRouter = require("./routes/categoryRoute")
const productRouter = require("./routes/productRoute")
const userRouter = require("./routes/userRoute")
const orderItemRouter = require("./routes/orderItemsRoute")
const orderRouter = require("./routes/orderRoute")
mongoose.connect(local_url)
.then(()=>console.log("MongoDB connection successful"))
.catch(err=>console.log( err));

const app = express();
app.use(cors({
    origin : "*"
}));
app.use(express.json())
app.use("/category",categoryRouter)
app.use("/product",productRouter)
app.use("/user",userRouter)
app.use("/orderItem",orderItemRouter)
app.use("/order",orderRouter)

app.get('/',(req,res)=>{
    res.send("Welcome AfriCart Shoppers")
});

app.listen(port ,()=>{
    console.log(`Sever is running on port ${port}`)
});