import type {ColumnsInterface} from "../api/columns.interface.ts";
import type {Column} from "../../entitites/Column.ts";

export class ColumnsImplService implements ColumnsInterface{

    async GetAll(): Promise<Column[]> {
        const response = await fetch('http://localhost:4000/columns');

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data: Column[] = await response.json();
        return data;
    }



}