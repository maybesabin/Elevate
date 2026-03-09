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
    soleMaterial: string;
    heelShape: string;
}

export interface ClothingCategory {
    fabricType: string;
    fittingType: string;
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