
import axios from "axios";

// Create a reusable API connection
const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json"
    }
});

// Get all tasks
export const getTasks = async () => {
    const response = await API.get("/tasks");
    return response.data;
};

// Create a task
export const createTask = async (taskData) => {
    const response = await API.post("/tasks", taskData);
    return response.data;
};

// Update a task
export const updateTask = async (id, taskData) => {
    const response = await API.put(`/tasks/${id}`, taskData);
    return response.data;
};

// Delete a task
export const deleteTask = async (id) => {
    const response = await API.delete(`/tasks/${id}`);
    return response.data;
};

export default API;
