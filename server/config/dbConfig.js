import mongoose from "mongoose";
console.log("process.env.MONGO_URI")

 export const connectDb=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected")
    } catch (error) {
        throw new Error(error.message)
        
    }
}