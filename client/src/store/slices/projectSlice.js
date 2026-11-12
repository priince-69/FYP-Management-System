 import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";


export const downloadProjectFile = createAsyncThunk(
  "downloadProjectFile",
  async ({ projectId, fileId }, thunkAPI) => {
    try {
      const res = await axiosInstance.get(
        `/project/${projectId}/files/${fileId}/download`,
        { responseType: "blob" }
      );

      return {
        blob: res.data,
        projectId,
        fileId,
      };

    } catch (error) {
      let message = "Failed to download file";

      const responseData = error.response?.data;

      if (responseData instanceof Blob) {
        try {
          const errorText = await responseData.text();
          const errorData = JSON.parse(errorText);
          message = errorData.message || errorData.error || message;
        } catch {
          // Keep default error message
        }
      } else {
        message = responseData?.message || message;
      }

      return thunkAPI.rejectWithValue(message);
    }
  }
);


const projectSlice = createSlice({
  name: "project",
  initialState: {
    projects: [],
    selected: null,
  },
  reducers: {},
  extraReducers: (builder) => {},
});

export default projectSlice.reducer;
