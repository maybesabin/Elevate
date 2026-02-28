import { Types } from "mongoose";
import { ProductCategory } from "./types";
import { Variant } from "./variant";

export interface IProduct {
    id: Types.ObjectId;
    name: string;
    description: string;
    images: string[];
    displayCategories: string[];
    category: ProductCategory;
    variants: Variant[];
    createdAt: Date;
    updatedAt: Date;
}