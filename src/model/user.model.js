import mongoose, { Types } from "mongoose";

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            require: [true, "First Name is required"],
            minlength: [2, "Name must be 2 characters"],
        },
        lastName: {
            type: String,
            require: [true, "Last Name is required"],
            minlength: [2, "Name must be 2 characters"],
        },
        email: {
            type: String,
            require: [true, "Email is required"],
            unique: true,
            lowercase: true,
        },
        phone: {
            type: String,
            default: "",
        },
        address: {
            type: String,
            default: "",
        },
        role: {
            type: String,
            enum: ["Admin", "Editor", "User"],
            default: "User",
        },
        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active",
        },
    },
    { timestamps: true },
);

const User = mongoose.model("Users", userSchema);

export default User;
