import type {ColumnsInterface} from "../api/columns.interface.ts";
import type {Column} from "../../entitites/Column.ts";
import api from '../../../config/api/axios.ts';

export class ColumnsImplService implements ColumnsInterface{

    async GetAll() {
        return api.get<Column[]>(`/columns`);
    }



}