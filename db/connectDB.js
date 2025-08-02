import mongoose from "mongoose"


const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI,{
            useNewUrlParser: true,
            useUnifiedTopology: true
        })
        console.log("Database is connected")
    }catch(error){
        console.log("Failed to connect db",error.message)
        process.exit(1)
    }
}

export default connectDB;