import { Types } from "mongoose";
import { IOrder } from "./order";
import { Gender, Role } from "./types";

export interface IUser {
    id: Types.ObjectId;
    name: string;
    email: string;
    password: string;
    role: Role;
    gender: Gender;
    permanentAddress: string;
    currentAddress: string;
    phone?: string;
    dateOfBirth: Date;
    profilePicture?: string;
    orders: IOrder[];
    createdAt: Date;
    updatedAt: Date;
}