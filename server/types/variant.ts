import { Types } from "mongoose";
import { VariantAttributes } from "./types";

export interface IVariant {
    id: Types.ObjectId;
    productId: Types.ObjectId;
    price: number;
    attributes: VariantAttributes;
    stock: number;
    createdAt: Date;
    updatedAt: Date;
}