export const ModelNames = {
    CompanyAdmin: "Company-Admin-User",
    RegionalAdmin: "Regional-Admin-User",
    SuperAdmin: "Super-Admin-User",
    Customer: "Customer-User",
    Emplyee: "Emplyee-User",
    Product: "Product",
    Post: "Post",
    Comment: "Comment",
    PostsList: "PostList",
    Company: "Company",
    Order: "Order",
    Suggestion: "Suggestion",
    complaintsCompany: "complaints-Company",
    complaintsCustomer: "complaints-Customer",
    Service: "Service",
} as const
//
export const userRules = {
    user: "user",
    moderator: "moderator",
    banned: "banned",
} as const;
export const PostCategoryEnum = {
    Literature: "Literature",
    Science: "Science",
} as const;
export const ProductCategoryEnum = {
    Electronics: "electronics",
    Jewelery: "jewelery",
    MenSClothing: "men's clothing",
    WomenSClothing: "women's clothing",
} as const;
export const TestMode = {
    DatabaseOnly: "DatabaseOnly",
    Server: "Server",
    Offline: "Offline",
} as const;
