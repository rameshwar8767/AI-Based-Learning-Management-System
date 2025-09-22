import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async ()=>{

    try {
        mongoose.connection.on('connected',()=> console.log('MongoDB Connected'))
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
    } catch (error) {
        console.log('Error in DB connection',error.message)
        process.exit(1) //exit with failure
    }
}

export default connectDB;