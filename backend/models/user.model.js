import mongoose from "mongoose";

const mongoSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    userName: {
        type: String,
        required: true,
        unique: true
    },
    profilePic: {
        type: String,
        default: ""
    }
},
    {
        timestamps: true
    }
);
const User = mongoose.model('User', mongoSchema);
export default User;