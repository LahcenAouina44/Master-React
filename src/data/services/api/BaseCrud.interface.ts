import type {AxiosResponse} from "axios";

export interface BaseCrud<T> {
    GetAll(): Promise<AxiosResponse<T[]>>;
}