import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://manasanilucky25_db_user:resume123@cluster0.ngnfdcy.mongodb.net/')
    .then(() => console.log('DB CONNECTED'))
}
