export enum Role {
    ADMIN = "admin",
    USER = "user",
    SUPER_ADMIN = "super_admin"
}

export enum Gender {
    MALE = "male",
    FEMALE = "female",
    OTHER = "other"
}

export enum OrderStatus {
    PENDING = "pending",
    PROCESSING = "processing",
    COMPLETED = "completed",
    FAILED = "failed",
    CANCELLED = "cancelled"
}

export enum Priority {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high"
}

export interface ShoesCategory {
    SOLE_MATERIAL: string;
    HEEL_SHAPE: string;
}

export interface ClothingCategory {
    FABRIC_TYPE: string;
    FITTING_TYPE: string;
}

export enum MainCategory {
    SHOES = "shoes",
    CLOTHES = "clothing"
}

export type ProductCategory =
    | { main: MainCategory.SHOES; sub: ShoesCategory }
    | { main: MainCategory.CLOTHES; sub: ClothingCategory };


export interface VariantAttributes {
    size: string;
    color: string;
}