import { useState } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

function App() {
  const localTask = JSON.parse(window.localStorage.getItem('tasks')) || [];
  const [tasks, setTasks] = useState(localTask);


  function saveEditTask(task, title) {
    let auxTasks = tasks;

    const editedTask = {
      id: task.id,
      title: title || task.title,
      status: task.status,
      created: task.created,
    };

    const findTaskPosition = auxTasks.findIndex(
      (task) => task.id === editedTask.id
    );

    auxTasks.splice(findTaskPosition, 1, editedTask);

    localStorage.setItem("tasks", JSON.stringify(auxTasks));

    getTasks();
  }

  function saveDeleteTask(task) {
    let auxTasks = tasks;

    const filterAuxTasks = auxTasks.filter(
      (auxTask) => auxTask.id !== task.id
    );

    localStorage.setItem("tasks", JSON.stringify(filterAuxTasks));
    getTasks();
  }

  function saveConcludedTask(task) {
    let auxTasks = tasks;

    const editedTask = {
      id: task.id,
      title: task.title,
      status: "concluido",
      created: task.created,
    };

    const findTaskPosition = auxTasks.findIndex(
      (task) => task.id === editedTask.id
    );

    auxTasks.splice(findTaskPosition, 1, editedTask);

    localStorage.setItem("tasks", JSON.stringify(auxTasks));

    getTasks();
  }

  function saveNewTask(title) {
    let auxTasks = tasks;
    let id = 0;
    if (auxTasks.length) {
      id = auxTasks[auxTasks.length - 1].id;
    }
    id++;

    const createdTask = {
      id: id,
      title: title,
      status: "aberto",
      created: new Date(Date.now()).toUTCString()
    };
    auxTasks.push(createdTask);
    localStorage.setItem("tasks", JSON.stringify(auxTasks));
    getTasks();
  }
  function getTasks() {
    setTasks(JSON.parse(window.localStorage.getItem('tasks')));
  }

  const concludedTasks = tasks.filter((task) => task.status === "concluido");
  const pendingTasks = tasks.filter((task) => task.status === "aberto");

    return (
    <div className="flex h-screen justify-center items-center bg-gray-600">
      <div className="card w-full max-w-2xl h-[70%] shadow-xl rounded-xl p-8 flex flex-col items-center gap-6 bg-gray-400">
        <h1 className="text-5xl font-bold text-black font-mono">
          To-Do List
        </h1>
        <AddTask saveNewTask={saveNewTask} />

        <div className="flex flex-col gap-4 w-full items-center">
          <h2>Pendentes</h2>
          <TaskList
          tasks={pendingTasks}
          saveEditTask={saveEditTask}
          saveConcludedTask={saveConcludedTask}
          saveDeleteTask={saveDeleteTask}
          />
        </div>

        <div className="flex flex-col gap-4 w-full items-center">
          <h2>Concluídas</h2>
          <TaskList
          tasks={concludedTasks}
          saveEditTask={saveEditTask}
          saveConcludedTask={saveConcludedTask}
          />
        </div>

        
      </div>
    </div>
  );
}

export default App;