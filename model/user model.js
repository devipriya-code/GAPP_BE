var mongoose=require("mongoose")
var userschema=new mongoose.Schema({
    username:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
        
    },
    phonenum:{
        type:String,
        require:true
    },
    pass:{
        type:String,
        require:true
    },
    age:{
        type:Number,
        require:true
    }
    
})
const userCollection=new mongoose.model("user_data",userschema)
module.exports=userCollection