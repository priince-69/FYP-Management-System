// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { useEffect } from "react";

// // Auth Pages
// import LoginPage from "./pages/auth/LoginPage";
// import ForgotPassword from "./pages/auth/ForgotPassword";
// import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

// // Dashboard Layouts
// import DashboardLayout from "./components/layout/DashboardLayout";

// // Student Pages
// import StudentDashboard from "./pages/student/StudentDashboard";
// import SubmitProposal from "./pages/student/SubmitProposal";
// import UploadFiles from "./pages/student/UploadFiles";
// import SupervisorPage from "./pages/student/SupervisorPage";
// import FeedbackPage from "./pages/student/FeedbackPage";
// import NotificationsPage from "./pages/student/NotificationPage";
// // Teacher Pages
// import TeacherDashboard from "./pages/teacher/TeacherDashboard";
// import PendingRequests from "./pages/teacher/PendingRequests";
// import AssignedStudents from "./pages/teacher/AssignedStudents";
// import TeacherFiles from "./pages/teacher/TeacherFiles";

// // Admin Pages
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import ManageStudents from "./pages/admin/ManageStudents";
// import ManageTeachers from "./pages/admin/ManageTeachers";
// import AssignSupervisor from "./pages/admin/AssignSupervisor";
// import DeadlinesPage from "./pages/admin/DeadlinesPage";
// import ProjectsPage from "./pages/admin/ProjectsPage";
// import { useDispatch, useSelector } from "react-redux";
// import { ToastContainer } from "react-toastify";
// import { Loader } from "lucide-react";
// import { getUserProfile } from "./store/slices/authSlice";
// import { getAllUsers, getAllProjects } from "./store/slices/adminSlice";

// const App = () => {
//   const { authUser, isCheckingAuth } = useSelector((state) => state.auth);
//   const dispatch = useDispatch();

//   useEffect(() => {
//     dispatch(getUserProfile());
//   }, [dispatch]);

//   useEffect(()=>{
//     if(authUser?.role === "admin"){
//       dispatch(getAllUsers())
//       dispatch(getAllProjects())
//     }
//   }, [authUser])

//   const ProtectedRoute = ({ children, allowedRoles }) => {
//     if (!authUser) {
//       return <Navigate to="/login" replace />;
//     }

//     if (
//       allowedRoles?.length &&
//       authUser?.role &&
//       !allowedRoles.includes(authUser.role)
//     ) {
//       const redirectPath =
//         authUser.role === "admin"
//           ? "/admin"
//           : authUser.role === "teacher"
//             ? "/teacher"
//             : "/student";

//       return <Navigate to={redirectPath} replace />;
//     }
//     return children;
//   };

//   if (isCheckingAuth && !authUser) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <Loader className="size-10 animate-spin" />
//       </div>
//     );
//   }

//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Auth Routes */}
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/student/login" element={<Navigate to="/login" replace />} />
//         <Route path="/admin/login" element={<Navigate to="/login" replace />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//         <Route path="/reset-password" element={<ResetPasswordPage />} />

//         {/* Admin Routes  */}

//         <Route
//           path="/admin"
//           element={
//             <ProtectedRoute allowedRoles={["admin"]}>
//               <DashboardLayout userRole={"admin"} />
//             </ProtectedRoute>
//           }
//         >
//           <Route index element={<AdminDashboard />} />

//           <Route path="students" element={<ManageStudents />} />
//           <Route path="teachers" element={<ManageTeachers />} />

//           <Route path="assign-supervisor" element={<AssignSupervisor />} />
//           <Route path="deadlines" element={<DeadlinesPage />} />
//           <Route path="projects" element={<ProjectsPage />} />
//         </Route>

//         {/*  student Routes  */}

//         <Route
//           path="/student"
//           element={
//             <ProtectedRoute allowedRoles={["student"]}>
//               <DashboardLayout userRole={"student"} />
//             </ProtectedRoute>
//           }
//         >
//           <Route index element={<StudentDashboard />} />

//           <Route path="submit-proposal" element={<SubmitProposal />} />
//           <Route path="upload-files" element={<UploadFiles />} />

//           <Route path="supervisor" element={<SupervisorPage />} />
//           <Route path="feedback" element={<FeedbackPage />} />
//           <Route path="notifications" element={<NotificationsPage />} />
//         </Route>


//       </Routes>
//       <ToastContainer theme="dark" />
//     </BrowserRouter>
//   );
// };

// export default App;



import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import { Loader } from "lucide-react";

// Auth Pages
import LoginPage from "./pages/auth/LoginPage";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

// Dashboard Layout
import DashboardLayout from "./components/layout/DashboardLayout";

// Student Pages
import StudentDashboard from "./pages/student/StudentDashboard";
import SubmitProposal from "./pages/student/SubmitProposal";
import UploadFiles from "./pages/student/UploadFiles";
import SupervisorPage from "./pages/student/SupervisorPage";
import FeedbackPage from "./pages/student/FeedbackPage";
import NotificationsPage from "./pages/student/NotificationPage";

// Teacher Pages
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import PendingRequests from "./pages/teacher/PendingRequests";
import AssignedStudents from "./pages/teacher/AssignedStudents";
import TeacherFiles from "./pages/teacher/TeacherFiles";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageTeachers from "./pages/admin/ManageTeachers";
import AssignSupervisor from "./pages/admin/AssignSupervisor";
import DeadlinesPage from "./pages/admin/DeadlinesPage";
import ProjectsPage from "./pages/admin/ProjectsPage";

// Redux Actions
import { getUserProfile } from "./store/slices/authSlice";
import {
  getAllUsers,
  getAllProjects,
} from "./store/slices/adminSlice";

const App = () => {
  const { authUser, isCheckingAuth } = useSelector(
    (state) => state.auth
  );

  const dispatch = useDispatch();

  // Check the current user's authentication status
  useEffect(() => {
    dispatch(getUserProfile());
  }, [dispatch]);

  // Fetch admin data when an admin is authenticated
  // useEffect(() => {
  //   if (authUser?.role === "admin") {
  //     dispatch(getAllUsers());
  //     dispatch(getAllProjects());
  //   }
  // }, [authUser, dispatch]);

  useEffect(() => {
  if (authUser?.role !== "admin") return;

  dispatch(getAllUsers());
  dispatch(getAllProjects());

  const intervalId = setInterval(() => {
    dispatch(getAllProjects());
  }, 15000);

  return () => clearInterval(intervalId);
}, [authUser, dispatch]);

  // Protect routes according to authentication and role
  const ProtectedRoute = ({ children, allowedRoles }) => {
    if (isCheckingAuth) {
      return (
        <div className="flex h-screen items-center justify-center">
          <Loader className="size-10 animate-spin" />
        </div>
      );
    }

    if (!authUser) {
      return <Navigate to="/login" replace />;
    }

    if (
      allowedRoles?.length &&
      !allowedRoles.includes(authUser.role)
    ) {
      const redirectPath =
        authUser.role === "admin"
          ? "/admin"
          : authUser.role === "teacher"
            ? "/teacher"
            : "/student";

      return <Navigate to={redirectPath} replace />;
    }

    return children;
  };

  // Show a loader while checking authentication
  if (isCheckingAuth) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader className="size-10 animate-spin" />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication Routes */}
        <Route path="/login" element={<LoginPage />} />

        {/* Redirect role-specific login URLs */}
        <Route
          path="/student/login"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/admin/login"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/teacher/login"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/reset-password"
          element={<ResetPasswordPage />}
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <DashboardLayout userRole="admin" />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="students" element={<ManageStudents />} />
          <Route path="teachers" element={<ManageTeachers />} />
          <Route
            path="assign-supervisor"
            element={<AssignSupervisor />}
          />
          <Route path="deadlines" element={<DeadlinesPage />} />
          <Route path="projects" element={<ProjectsPage />} />
        </Route>

        {/* Student Routes */}
        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <DashboardLayout userRole="student" />
            </ProtectedRoute>
          }
        >
          <Route index element={<StudentDashboard />} />
          <Route
            path="submit-proposal"
            element={<SubmitProposal />}
          />
          <Route path="upload-files" element={<UploadFiles />} />
          <Route path="supervisor" element={<SupervisorPage />} />
          <Route path="feedback" element={<FeedbackPage />} />
          <Route
            path="notifications"
            element={<NotificationsPage />}
          />
        </Route>

        {/* Teacher Routes */}
        <Route
          path="/teacher"
          element={
            <ProtectedRoute allowedRoles={["teacher"]}>
              <DashboardLayout userRole="teacher" />
            </ProtectedRoute>
          }
        >
          <Route index element={<TeacherDashboard />} />
          <Route
            path="pending-requests"
            element={<PendingRequests />}
          />
          <Route
            path="assigned-students"
            element={<AssignedStudents />}
          />
          <Route path="files" element={<TeacherFiles />} />
        </Route>

        {/* Redirect unknown URLs */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>

      <ToastContainer theme="dark" />
    </BrowserRouter>
  );
};

export default App;
 