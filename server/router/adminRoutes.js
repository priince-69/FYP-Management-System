import express from "express";
import {
    createStudent,
    updateStudent,
    deleteStudent,
    createTeacher,
    updateTeacher,
    deleteTeacher,
    getAllUsers,
    getAllProjects,
    getDashboardStats,
    assignSupervisor,
    getProject,
    updateProjectStatus
} from "../controllers/adminController.js";
import { isAuthenticated, isAuthorized } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/create-student", isAuthenticated, isAuthorized("admin"), createStudent);

router.put("/update-student/:id", isAuthenticated, isAuthorized("admin"), updateStudent);
router.delete("/delete-student/:id", isAuthenticated, isAuthorized("admin"), deleteStudent);


router.post("/create-teacher", isAuthenticated, isAuthorized("admin"), createTeacher);

router.put("/update-teacher/:id", isAuthenticated, isAuthorized("admin"), updateTeacher);
router.delete("/delete-teacher/:id", isAuthenticated, isAuthorized("admin"), deleteTeacher);


router.get("/projects",isAuthenticated,isAuthorized("admin"),getAllProjects)

router.get("/fetch-dashboard-stats", isAuthenticated, isAuthorized("admin"), getDashboardStats )

router.get("/users",isAuthenticated,isAuthorized("admin"),getAllUsers)
router.post("/assign-supervisor",isAuthenticated,isAuthorized("admin"),assignSupervisor)


router.get("/project/:id",isAuthenticated,isAuthorized("admin"),getProject)
router.put("/project/:id",isAuthenticated,isAuthorized("admin"),updateProjectStatus)
 



export default router;