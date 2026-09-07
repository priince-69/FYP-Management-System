import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";

export const login = createAsyncThunk("login", async (data, thunkAPI) => {
  try {
    const response = await axiosInstance.post("/auth/login",data);

    toast.success(response.data.message);
    return response.data.user;
  } catch (error) {
    toast.error(error.response.data.message);
    return thunkAPI.rejectWithValue(error.response.data.message);
  }

})

export const forgotPassword = createAsyncThunk("auth/forgot-password", async (email, thunkAPI) => {
  try {
    const response = await axiosInstance.post("/auth/forgot-password", {email});

    toast.success(response.data.message);
    return null;
  } catch (error) {
    toast.error(error.response.data.message);
    return thunkAPI.rejectWithValue(error.response.data.message);
  }

})

export const resetPassword = createAsyncThunk("auth/reset-password", async ({token, password, confirmPassword}, thunkAPI) => {
  try {
    const response = await axiosInstance.put(`/auth/reset-password/${token}`, {password, confirmPassword});

    toast.success(response.data.message);
    return response.data.user;
  } catch (error) {
    toast.error(error.response.data.message || "Failed to reset password");
    return thunkAPI.rejectWithValue(error.response.data.message);
  }

})

export const getUserProfile = createAsyncThunk("auth/profile", async (_, thunkAPI) => {
  try {
    const response = await axiosInstance.get("/auth/profile");

    return response.data.user;
  } catch (error) {
    return thunkAPI.rejectWithValue(
  error.response?.data?.message || "Not authenticated"
);
  }

})


export const logout = createAsyncThunk("auth/logout", async (_, thunkAPI) => {
  try {
    const response = await axiosInstance.get("/auth/logout");
    return null;
  } catch (error) {
    toast.error(error.response.data.message || "Failed to logout");

    return thunkAPI.rejectWithValue(error.response.data.message ||  "Failed to logout");
  }

})



const authSlice = createSlice({
  name: "auth",
  initialState: {
    authUser: null,
    isSigningUp: false,
    isLoggingIn: false,
    isUpdatingProfile: false,
    isUpdatingPassword: false,
    isRequestingForToken: false,
    isCheckingAuth: true,
  },

  extraReducers: (builder) => {
  builder

    // LOGIN
    .addCase(login.pending, (state) => {
      state.isLoggingIn = true;
    })
    .addCase(login.fulfilled, (state, action) => {
      state.isLoggingIn = false;
      state.authUser = action.payload;
    })
    .addCase(login.rejected, (state) => {
      state.isLoggingIn = false;
    })

    // GET USER PROFILE
    .addCase(getUserProfile.pending, (state) => {
      state.isCheckingAuth = true;
      state.authUser = null;
    })
    .addCase(getUserProfile.fulfilled, (state, action) => {
      state.isCheckingAuth = false;
      state.authUser = action.payload;
    })
    .addCase(getUserProfile.rejected, (state) => {
      state.isCheckingAuth = false;
      state.authUser = null;
    })

    // LOGOUT
    .addCase(logout.fulfilled, (state) => {
      state.authUser = null;
    })
    .addCase(logout.rejected, (state) => {
      // keep current user
    })

    // FORGOT PASSWORD
    .addCase(forgotPassword.pending, (state) => {
      state.isRequestingForToken = true;
    })
    .addCase(forgotPassword.fulfilled, (state) => {
      state.isRequestingForToken = false;
    })
    .addCase(forgotPassword.rejected, (state) => {
      state.isRequestingForToken = false;
    })

    // RESET PASSWORD
    .addCase(resetPassword.pending, (state) => {
      state.isUpdatingPassword = true;
    })
    .addCase(resetPassword.fulfilled, (state, action) => {
      state.isUpdatingPassword = false;
      state.authUser = action.payload;
    })
    .addCase(resetPassword.rejected, (state) => {
      state.isUpdatingPassword = false;
    });
}
});

export default authSlice.reducer;
