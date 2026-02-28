import mongoose, { Schema } from "mongoose";
import { IUser } from "../types/user";
import { Role } from "../types/types";

const UserSchema: Schema<IUser> = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String,
        required: true,
        enum: Object.values(Role),
        default: Role.USER
    },
    gender: { type: String, required: true },
    permanentAddress: { type: String, required: true },
    currentAddress: { type: String, required: true },
    phone: { type: String },
    dateOfBirth: { type: Date, required: true },
    profilePicture: { type: String },
    orders: [{
        type: Schema.Types.ObjectId,
        ref: "Order"
    }]
}, {
    timestamps: true
})

const User = mongoose.model("User", UserSchema)

export default User;