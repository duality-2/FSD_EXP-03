import React, { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

export default function ContextTaskManager() {
  const { tasks, filter, addTask, toggleTask, deleteTask, setFilter, stats } =
    useTaskContext();
  const [newTask, setNewTask] = useState("");
  const [newCategory, setNewCategory] = useState("learning");

  const handleAddTask = (e) => {
    if (newTask.trim()) {
      addTask(newTask.trim(), newCategory);
      setNewTask("");
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4 text-green-600">Context API</h3>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="bg-green-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-600">{stats.total}</div>
          <div className="text-sm text-gray-600">Total</div>
        </div>
        <div className="bg-blue-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-600">
            {stats.completed}
          </div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="bg-purple-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-purple-600">
            {stats.active}
          </div>
          <div className="text-sm text-gray-600">Active</div>
        </div>
      </div>

      {/* Add Task Form */}
      <div className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleAddTask(e)}
            placeholder="Add a new task..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
          >
            <option value="learning">Learning</option>
            <option value="research">Research</option>
            <option value="practice">Practice</option>
          </select>
          <button
            onClick={handleAddTask}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Add
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        {["all", "active", "completed"].map((filterOption) => (
          <button
            key={filterOption}
            onClick={() => setFilter(filterOption)}
            className={`px-3 py-1 rounded-lg capitalize transition-colors ${
              filter === filterOption
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {filterOption}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`flex items-center justify-between p-3 rounded-lg border ${
              task.completed
                ? "bg-gray-50 border-gray-200"
                : "bg-white border-gray-300"
            }`}
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
              />
              <span
                className={`${
                  task.completed
                    ? "line-through text-gray-500"
                    : "text-gray-900"
                }`}
              >
                {task.text}
              </span>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  task.category === "learning"
                    ? "bg-blue-100 text-blue-700"
                    : task.category === "research"
                    ? "bg-purple-100 text-purple-700"
                    : "bg-orange-100 text-orange-700"
                }`}
              >
                {task.category}
              </span>
            </div>
            <button
              onClick={() => deleteTask(task.id)}
              className="text-red-600 hover:text-red-800 transition-colors"
            >
              ✕
            </button>
          </div>
        ))}
        {tasks.length === 0 && (
          <div className="text-center text-gray-500 py-8">
            No tasks found for the current filter
          </div>
        )}
      </div>
    </div>
  );
}
