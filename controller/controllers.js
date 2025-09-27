import express from "express";
import bcrypt from "bcrypt";
import { db } from "../app.js";
import { ObjectId } from "mongodb";
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");

export const loginPage = (req, res) => {
    res.render("login");
};
export const signupPage = async (req, res) => {
    res.render("signup");
};
export const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const existingUser = await db.collection("users").findOne({ email, username });

        if (existingUser) {
            return res.send("user already exists");
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        db.collection("users").insertOne({ username, email, role: "user", status: "active", password: hashedPassword });

        res.render("signups");
    } catch (err) {
        res.send(err);
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await db.collection("users").findOne({ email });
        console.log(user);

        if (!user) {
            return res.send("invalid username ");
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.send("invalid password");
        }
        req.session.user = {
            id: user._id,
            role: user.role,
            user: user.username,
        };
        res.redirect("/home");
    } catch (err) {
        res.status(500).send("error in logging");
    }
};
export const homePage = (req, res) => {
    res.render("home");
};

export const logoutuser = (req, res) => {
    if (req.session.user) {
        req.session.destroy();
        res.redirect("/login");
    }
};

export const adminlog = (req, res) => {
    res.render("admin");
};

export const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const adminUser = await db.collection("users").findOne({ email });

        if (!adminUser) {
            return res.send("invalid  username or password");
        }
        const match = await bcrypt.compare(password, adminUser.password);
        if (!match) {
            return res.send("invalid username or password");
        }
        req.session.adminUser = {
            id: adminUser._id,
            user: adminUser.username,
            role: adminUser.role,
        };
        res.redirect("/admin/dashboard");
    } catch (err) {
        console.log(err);
        res.status(500).send("admin login error");
    }
};
export const displayUsers = async (req, res) => {
    try {
        const allUsers = await db.collection("users").find().toArray();

        res.render("dashboard", { allUsers });
    } catch (err) {
        res.send("error loading dashboard");
    }
};

export const enableUser = async (req, res) => {
    try {
        const userId = req.params.id;
        await db.collection("users").updateOne({ _id: new ObjectId(userId) }, { $set: { status: "active" } });

        res.redirect("/admin/dashboard");
    } catch (err) {
        res.send("error user enable");
    }
};
export const disableUser = async (req, res) => {
    const userId = req.params.id;
    await db.collection("users").updateOne({ _id: new ObjectId(userId) }, { $set: { status: "inactive" } });
    res.redirect("/admin/dashboard");
};

export const logoutadmin = (req, res) => {
    if (req.session.adminUser) {
        req.session.destroy();
        res.redirect("/login/admin");
    }
};
