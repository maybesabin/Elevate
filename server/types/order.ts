import { Types } from "mongoose";
import { IProduct } from "./product";
import { OrderStatus, Priority } from "./types";

export interface IOrder {
    id: Types.ObjectId;
    userId: Types.ObjectId;
    orderNumber: string;
    priority: Priority;
    products: IProduct[];
    totalAmount: number;
    status: OrderStatus;
    createdAt: Date;
    updatedAt: Date;
}