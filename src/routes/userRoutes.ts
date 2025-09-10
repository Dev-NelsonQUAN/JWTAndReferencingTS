import express from "express";
import { getUser, loginUser, registerUser } from "../controller/userContoller";
import { protect } from "../middleware/auth";

const router = express.Router();
// router.get("/", getUsers);
// router.get("/:id", getUser);
router.post("/create", registerUser);
router.post("/login", loginUser)
router.get("/getUser/:id", protect, getUser)


export default router;