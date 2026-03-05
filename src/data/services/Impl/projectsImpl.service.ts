import type {ProjectsInterface} from "../api/projects.interface.ts";
import type {Project} from "../../entitites/Project.ts";

export class ProjectsImplService implements ProjectsInterface{


    async GetAll(): Promise<Project[]> {
        const response = await fetch('http://localhost:4000/projects');

        if (!response.ok) {
            throw new Error("Failed to fetch projects");
        }
        let data : Project[] = await response.json();
        return data;
    }




}