// src/types/admin.ts

export type UserRole = "admin" | "user";
export type UserStatus = "active" | "inactive";

export type ProductStatus = "active" | "inactive";

export type TransactionStatus =
  | "completed"
  | "pending"
  | "cancelled"
  | "shipped"
  | "processed";

export type ArticleStatus = "published" | "draft";

export interface AdminCategory {
  id: string;
  name: string;
  shortDescription?: string;
  productCount: number;
  status: "active" | "inactive";
}

export interface AdminProduct {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  stock: number;
  price: number;
  originalPrice: number;
  volume: string;
  type: string;
  status: ProductStatus;
  image: string | null;
  topNotes: string;
  middleNotes: string;
  bottomNotes: string;
  description: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
}

export interface AdminTransaction {
  id: string;
  date: string;
  customer: string;
  product: string;
  productImage: string | null;
  quantity: number;
  totalPrice: number;
  status: TransactionStatus;
}

export interface AdminArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  date: string;
  status: ArticleStatus;
  image: string | null;
  excerpt: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalUsers: number;
  totalCategories: number;
  totalRevenue: number;
  revenueChange: number;
  productChange: number;
  userChange: number;
  categoryChange: number;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
}