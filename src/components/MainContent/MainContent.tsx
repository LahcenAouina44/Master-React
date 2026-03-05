import { useState } from "react";
import styles from "./MainContent.module.css";
import Tooltip from "../Tooltip/Tootip.tsx";

interface Column {
    id: string;
    title: string;
    tasks: string[];
}

interface MainContentProps {
    columns: Column[];
}

export default function MainContent({ columns: initialColumns }: MainContentProps) {
    const [columns, setColumns] = useState<Column[]>(initialColumns);
    const [selectedTask, setSelectedTask] = useState<string | null>(null);
    const [sourceColumnId, setSourceColumnId] = useState<string | null>(null);

    function handleDragStart(colId: string, task: string) {
        setSelectedTask(task);
        setSourceColumnId(colId);
    }


    function handleDrop(targetColId: string) {
        if (!selectedTask || !sourceColumnId) return;

        setColumns(prev =>
            prev.map(c => {
                if (c.id === sourceColumnId) {
                    return { ...c, tasks: c.tasks.filter(t => t !== selectedTask) };
                }
                if (c.id === targetColId) {
                    return { ...c, tasks: [...c.tasks, selectedTask] };
                }
                return c;
            })
        );

        setSelectedTask(null);
        setSourceColumnId(null);
    }


    function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
        e.preventDefault();
    }

    return (
        <main className={styles.main}>
            <Tooltip />
            <div className={styles.board}>
                {columns.map(col => (
                    <div
                        key={col.id}
                        className={styles.column}
                        onDrop={() => handleDrop(col.id)}
                        onDragOver={handleDragOver}
                    >
                        <h3 className={styles.colTitle}>
                            <span>{col.title}</span> ({col.tasks.length})
                        </h3>
                        <div className="bodyTasks">
                            {col.tasks.map((task, i) => (
                                <div
                                    key={i}
                                    draggable
                                    onDragStart={() => handleDragStart(col.id, task)}
                                    className={styles.card}
                                >
                                    {task}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}