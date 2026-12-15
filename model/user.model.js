import mongoose, { Types } from "mongoose";

const userSchema = new mongoose.Schema({
    firstname: {
        type:String,
        require:true
    },
    lastname: {
        type:String,
        require:true
    },
    email: {
        type:String,
        require:true,
        unique: true
    },
    gendar: {
        type:String,
        require:true
    },
})

const User = mongoose.model("Users", userSchema)

export default User;