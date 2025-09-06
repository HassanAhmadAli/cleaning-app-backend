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
    Bunch: "Bunch",
    Service: "Service",
    servicesCompany: "servicesCompany",
    orderEmploy:"OrderEmploy",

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
export const ServiceTypes = {
    HOME_CLEAN: 'home_clean',
    CAR_CLEAN: 'car_clean',
    CARPET_CLEAN: 'carpet_clean',
    BUILDING_CLEAN:'building_clean',
    OFFICE_CLEAN:'office_clean'
} as const;
export const ServiceTypesArray = Object.values(ServiceTypes);
export type ServiceType = typeof ServiceTypes[keyof typeof ServiceTypes];
export const VehicleTypes = ['sedan', 'suv', 'truck', 'van', 'motorcycle'] as const;
export const CarpetTypes = ['wool', 'synthetic', 'oriental', 'area_rugs', 'upholstery'] as const;
export const cleaningTypeDiscriminator = "cleaningType";