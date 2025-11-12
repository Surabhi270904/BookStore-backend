import mongoose from "mongoose";
import dotenv from "dotenv" //connect the db with env variable

dotenv.config() //dotenv package madhye congif file hi code and env file sobat connect karte


const connectDB = async()=>{
    try {
         const conn = await mongoose.connect(process.env.MONGO_DB) //env varibale la access kartoy
    console.log("DB connected")
    } catch (error) {
        console.log("Error", error)
    }
}
export default connectDB //export this file to use in other file 