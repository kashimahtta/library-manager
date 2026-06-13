import express from "express";
import {
  addAdmin,
  getAdmin,
  getAdminById,
  updateAdmin,
  deleteAdmin,

} from "../controllers/adminControllers.js";

const router = express.Router();

router.post("/addadmin", addAdmin);
router.get("/admins", getAdmin);
router.get("/adminbyid", getAdminById);
router.put("/updateadmin", updateAdmin);
router.delete("/deleteadmin", deleteAdmin);


export default router;
