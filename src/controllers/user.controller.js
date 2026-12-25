import {
    getUserStats,
    createUser,
    getUsers,
    deleteAllUsers,
    deleteUserById,
} from "../services/user.service.js";

export const stats = async (req, res, next) => {
    try {
        const statistics = await getUserStats();
        res.status(200).json({
            success: true,
            message: "User statistics retrieved successfully",
            data: statistics,
        });
    } catch (error) {
        next(error);
    }
};

export const addUser = async (req, res, next) => {
    try {
        const user = await createUser(req.body);

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user,
        });
    } catch (error) {
        next(error);
    }
};

export const listUsers = async (req, res, next) => {
    try {
        const users = await getUsers();
        res.status(200).json({
            success: true,
            data: users,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteAll = async (req, res, next) => {
    try {
        await deleteAllUsers();
        res.status(200).json({
            success: true,
            message: "All users deleted",
        });
    } catch (error) {
        next(error);
    }
};

export const deleteById = async (req, res, next) => {
    try {
        await deleteUserById(req.params.id);
        res.status(200).json({
            success: true,
            message: "User deleted",
        });
    } catch (error) {
        next(error);
    }
};
