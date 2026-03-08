import mongoose, { Schema } from "mongoose";
import { IVariant } from "../types/variant";

const VariantSchema: Schema<IVariant> = new Schema({
    productId: {
        type: Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    price: { type: Number, required: true },
    attributes: {
        size: {
            type: String,
            required: true
        },
        color: {
            type: String,
            required: true
        }
    },
    stock: { type: Number, required: true }
}, {
    timestamps: true
})

const Variant = mongoose.model("Variant", VariantSchema);

export default Variant;