import mongoose, { Schema } from "mongoose";
import { IProduct } from "../types/product";

const ProductSchema: Schema<IProduct> = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    images: {
        type: [String],
        required: true,
        validate: {
            validator: function (value: string[]) {
                return value.length > 0;
            },
            message: "At least one image is required."
        }
    },
    displayCategories: {
        type: [String],
        required: true,
        validate: {
            validator: function (value: string[]) {
                return value.length > 0;
            },
            message: "At least one category is required."
        }
    },
    category: { type: String, required: true },
    variants: [{
        type: Schema.Types.ObjectId,
        required: true,
        ref: "Variant"
    }]
}, {
    timestamps: true
})

const Product = mongoose.model("Product", ProductSchema)

export default Product;