// http://localhost:5050/users

import dotenv from "dotenv";
import connectDB from "./src/config/DBConnection.js";
import listen from "./src/app.js";
import logger from "./src/utils/logger.js";

dotenv.config();

const PORT = process.env.PORT;

const app_init = async () => {
    try {
        await listen(PORT);
        await connectDB();
    } catch (error) {
        logger.error(error);
        process.exit(1);
    }
};
app_init();
