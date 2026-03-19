import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface ArticleInput {
    title: string;
    content: string;
    isPublished: boolean;
    isBreaking: boolean;
    imageUrl: string;
    excerpt: string;
    category: Category;
}
export type ArticleId = bigint;
export interface Article {
    id: ArticleId;
    title: string;
    content: string;
    isPublished: boolean;
    isBreaking: boolean;
    imageUrl: string;
    timestamp: Time;
    excerpt: string;
    category: Category;
}
export interface UserProfile {
    name: string;
}
export enum Category {
    vyapar = "vyapar",
    manoranjan = "manoranjan",
    video = "video",
    desh = "desh",
    khel = "khel",
    rajniti = "rajniti",
    videsh = "videsh"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createArticle(input: ArticleInput): Promise<ArticleId>;
    deleteArticle(id: ArticleId): Promise<void>;
    getArticle(id: ArticleId): Promise<Article | null>;
    getArticlesByCategory(category: Category): Promise<Array<Article>>;
    getBreakingNews(): Promise<Array<Article>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getLatestArticles(limit: bigint): Promise<Array<Article>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateArticle(id: ArticleId, input: ArticleInput): Promise<void>;
}
