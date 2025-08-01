var mongoose=require("mongoose")
var productschema=new mongoose.Schema({
    productname:{
        type:String,
        require:true
    },
    description:{
        type:String,
        
    },
    price:{
        type:Number,
        require:true
    },
    rating:{
        type:Number
    },
    exp_date:{
        type:Date,
        require:true
    }
})
const productCollection=new mongoose.model("product_data",productschema)
module.exports=productCollection