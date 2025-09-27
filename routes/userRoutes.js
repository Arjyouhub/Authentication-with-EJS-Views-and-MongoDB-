import express from "express";
import {
    signupPage,
    loginPage,
    registerUser,
    homePage,
    loginUser,
    adminlog,
    adminLogin,
    logoutadmin,
    enableUser,
    logoutuser,
    displayUsers,
    disableUser,
} from "../controller/controllers.js";
import { isAuth, adminAuth } from "../model/middlewares.js";

const router = express.Router();

//  user routes

router.get("/signup", signupPage);
router.get("/login", loginPage);
router.post("/signup", registerUser);
router.post("/home", loginUser);
router.get("/home", isAuth, homePage);
router.post("/logout", logoutuser);

// admin routes

router.get("/login/admin", adminlog);
router.post("/login/admin", adminLogin);
router.get("/admin/dashboard", adminAuth, displayUsers);

// enable/disable routes
router.post("/admin/dashboard/disable/:id", disableUser);
router.post("/admin/dashboard/enable/:id", enableUser);

// admin logout route

router.post("/logoutadmin", adminAuth, logoutadmin);

export default router;
