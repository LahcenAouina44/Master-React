import {useEffect, useState} from "react";
import type {Project} from "../../data/entitites/Project.ts";
import type {Column} from "../../data/entitites/Column.ts";
import {ColumnsImplService} from "../../data/services/Impl/columnsImpl.service.ts";
import {ProjectsImplService} from "../../data/services/Impl/projectsImpl.service.ts";
import Header from "../Header/Header.tsx";
import Sidebar from "../Sidebar/Sidebar.tsx";
import MainContent from "../MainContent/MainContent.tsx";
import style from './Dashbord.module.css'
import HeaderMUI from "../HeaderMUI/HeaderMUI.tsx";
import HeaderBS from "../HeaderBS/HeaderBS.tsx";

export default function Dashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [projects, setProjects] = useState<Project[]>([]);
    const [columns, setColumns] = useState<Column[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {

            const columnsService = new ColumnsImplService();
            const projectsService = new ProjectsImplService();

            try {
                const [ColData, ProjData] = await Promise.all([
                    columnsService.GetAll(),
                    projectsService.GetAll()
                ]);
                setProjects(ProjData.data);
                setColumns(ColData.data);
            } catch (error) {
                console.error('Erreur:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);
    if (loading) return <div>Chargement...</div>;
    return (
        <div className={style.page}>
            <HeaderBS title="TaskFlow BS" onMenuClick={() => setSidebarOpen(p => !p)} />
            <div className={style.container}>
                <Sidebar projects={projects} isOpen={sidebarOpen} />
                <MainContent columns={columns} />
            </div>
        </div>
    );
}
