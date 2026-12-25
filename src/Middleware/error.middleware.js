import logger from "../utils/logger.js";

export const notFound = (req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`,
    });
};

export const errorHandler = (error, req, res) => {
    logger.error(error);
    if (error.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "email already exist",
        });
    }
    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
    res.status(500).json({
        success: false,
        message: "internal server error",
    });
};
