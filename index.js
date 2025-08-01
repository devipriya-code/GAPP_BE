var express = require("express");
var cors=require("cors")
var server = express();
var port = 5000;
server.use(cors())
server.use(express.json());


var mongoose=require("mongoose");
var{postUser,login,getAlldata,getDataById,updateById,deleteDataById}=require("./controller/user controller")
var{postProduct,getAllProduct,getProductById,updateProductById,deleteProductById}=require("./controller/product controller")
mongoose.connect("mongodb+srv://priya:priyas123@priya.1lds3gb.mongodb.net/Ecom")
.then(()=>console.log("DB connect"))
.catch(()=>console.log("DB not connect"))

server.post("/login",login)
server.post("/user/post",postUser)
server.get("/user/getalldata",getAlldata)
server.get("/user/getdatabyid/:_id",getDataById)
server.put("/user/updatedata/:_id",updateById)
server.delete("/user/deletedata/:_id",deleteDataById)

server.post("/product/post",postProduct)
server.get("/product/getalldata",getAllProduct)
server.get("/product/getdatabyid/:_id",getProductById)
server.put("/product/updatedata/:_id",updateProductById)
server.delete("/product/deletedata/:_id",deleteProductById)


server.listen(port, () => {
  console.clear()
  console.log(`Server running on port ${port}`);
})