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

// export const getSupervisor = createAsyncThunk(
//   "student/getSupervisors",
//   async (_, thunkAPI) => {
//     try {
//       const res = await axiosInstance.get("/student/supervisors");
//       return res.data.data?.supervisors;
//     } catch (error) {
//       toast.error(error.response.data.message || "Failed to fetch supervisors");
//       return thunkAPI.rejectWithValue(error.response.data.message);
//     }
//   },
// );



export const getSupervisor = createAsyncThunk(
  "student/getSupervisor",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get("/student/supervisors");

      console.log("Current supervisor API response:", res.data);

      return res.data.data?.supervisor ?? null;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch supervisor";

      console.error("Fetch supervisor error:", error);
      toast.error(message);

      return thunkAPI.rejectWithValue(message);
    }
  }
);

// export const fetchAllSupervisor = createAsyncThunk(
//   "student/fetchAllSupervisor",
//   async (_, thunkAPI) => {
//     try {
//       const res = await axiosInstance.get("/student/fetch-supervisors");
//       return res.data.data?.supervisors;
//     } catch (error) {
//       toast.error(
//         error.response.data.message || "Failed to fetch available supervisor",
//       );
//       return thunkAPI.rejectWithValue(error.response.data.message);
//     }
//   },
// );


export const fetchAllSupervisor = createAsyncThunk(
  "student/fetchAllSupervisor",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get(
        "/student/fetch-supervisors"
      );

      const supervisors = res.data.data?.supervisors;

      return Array.isArray(supervisors) ? supervisors : [];
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch available supervisors";

      toast.error(message);

      return thunkAPI.rejectWithValue(message);
    }
  }
);



// export const requestSupervisor = createAsyncThunk(
//   "student/requestSupervisor",
//   async (data, thunkAPI) => {
//     try {
//       const res = await axiosInstance.post("/student/request-supervisor", data);
//       thunkAPI.dispatch(getSupervisor())
//       toast.success(
//         res.data.message || "Supervisor request sent successfully",
//       );
//       return res.data.data?.request;
//     } catch (error) {
//       toast.error(
//         error.response.data.message || "Failed to request supervisor",
//       );
//       return thunkAPI.rejectWithValue(error.response.data.message);
//     }
//   },
// );


// export const uploadFiles = createAsyncThunk(
//   "student/uploadFiles",
//   async (data, thunkAPI) => {
//     try {
//        const form = new FormData();
//        for(const file of files) form.append("files", file);
//        const res = await axiosInstance.post(`/student/upload/${projectId}`, form, {
//         headers:{
//           "Content-Type" : "multipart/form-data",
//         }
//        })
//        toast.success(res.data.message || "Files uploaded successfully")
//        return res.data.data.project || res.data;
//     } catch (error) {
//       toast.error(
//         error.response.data.message || "Failed to upload files",
//       );
//       return thunkAPI.rejectWithValue(error.response.data.message);
//     }
//   },
// );

export const requestSupervisor = createAsyncThunk(
  "student/requestSupervisor",
  async (data, thunkAPI) => {
    try {
      const res = await axiosInstance.post(
        "/student/request-supervisor",
        data
      );

      return res.data.data?.request;

    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to request supervisor.";

      return thunkAPI.rejectWithValue(message);
    }
  }
);


export const uploadFiles = createAsyncThunk(
  "student/uploadFiles",
  async ({ projectId, files }, thunkAPI) => {
    try {
      const form = new FormData();

      files.forEach((file) => {
        form.append("files", file);
      });

      const res = await axiosInstance.post(
        `/student/upload/${projectId}`,
        form
      );

      return res.data?.data?.project ?? res.data?.data ?? res.data;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to upload files";

      return thunkAPI.rejectWithValue(message);
    }
  }
);



export const fetchDashboardStats = createAsyncThunk(
  "fetchDashboardStats",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get("/student/fetch-dashboard-stats");
      return res.data.data || res.data;
    } catch (error) {
      toast.error(error.response.data.message || "Failed to fetch dashboard stats");
      return thunkAPI.rejectWithValue(error.response.data.message);

    }
  },
);



export const  getFeedback = createAsyncThunk(
  "getFeedback",
  async (projectId, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`/student/feedback/${projectId}`);
      return res.data.data?.feedback || res.data.data || res.data;
    } catch (error) {
      toast.error(error.response.data.message || "Failed to fetch feedback");
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  },
);


// export const downloadFile = createAsyncThunk(
//   "downloadFile",
//   async ({projectId, fileId}, thunkAPI) => {
//     try {
//       const res = await axiosInstance.get(`/student/download/${projectId}/${fileId}`,
//         {
//           responseType: "blob",
//         }
//       );
//        return {blob: res.data, projectId, fileId};
//     }catch (error) {
//       toast.error(error.response?.data?.message || "Failed to download file");
//       return thunkAPI.rejectWithValue(error.response?.data?.message);
//     }
//   },
// );




export const downloadFile = createAsyncThunk(
  "downloadFile",
  async ({ projectId, fileId }, thunkAPI) => {
    try {
      const res = await axiosInstance.get(
        `/student/download/${projectId}/${fileId}`,
        { responseType: "blob" }
      );

      return {
        blob: res.data,
        projectId,
        fileId,
      };
    } catch (error) {
      let message = "Failed to download file";

      const data = error.response?.data;

      if (data instanceof Blob) {
        try {
          const errorData = JSON.parse(await data.text());
          message = errorData.message || message;
        } catch {
          // Keep default message
        }
      } else {
        message = data?.message || error.message || message;
      }

      // Do not display toast here.
      // Error notification is handled centrally.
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
      })

      .addCase(submitProjectProposal.fulfilled, (state, action) => {
        state.project = action.payload?.project || action.payload;
      })

   .addCase(fetchProject.fulfilled, (state, action) => {
  const project = action.payload?.project || action.payload || null;

  state.project = project;
  state.files = project?.files || [];
})

      .addCase(getSupervisor.fulfilled, (state, action) => {
        state.supervisor = action.payload?.supervisor || action.payload || null;
      })

      .addCase(fetchAllSupervisor.fulfilled, (state, action) => {
        state.supervisors = action.payload?.supervisors || action.payload || [];
      })
      
      .addCase(uploadFiles.fulfilled, (state, action) => {
  state.project = action.payload;
  state.files = action.payload?.files || [];
})

      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.dashboardStats = action.payload || [];
      })

      .addCase(getFeedback.fulfilled, (state, action) => {
        state.feedback = action.payload || [];
      })
      
      
  },
});

export default studentSlice.reducer;
