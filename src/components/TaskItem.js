import { useState } from "react";

export default function TaskItem(props) {
    const [title, setTitle] = useState(props.task.title);
    const [checked, setChecked] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const concluded = props.task.status === "concluido";

    return (
        <div
        className="flex gap-4 flox-col md:flex-row items-center p-3 shadow-inner bg-slate-300 rounded-lg"
        data-testid="taskItem"
        >
            <div className="flex gap-4 items-center w-full sm:w-[80%]">
                <input
                disabled={concluded}
                type="checkbox"
                checked={checked}
                className="checkbox rounded-full border m-3"
                onChange={() => {
                        if (concluded) return;
                        else {
                            setChecked(true);
                            props.saveConcludedTask(props.task);
                        }
                    }
                }
                />
                {editMode && !concluded ? (
                    <input 
                    placeholder="Task"
                    defaultValue={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="rounded-full bg-gray-600 pl-2 w-full input-sm flex focus:outline-none"
                    data-testid="input"
                    />
                ) : (
                    <p className={`break-words ${concluded ? "line-through" : ""}`}
                    data-testid="title"
                    >
                        {props.task.title}
                    </p>
                )}
                
            </div>

            {!concluded && (
                <div className="flex gap-4 w-full sm:w-fit justify-center"
                data-testid="buttons"
                >
                <button 
                data-testid="editButton"
                onClick={() => {

                    if (editMode) props.saveEditTask(props.task, title);
                    setEditMode(!editMode)
                }}
                className="p-1 border-2 border-black rounded-lg bg-green-500">
                    Editar</button>
                <button
                onClick={() => {props.saveDeleteTask(props.task)}}
                className="p-1 border-2 border-black border- rounded-lg bg-red-500">
                    Excluir</button>
            </div>
            )}
        </div>
    )
}