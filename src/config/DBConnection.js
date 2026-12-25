import mongoose from "mongoose";
import logger from "../utils/logger.js";

const connectDB = async () => {
    const DB_PORT = process.env.DB_PORT;
    const DB_URL = process.env.DB_URL;
    const DB_NAME = process.env.DB_NAME;
    const URL = `${DB_URL}:${DB_PORT}/${DB_NAME}`;

    try {
        //try connrct with DB;
        await mongoose.connect(URL);
        logger.info("Database connection successful");
    } catch (error) {
        logger.error(`connection field: ${error.message}`);
        process.exit(1);
    }
};

export default connectDB;
