export { }
declare global {
    export interface Error {
        [key: string]: unknown;
    }
}
