import React, { useState } from "react";
import ReduxTaskManager from "./src/components/ReduxTaskManager";
import ContextTaskManager from "./src/components/ContextTaskManager";
import { TaskContextProvider } from "./src/context/TaskContext";

export default function StateManagementDemo() {
  const [activeTab, setActiveTab] = useState("redux");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Complex State Management Comparison
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Compare Redux patterns (useReducer) vs Context API for managing
            complex application state
          </p>

          {/* Tab Navigation */}
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setActiveTab("redux")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === "redux"
                  ? "bg-blue-600 text-white shadow-lg transform scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
              }`}
            >
              Redux Pattern
            </button>
            <button
              onClick={() => setActiveTab("context")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === "context"
                  ? "bg-green-600 text-white shadow-lg transform scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
              }`}
            >
              Context API
            </button>
            <button
              onClick={() => setActiveTab("comparison")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === "comparison"
                  ? "bg-purple-600 text-white shadow-lg transform scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
              }`}
            >
              Comparison
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === "redux" && (
          <div className="max-w-2xl mx-auto">
            <ReduxTaskManager />
          </div>
        )}

        {activeTab === "context" && (
          <div className="max-w-2xl mx-auto">
            <TaskContextProvider>
              <ContextTaskManager />
            </TaskContextProvider>
          </div>
        )}

        {activeTab === "comparison" && (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-blue-600">
                Redux Pattern (useReducer)
              </h3>
              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Advantages:
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Predictable state updates with pure functions</li>
                    <li>Time-travel debugging capabilities</li>
                    <li>Clear separation of actions and state logic</li>
                    <li>Great for complex state transformations</li>
                    <li>Easier testing with pure reducer functions</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Best For:
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Complex state with multiple related updates</li>
                    <li>Applications requiring undo/redo functionality</li>
                    <li>Large teams needing predictable patterns</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-green-600">
                Context API
              </h3>
              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Advantages:
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Simpler setup with less boilerplate</li>
                    <li>Built into React - no external dependencies</li>
                    <li>More intuitive for simple state sharing</li>
                    <li>Direct function calls instead of dispatching</li>
                    <li>Easier to understand for beginners</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Best For:
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Medium complexity applications</li>
                    <li>Theme, authentication, or user preferences</li>
                    <li>When you want to avoid external libraries</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-purple-600">
                When to Use Each
              </h3>
              <div className="grid md:grid-cols-2 gap-6 text-sm">
                <div>
                  <h4 className="font-semibold text-blue-600 mb-2">
                    Choose Redux/useReducer when:
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>
                      State logic is complex with multiple interdependencies
                    </li>
                    <li>You need predictable state updates</li>
                    <li>Debugging state changes is critical</li>
                    <li>
                      Multiple components need to trigger the same state changes
                    </li>
                    <li>You want to separate state logic from UI components</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-green-600 mb-2">
                    Choose Context API when:
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>State is relatively simple or moderately complex</li>
                    <li>You want minimal setup and dependencies</li>
                    <li>Updates happen infrequently</li>
                    <li>
                      You're building a smaller to medium-sized application
                    </li>
                    <li>Team prefers simpler, more direct approaches</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
