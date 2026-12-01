import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { dbname } from '../constent.js';

dotenv.config();


const connectdb = async () => {
    try{
        await mongoose.connect(`${process.env.MONGODB_URL}/${dbname}`);
        console.log("DATABASE CONNECTED");
        
    }catch(error){
        console.log(error);    
        process.exit(1) 
    }
}

export default connectdb;