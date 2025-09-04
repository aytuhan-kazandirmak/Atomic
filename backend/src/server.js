import express from "express";
import boardsRoutes from "./routes/boardsRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5001;

//middleware
app.use(express.json());

app.use(rateLimiter);

app.use("/api/boards", boardsRoutes);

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
