import { Types } from "mongoose";
import { ProductCategory } from "./types";
import { IVariant } from "./variant";

export interface IProduct {
    id: Types.ObjectId;
    name: string;
    description: string;
    images: string[];
    displayCategories: string[];
    category: ProductCategory;
    variants: Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}