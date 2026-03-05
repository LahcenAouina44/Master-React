export interface BaseCrud<T> {
    GetAll(): Promise<T[]>;
}