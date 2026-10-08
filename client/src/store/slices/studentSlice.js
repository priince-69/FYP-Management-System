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
        proposalData
      );

      toast.success(
        response.data.message ||
          "Project proposal submitted successfully"
      );

      return response.data.data?.project;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Failed to submit project proposal";

      toast.error(message);

      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const getStudentProject = createAsyncThunk(
  "student/getStudentProject",

  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get(
        "/student/project"
      );

      return response.data.data.project;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Failed to fetch student project";

      return thunkAPI.rejectWithValue(message);
    }
  }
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
  });
   },
});

export default studentSlice.reducer;
