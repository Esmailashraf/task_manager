import { createContext, useReducer } from 'react';
import api from '../services/axios';

const initialState = {
  tasks: [],
  loading: false,
  error: null,
  pagination: null,
  search: '',
  status: '',
  priority: '',
  sort: '-createdAt',
};

function taskReducer(state, action) {
  switch (action.type) {
    case 'GET_TASKS_REQUEST':
      return { ...state, loading: true, error: null };
    case 'GET_TASKS_SUCCESS':
      return {
        ...state,
        tasks: action.payload.tasks,
        pagination: {
          currentPage: action.payload.currentPage,
          totalPages: action.payload.totalPages,
          totalTasks: action.payload.totalTasks,
        },
        loading: false,
        error: null,
      };
    case 'GET_TASKS_FAIL':
      return { ...state, loading: false, error: action.payload };
    case 'CREATE_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) => (task._id === action.payload._id ? action.payload : task)),
      };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter((task) => task._id !== action.payload) };
    case 'SET_SEARCH':
      return { ...state, search: action.payload };
    case 'SET_FILTER':
      return { ...state, [action.payload.field]: action.payload.value };
    case 'SET_SORT':
      return { ...state, sort: action.payload };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
}

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const fetchTasks = async (page = 1) => {
    dispatch({ type: 'GET_TASKS_REQUEST' });
    try {
      const query = new URLSearchParams({
        page,
        limit: 10,
        ...(state.search ? { search: state.search } : {}),
        ...(state.status ? { status: state.status } : {}),
        ...(state.priority ? { priority: state.priority } : {}),
        ...(state.sort ? { sort: state.sort } : {}),
      }).toString();

      const response = await api.get(`/api/tasks?${query}`);
      dispatch({ type: 'GET_TASKS_SUCCESS', payload: response.data });
    } catch (error) {
      dispatch({ type: 'GET_TASKS_FAIL', payload: error.response?.data?.message || 'Failed to load tasks' });
    }
  };

  const createTask = async (taskData) => {
    try {
      const response = await api.post('/api/tasks', taskData);
      dispatch({ type: 'CREATE_TASK', payload: response.data });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Unable to create task');
    }
  };

  const updateTask = async (taskId, taskData) => {
    try {
      const response = await api.put(`/api/tasks/${taskId}`, taskData);
      dispatch({ type: 'UPDATE_TASK', payload: response.data });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Unable to update task');
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await api.delete(`/api/tasks/${taskId}`);
      dispatch({ type: 'DELETE_TASK', payload: taskId });
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Unable to delete task');
    }
  };

  return (
    <TaskContext.Provider value={{ ...state, fetchTasks, createTask, updateTask, deleteTask, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}
