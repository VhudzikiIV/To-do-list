import axios from 'axios';//ndi murumiwa anobva ujia zwithu ca intr a vhuyisa ca server
import { Todo } from '../types/todo';

// ivhudza uri be ur fe i wanala gai
const API_BASE = 'http://localhost:5000/api';

export const getTodos = async (): Promise<Todo[]> => {
  const response = await axios.get(`${API_BASE}/todos`);
  return response.data;
};

export const createTodo = async (text: string): Promise<Todo> => {
  const response = await axios.post(`${API_BASE}/todos`, { text });
  return response.data;
};

export const updateTodo = async (id: number, updates: Partial<Todo>): Promise<Todo> => {
  const response = await axios.put(`${API_BASE}/todos/${id}`, updates);
  return response.data;
};

export const deleteTodo = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE}/todos/${id}`);
};