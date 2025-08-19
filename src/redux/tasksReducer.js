// Action Types
export const REDUX_ACTIONS = {
  ADD_TASK: "ADD_TASK",
  TOGGLE_TASK: "TOGGLE_TASK",
  SET_FILTER: "SET_FILTER",
  DELETE_TASK: "DELETE_TASK",
};

// Initial Redux State
export const reduxInitialState = {
  tasks: [
    { id: 1, text: "Learn Redux patterns", completed: false, priority: "high" },
    {
      id: 2,
      text: "Compare with Context API",
      completed: true,
      priority: "medium",
    },
    { id: 3, text: "Build mini project", completed: false, priority: "high" },
  ],
  filter: "all",
  nextId: 4,
};

// Redux Reducer
export function tasksReducer(state, action) {
  switch (action.type) {
    case REDUX_ACTIONS.ADD_TASK:
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            id: state.nextId,
            text: action.payload.text,
            completed: false,
            priority: action.payload.priority,
          },
        ],
        nextId: state.nextId + 1,
      };

    case REDUX_ACTIONS.TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, completed: !task.completed }
            : task
        ),
      };

    case REDUX_ACTIONS.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.id),
      };

    case REDUX_ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: action.payload.filter,
      };

    default:
      return state;
  }
}
