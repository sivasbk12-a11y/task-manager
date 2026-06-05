"use client";

import { useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;
    const newTask = {
      id: Date.now(),
      title: input,
      done: false,
    };
    setTasks([...tasks, newTask]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-md mx-auto">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Task Manager
        </h1>

        {/* Add Task */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a new task..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={addTask}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            Add
          </button>
        </div>

        {/* Stats */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 bg-white border border-gray-200 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-gray-800">{tasks.length}</p>
            <p className="text-xs text-gray-500 mt-1">Total</p>
          </div>
          <div className="flex-1 bg-white border border-gray-200 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-green-500">
              {tasks.filter((t) => t.done).length}
            </p>
            <p className="text-xs text-gray-500 mt-1">Completed</p>
          </div>
          <div className="flex-1 bg-white border border-gray-200 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-orange-400">
              {tasks.filter((t) => !t.done).length}
            </p>
            <p className="text-xs text-gray-500 mt-1">Pending</p>
          </div>
        </div>

        {/* Task List */}
        <div className="flex flex-col gap-2">
          {tasks.length === 0 && (
            <p className="text-center text-gray-400 text-sm mt-10">
              No tasks yet. Add one above!
            </p>
          )}
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-4 py-3"
            >
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
                className="w-4 h-4 accent-blue-500"
              />
              <span
                className={`flex-1 text-sm ${
                  task.done
                    ? "line-through text-gray-400"
                    : "text-gray-700"
                }`}
              >
                {task.title}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-400 hover:text-red-600 text-xs font-medium"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}