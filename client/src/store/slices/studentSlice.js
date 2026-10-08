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
  },
  reducers: {},
  extraReducers: (builder) => { },
});

export default studentSlice.reducer;
