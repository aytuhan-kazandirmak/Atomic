import mongoose from "mongoose";

const boardSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      reqired: true,
    },
    content: {
      type: String,
      reqired: true,
    },
  },
  { timestamps: true }
);

const Board = mongoose.model("Board", boardSchema);
export default Board;
