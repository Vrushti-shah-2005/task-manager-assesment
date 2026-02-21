import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

// GET
export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async () => {
    const response = await axios.get(API_URL);
    return response.data;
  }
);

// POST
export const addTask = createAsyncThunk(
  "tasks/addTask",
  async (task) => {
    const response = await axios.post(API_URL, task);
    return response.data;
  }
);

// DELETE
export const deleteTask = createAsyncThunk(
  "tasks/deleteTask",
  async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  }
);

// UPDATE
export const updateTask = createAsyncThunk(
  "tasks/updateTask",
  async (task) => {
    const response = await axios.put(`${API_URL}/${task.id}`, task);
    return response.data;
  }
);

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [],
    search: "",
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.tasks = action.payload;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.tasks.unshift(action.payload);
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(
          (task) => task.id !== action.payload
        );
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(
          (task) => task.id === action.payload.id
        );
        state.tasks[index] = action.payload;
      });
  },
});

export const { setSearch } = taskSlice.actions;
export default taskSlice.reducer;
