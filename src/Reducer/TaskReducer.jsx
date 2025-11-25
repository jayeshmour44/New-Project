export const initialState = [];

const handlers = {
  ADD_TASK: (state, action) => [...state, action.payload],

  REMOVE_TASK: (state, action) =>
    state.filter((task) => task.id !== action.payload),

  TOGGLE_TASK: (state, action) =>
    state.map((task) =>
      task.id === action.payload
        ? { ...task, completed: !task.completed }
        : task
    ),
  UPDATE_TASK: (state, action) =>
    state.map((task) =>
      task.id === action.payload.id
        ? { ...task, ...action.payload.updatedData }
        : task
    ),
}; 

export function taskReducer(state, action) {
  const handler = handlers[action.type];
  return handler ? handler(state, action) : state;
}
