import { connect } from "mongoose";
// export default connectDB;
export const connectDB = async()=>{
    try {
        await connect(process.env.MONGO_URI);
        console.log =("Database connected sucesssfully ");
    } catch (error) {
        console.error("Connection failed",error);
        process.exit(1);
    }
}

