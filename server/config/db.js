import mongoose from "mongoose";

export const connectDB = async () => {
    mongoose.connect(process.env.MONGO_URI, {
        dbName:"fyp_management_system"
    }).then(()=>{
        console.log("Connected To Database.");
    }).catch(err=>{
        console.log("Database Connection Failed.", err)
    });
};