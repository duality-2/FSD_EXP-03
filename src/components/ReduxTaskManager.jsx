import React, { useState, useReducer } from "react";
import {
  tasksReducer,
  reduxInitialState,
  REDUX_ACTIONS,
} from "../redux/tasksReducer";

export default function ReduxTaskManager() {
  const [state, dispatch] = useReducer(tasksReducer, reduxInitialState);
  const [newTask, setNewTask] = useState("");
  const [newPriority, setNewPriority] = useState("medium");

  const filteredTasks = state.tasks.filter((task) => {
    switch (state.filter) {
      case "active":
        return !task.completed;
      case "completed":
        return task.completed;
      default:
        return true;
    }
  });

  const handleAddTask = (e) => {
    if (newTask.trim()) {
      dispatch({
        type: REDUX_ACTIONS.ADD_TASK,
        payload: { text: newTask.trim(), priority: newPriority },
      });
      setNewTask("");
    }
  };

  const stats = {
    total: state.tasks.length,
    completed: state.tasks.filter((t) => t.completed).length,
    active: state.tasks.filter((t) => !t.completed).length,
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4 text-blue-600">
        Redux Pattern (useReducer)
      </h3>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="bg-blue-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
          <div className="text-sm text-gray-600">Total</div>
        </div>
        <div className="bg-green-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-600">
            {stats.completed}
          </div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="bg-orange-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-orange-600">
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
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <select
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button
            onClick={handleAddTask}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        {["all", "active", "completed"].map((filter) => (
          <button
            key={filter}
            onClick={() =>
              dispatch({ type: REDUX_ACTIONS.SET_FILTER, payload: { filter } })
            }
            className={`px-3 py-1 rounded-lg capitalize transition-colors ${
              state.filter === filter
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {filteredTasks.map((task) => (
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
                onChange={() =>
                  dispatch({
                    type: REDUX_ACTIONS.TOGGLE_TASK,
                    payload: { id: task.id },
                  })
                }
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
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
                  task.priority === "high"
                    ? "bg-red-100 text-red-700"
                    : task.priority === "medium"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {task.priority}
              </span>
            </div>
            <button
              onClick={() =>
                dispatch({
                  type: REDUX_ACTIONS.DELETE_TASK,
                  payload: { id: task.id },
                })
              }
              className="text-red-600 hover:text-red-800 transition-colors"
            >
              ✕
            </button>
          </div>
        ))}
        {filteredTasks.length === 0 && (
          <div className="text-center text-gray-500 py-8">
            No tasks found for the current filter
          </div>
        )}
      </div>
    </div>
  );
}
