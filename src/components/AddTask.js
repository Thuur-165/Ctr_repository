import { useState } from "react";

export default function AddTask(props) {
  const [title, setTitle] = useState();

  return (
    <div className="flex gap-3 w-full max-w-md">
      <input
        placeholder="Task"
        className="flex-1 px-4 py-2 rounded-full bg-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-700 transition duration-300"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button 
      className="bg-purple-500 text-white w-12 h-12 rounded-full font-bold text-xl hover:bg-purple-700 transition duration-300"
      onClick={() => props.saveNewTask(title)}
      >
        +
      </button>
    </div>
  );
}