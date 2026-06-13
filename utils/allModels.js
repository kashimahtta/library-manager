import libraryModel from "../models/libraryModels.js";
import booksModel from "../models/booksModels.js";
import userModel from "../models/userModels.js";
import adminModel from "../models/adminModel.js";

const MODEL = {
  LIBRARY: libraryModel,
  BOOKS: booksModel,
  USER: userModel,
  ADMIN: adminModel,
};

export default MODEL;
