// http://localhost:5050/users

import express from "express";
import cors from "cors";
import logger from "./utils/logger.js";
import connectDB from "./config/DBConnection.js";
import router from "./routes/user.routes.js";
import { errorHandler, notFound } from "./Middleware/error.middleware.js";

const app = express();
app.set("etag", false);
app.use(cors("*"));
app.use(express.json());

app.use("/api/users", router);
app.use(notFound);
app.use(errorHandler);

const listen = async (port) => {
    app.listen(port, async () => {
        logger.info("test server is starting on port: http://localhost:" + port);
        await connectDB();
    });
};

export default listen;
