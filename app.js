import express from "express";
import session from "express-session";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";
import userAuth from "./routes/userRoutes.js";
import MongoStore from "connect-mongo";

dotenv.config();
const app = express();
let db;

const url = process.env.Mongo_url;
const client = new MongoClient(url);

//  Connect to MongoDB
async function connectdb() {
    await client.connect();
    db = client.db("userDb");
    console.log("MongoDB connected");
}

// Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Sessions
app.use(
    session({
        secret: process.env.SECRET_KEY || "myscret",
        resave: false,
        saveUninitialized: false,

        // session connect

        store: MongoStore.create({
            client: client,
            dbName: "userDb",
            collectionName: "sessions",
        }),
        cookie: {
            maxAge: 1000 * 60 * 60, // cookie time 1 hour
            httpOnly: true,
        },
    })
);

// Routes for all routes

app.use("/", userAuth);

// Start server

connectdb()
    .then(() => {
        app.listen(process.env.PORT || 3000, () => {
            console.log("Server running ");
        });
    })
    .catch((err) => console.error("DB connection failed:", err));

// export to controllers

export { db };
