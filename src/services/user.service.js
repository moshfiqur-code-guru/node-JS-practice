import User from "../model/user.model.js";

export const getUserStats = async () => {
    // const totalUsers = await User.countDocuments();
    // const adminUsers = await User.countDocuments({ role: "admin" });
    // const activeUsers = await User.countDocuments({ status: "Active" });
    // const inactiveUsers = await User.countDocuments({ status: "Inactive" });

    const [totalUsers, adminUsers, activeUsers, inactiveUsers] = await Promise.all([
        User.countDocuments(),
        User.countDocuments({ role: "Admin" }),
        User.countDocuments({ status: "Active" }),
        User.countDocuments({ status: "Inactive" }),
    ]);

    return { totalUsers, adminUsers, activeUsers, inactiveUsers };
};

export const createUser = async (data) => await User.create(data);

export const getUsers = async () => await User.find();

export const deleteAllUsers = async () => await User.deleteMany();

export const deleteUserById = async (id) => await User.findByIdAndDelete(id);
