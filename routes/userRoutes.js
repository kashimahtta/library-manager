import express from "express";
import {
  addUser,
  getUser,
  getUserById,
  updateUser,
  deleteUser,
 // addUsersBulk,
} from "../controllers/userControllers.js";

const router = express.Router();

router.post("/adduser", addUser);
router.get("/user", getUser);
router.get("/userbyid", getUserById);
router.put("/updateuser", updateUser);
router.delete("/deleteuser", deleteUser);
//router.post("/addbulkusers", addUsersBulk);
export default router;
