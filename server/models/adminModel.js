import mongoose from "mongoose";


const adminSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
})




const Admin=mongoose.models.Admin||mongoose.model('user',adminSchema);
export default Admin