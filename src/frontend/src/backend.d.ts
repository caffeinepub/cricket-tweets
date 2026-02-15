import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Record_ {
    title: string;
    value: string;
    year?: string;
    description: string;
    holder: string;
}
export interface Cricketer {
    era?: string;
    country?: string;
    name: string;
    imageUrl: string;
}
export interface backendInterface {
    getCricketers(): Promise<Array<Cricketer>>;
    getRecords(): Promise<Array<Record_>>;
}
