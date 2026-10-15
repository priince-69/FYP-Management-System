import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";

// export const submitProjectProposal = createAsyncThunk(
//   "student/submitProjectProposal",
//   async (proposalData, { rejectWithValue }) => {
//     try {
//       const response = await axiosInstance.post(
//         "/student/project-proposal",
//         proposalData
//       );
//       toast.success("Project proposal submitted successfully");
//       return response.data.data?.project || response.data.data;
//     }

//     catch (error) {

//      toast.error("Failed to submit project proposal: " + (error.response?.data?.message || error.message));
//      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
//     }
// });

export const submitProjectProposal = createAsyncThunk(
  "student/submitProjectProposal",

  async (proposalData, thunkAPI) => {
    try {
      const response = await axiosInstance.post(
        "/student/project-proposal",
        proposalData,
      );

      toast.success(
        response.data.message || "Project proposal submitted successfully",
      );

      return response.data.data?.project;
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to submit project proposal";

      toast.error(message);

      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const getStudentProject = createAsyncThunk(
  "student/getStudentProject",

  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get("/student/project");

      return response.data.data.project;
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to fetch student project";

      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const fetchProject = createAsyncThunk(
  "student/fetchproject",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get("/student/project");
      return res.data.data?.project;
    } catch (error) {
      toast.error(error.response.data.message || "Failed to fetch project");
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  },
);

export const getSupervisor = createAsyncThunk(
  "student/getSupervisor",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get("/student/supervisor");
      return res.data.data?.supervisor;
    } catch (error) {
      toast.error(error.response.data.message || "Failed to fetch supervisor");
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  },
);

export const fetchAllSupervisor = createAsyncThunk(
  "student/fetchAllSupervisor",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get("/student/fetch-supervisors");
      return res.data.data?.supervisors;
    } catch (error) {
      toast.error(
        error.response.data.message || "Failed to fetch available supervisor",
      );
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  },
);

export const requestSupervisor = createAsyncThunk(
  "student/requestSupervisor",
  async (data, thunkAPI) => {
    try {
      const res = await axiosInstance.post("/student/request-supervisor", data);
      thunkAPI.dispatch(getSupervisor())
      return res.data.data?.request;
    } catch (error) {
      toast.error(
        error.response.data.message || "Failed to request supervisor",
      );
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  },
);


export const uploadFiles = createAsyncThunk(
  "student/uploadFiles",
  async (data, thunkAPI) => {
    try {
       const form = new FormData();
       for(const file of files) form.append("files", file);
       const res = await axiosInstance.post(`/student/upload/${projectId}`, form, {
        headers:{
          "Content-Type" : "multipart/form-data",
        }
       })
       toast.success(res.data.message || "Files uploaded successfully")
       return res.data.data.project || res.data;
    } catch (error) {
      toast.error(
        error.response.data.message || "Failed to upload files",
      );
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  },
);

const studentSlice = createSlice({
  name: "student",
  initialState: {
    project: null,
    files: [],
    supervisors: [],
    dashboardStats: [],
    supervisor: null,
    deadlines: [],
    feedback: [],
    status: null,
    isProjectLoading: false,
    projectError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getStudentProject.pending, (state) => {
        state.isProjectLoading = true;
        state.projectError = null;
      })

      .addCase(getStudentProject.fulfilled, (state, action) => {
        state.isProjectLoading = false;
        state.project = action.payload;
      })

      .addCase(getStudentProject.rejected, (state, action) => {
        state.isProjectLoading = false;
        state.projectError = action.payload;
      })

      .addCase(submitProjectProposal.fulfilled, (state, action) => {
        state.project = action.payload?.project || action.payload;
      })

      .addCase(fetchProject.fulfilled, (state, action) => {
        state.project = action.payload?.project || action.payload || null;
      })

      .addCase(getSupervisor.fulfilled, (state, action) => {
        state.supervisor = action.payload?.supervisor || action.payload || null;
      })

      .addCase(fetchAllSupervisor.fulfilled, (state, action) => {
        state.supervisors = action.payload?.supervisors || action.payload || [];
      })

      .addCase(uploadFiles.fulfilled, (state, action) => {
        const newFiles = action.payload?.project?.files || action.payload || [];
        state.files = [...state.files, ...newFiles];
      });
  },
});

export default studentSlice.reducer;
