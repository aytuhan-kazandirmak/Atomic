import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";

import boardsRoutes from "./routes/boardsRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5001;

const __dirname = path.resolve();

//middleware

if (process.env.NODE_ENV !== "production") {
  app.use(cors({ origin: "http://localhost:5173" }));
}

app.use(express.json()); // this middleware will parse JSON bodies: req.body

app.use(rateLimiter);

app.use("/api/boards", boardsRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server strated on PORT:", PORT);
  });
});

// app.get("/api/boards", (req, res) => {
//   // send the boards
//   res.status(200).send("you got 10 borads");
// });

// app.post("/api/boards", (req, res) => {
//   // create the boards
//   res.status(201).json({ message: "your boards has been created succesfully" });
// });

// app.put("/api/boards/:id", (req, res) => {
//   // update the boards
//   res.status(200).json({ message: "your boards has been updated succesfully" });
// });

// app.delete("/api/boards/:id", (req, res) => {
//   // update the boards
//   res.status(200).json({ message: "your boards has been deleted succesfully" });
// });
