import type {ProjectsInterface} from "../api/projects.interface.ts";
import type {Project} from "../../entitites/Project.ts";
import api from "../../../config/api/axios.ts";
import type {AxiosResponse} from "axios";

export class ProjectsImplService implements ProjectsInterface{


    async GetAll() {
        return api.get<Project[]>('/projects');
    }
    async create(newProject: Project): Promise<AxiosResponse<Project>>{
        return api.post<Project>('/projects',newProject)
    }




}