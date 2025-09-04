import Board from "../models/Board.js";

export async function getAllBoards(_, res) {
  try {
    const boards = await Board.find().sort({ createdAt: -1 });
    res.status(200).json(boards);
  } catch (error) {
    console.error("Error in getAllBoards controller", error);
    res.status(500).json({ message: "Internal server error!" });
  }
}
export async function getBoardById(req, res) {
  try {
    const board = await Board.findById(req.params.id);

    if (!board) return res.status(404).json({ message: "Board not found" });
    res.status(200).json(board);
  } catch (error) {
    console.error("Error in getBoardById controller", error);
    res.status(500).json({ message: "Internal server error!" });
  }
}

export async function createBoard(req, res) {
  try {
    const { title, content } = req.body;
    const newBoard = new Board({ title, content });

    await newBoard.save();

    res.status(201).json({ message: "Boards created succesfully" });
  } catch (error) {
    console.error("Error in createBoard controller", error);
    res.status(500).json({ message: "Internal server error!" });
  }
}

export async function updateBoard(req, res) {
  try {
    const { title, content } = req.body;
    const updatedBoard = await Board.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
      },
      { new: true }
    );
    if (!updatedBoard)
      return res.status(404).json({ message: "Board not found" });
    res.status(200).json({ message: "Board updated succesfully" });
  } catch (error) {
    console.error("Error in updateBoard controller", error);
    res.status(500).json({ message: "Internal server error!" });
  }
}

export async function deleteBoard(req, res) {
  try {
    const deletedBoard = await Board.findByIdAndDelete(req.params.id);
    if (!deletedBoard)
      return res.status(404).json({ message: "Board not found" });

    res.status(200).json({ message: "Board deleted succesfully" });
  } catch (error) {
    console.error("Error in deletedBoard controller", error);
    res.status(500).json({ message: "Internal server error!" });
  }
}
