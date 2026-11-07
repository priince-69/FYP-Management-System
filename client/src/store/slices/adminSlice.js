import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";

export const createStudent = createAsyncThunk("createStudent", async (data, thunkAPI) => {
  try {
    const res = await axiosInstance.post("/admin/create-student", data);
    toast.success(res.data.message || "Student created successfully");
    return res.data.data.user;

  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to create student"
    )
    return thunkAPI.rejectWithValue(error.response?.data?.message)
  }
})

export const updateStudent = createAsyncThunk("updateStudent", async ({ id, data }, thunkAPI) => {
  try {
    const res = await axiosInstance.put(`/admin/update-student/${id}`, data);
    toast.success(res.data.message || "Student updated successfully");
    return res.data.data.user;

  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to update student"
    )
    return thunkAPI.rejectWithValue(error.response?.data?.message)
  }
})

export const deleteStudent = createAsyncThunk("deleteStudent", async (id, thunkAPI) => {
  try {
    const res = await axiosInstance.delete(`/admin/delete-student/${id}`);
    toast.success(res.data.message || "Student deleted successfully");
    return id;

  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to  delete student"
    )
    return thunkAPI.rejectWithValue(error.response?.data?.message)
  }
})

export const createTeacher = createAsyncThunk("createTeacher", async (data, thunkAPI) => {
  try {
    const res = await axiosInstance.post("/admin/create-teacher", data);
    toast.success(res.data.message || " Teacher created successfully");
    return res.data.data.user;

  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to create  teacher"
    )
    return thunkAPI.rejectWithValue(error.response?.data?.message)
  }
})

export const updateTeacher = createAsyncThunk("updateTeacher", async ({ id, data }, thunkAPI) => {
  try {
    const res = await axiosInstance.put(`/admin/update-teacher/${id}`, data);
    toast.success(res.data.message || "Teacher updated successfully");
    return res.data.data.user;

  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to update teacher"
    )
    return thunkAPI.rejectWithValue(error.response?.data?.message)
  }
})

export const deleteTeacher = createAsyncThunk("deleteTeacher", async (id, thunkAPI) => {
  try {
    const res = await axiosInstance.delete(`/admin/delete-teacher/${id}`);
    toast.success(res.data.message || "Teacher deleted successfully");
    return id;

  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to  delete teacher"
    )
    return thunkAPI.rejectWithValue(error.response?.data?.message)
  }
})


export const getAllUsers = createAsyncThunk("getAllUsers", async (_, thunkAPI) => {
  try {
    const res = await axiosInstance.get(`/admin/users`);
    return res.data.data.users;

  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to fetch users"
    )
    return thunkAPI.rejectWithValue(error.response?.data?.message)
  }
})


export const getAllProjects = createAsyncThunk("getAllProjects", async (_, thunkAPI) => {
  try {
    const res = await axiosInstance.get(`/admin/projects`);
    return res.data.data.projects;
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to fetch projects");
    return thunkAPI.rejectWithValue(error.response?.data?.message);
  }
})


export const getDashboardStats = createAsyncThunk(
  "getDashboardStats",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get(
        "/admin/fetch-dashboard-stats"
      );

      return res.data.data.stats;
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed to fetch admin dashboard stats"
      );

      return thunkAPI.rejectWithValue(
        error.response?.data?.message
      );
    }
  }
);


export const assignSupervisor = createAsyncThunk(
  "assignSupervisor",
  async (data, thunkAPI) => {
    try {
      const res = await axiosInstance.post(
        "/admin/assign-supervisor",
        data
      );

      toast.success(res.data.message);
      return res.data.data;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to assign supervisor"
      );

      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to assign supervisor"
      );
    }
  }
);


export const approveProject = createAsyncThunk(
  "approveProject",
  async (id, thunkAPI) => {
    try {
      const res = await axiosInstance.put(`/admin/project/${id}`, {
        status: "approved",
      });

      toast.success(res.data.message || "Project approved successfully");

      return id;
    } catch (error) {
      toast.error(
        error.response.data.message || "Failed to approve project"
      );

      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

export const rejectProject = createAsyncThunk(
  "rejectProject",
  async (id, thunkAPI) => {
    try {
      const res = await axiosInstance.put(`/admin/project/${id}`, {
        status: "rejected",
      });

      toast.success(res.data.message || "Project rejected successfully");

       return id;
    } catch (error) {
      toast.error(
        error.response.data.message || "Failed to reject project"
      );

      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);


export const getProject = createAsyncThunk(
  "getProject",
  async (id, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`/admin/project/${id}`);

      return res.data.data?.project || res.data.data || res.data;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch project"
      );

      return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    students: [],
    teachers: [],
    projects: [],
    users: [],
    stats: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // ================= CREATE STUDENT =================
    builder
      .addCase(createStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createStudent.fulfilled, (state, action) => {
        state.loading = false;

        state.users.push(action.payload);
      })
      .addCase(createStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= UPDATE STUDENT =================
      .addCase(updateStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateStudent.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.users.findIndex(
          (user) => user._id === action.payload._id
        );

        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })

      .addCase(updateStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= DELETE STUDENT =================
      .addCase(deleteStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.loading = false;

        state.users = state.users.filter(
          (user) => user._id !== action.payload
        );
      })
      .addCase(deleteStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= CREATE TEACHER =================
      .addCase(createTeacher.fulfilled, (state, action) => {
        state.loading = false;
        state.users.push(action.payload);
      })

      // ================= UPDATE TEACHER =================
      .addCase(updateTeacher.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.users.findIndex(
          (user) => user._id === action.payload._id
        );

        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })

      // ================= DELETE TEACHER =================
      .addCase(deleteTeacher.fulfilled, (state, action) => {
        state.loading = false;

        state.users = state.users.filter(
          (user) => user._id !== action.payload
        );
      })

      // ================= GET ALL USERS =================
      .addCase(getAllUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(getAllUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= GET ALL PROJECTS =================
      .addCase(getAllProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload;
      })
      .addCase(getAllProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getDashboardStats.fulfilled, (state, action) => {
        state.stats = action.payload
      })
      .addCase(approveProject.fulfilled, (state, action) => {
        const projectId = action.payload;

        state.projects = state.projects.map((p) =>
          p._id === projectId ? { ...p, status: "approved" } : p
        );
      })
      .addCase(rejectProject.fulfilled, (state, action) => {
        const projectId = action.payload;

        state.projects = state.projects.map((p) =>
          p._id === projectId ? { ...p, status: "rejected" } : p
        );
      });

  },
});

export default adminSlice.reducer;
