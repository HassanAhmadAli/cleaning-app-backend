export interface Error {
}
declare global {
    export interface Error {
        [key: string]: unknown;
    }
}
