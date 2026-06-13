import express from "express";
import {
  addBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  //addBooksBulk,
} from "../controllers/booksControllers.js";

const router = express.Router();

router.post("/addbook", addBook);
router.get("/books", getBooks);
router.get("/bookbyid", getBookById);
router.put("/updatebook", updateBook);
router.delete("/deletebook", deleteBook);
//router.post("/addbulkbooks", addBooksBulk);

export default router;
