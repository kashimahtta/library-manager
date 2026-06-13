import express from "express";
import {
  addLibrary,
  getLibrary,
  getLibraryById,
  updateLibrary,
  deleteLibrary,
} from "../controllers/libraryControllers.js";

const router = express.Router();

router.post("/addlibrary", addLibrary);
router.get("/library", getLibrary);
router.get("/librarybyid", getLibraryById);
router.put("/updatelibrary", updateLibrary);
router.delete("/deletelibrary", deleteLibrary);

export default router;
