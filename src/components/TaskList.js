import TaskItem from "./TaskItem";

export default function TaskList(props) {
    return(
        <div className="flex flex-col overflow-y-auto gap-6 w-[80%]">
            {props.tasks.map((task) => {
                return (
                    <TaskItem 
                    key={task.id}
                    task={task}
                    saveEditTask={props.saveEditTask}
                    saveConcludedTask={props.saveConcludedTask}
                    saveDeleteTask={props.saveDeleteTask}
                    />
                )
            })}
        </div>
    )
}