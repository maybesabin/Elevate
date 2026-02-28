import mongoose, { Schema } from "mongoose";
import { IOrder } from "../types/order";
import Counter from "./Counter";

const OrderSchema: Schema<IOrder> = new mongoose.Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    orderNumber: { type: String, required: true, unique: true },
    priority: { type: String, required: true },
    products: [{
        type: Schema.Types.ObjectId,
        ref: "Product",
        required: true
    }],
    totalAmount: { type: Number, required: true },
    status: { type: String, required: true }
}, {
    timestamps: true
})

OrderSchema.pre("save", async function () {
    if (!this.isNew) return;

    const counter = await Counter.findOneAndUpdate(
        { name: "orderNumber" },
        { $inc: { value: 1 } },
        { new: true, upsert: true }
    )

    //pad to 4 digits i.e 0001
    this.orderNumber = counter.value.toString().padStart(4, "0");
})


const Order = mongoose.model("Order", OrderSchema)

export default Order;