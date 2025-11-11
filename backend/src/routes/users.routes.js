import express from "express";
import {
  signUpUser,
  logInUser,
  logOutUser,
  extendSession,
} from "../controllers/users.controllers.js";

const router = express.Router();

router.post("/signup", signUpUser);
router.post("/login", logInUser);
router.post("/logout", logOutUser);
router.post("/refresh", extendSession);

export default router;
