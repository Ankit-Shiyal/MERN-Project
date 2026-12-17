import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

export async function getAllTasks() {
  try {
    const res = await axios.get(`${BASE_URL}`);
    return res.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
}

export async function addTask(taskData) {
  try {
    const res = await axios.post(`${BASE_URL}`, taskData);
    if (res.status !== 201) {
      throw new Error("Failed to add task");
    }
    return res.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
}

export async function deleteTask(id) {
  try {
    const res = await axios.delete(`${BASE_URL}/${id}`);
    if (res.status !== 200) {
      throw new Error("Failed to delete task");
    }
    return res.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
}