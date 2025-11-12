import express from "express";
import {signup, login} from "../controller/user.controller.js"; // function import

const router = express.Router();

router.post("/signup", signup) // post request  for signup
router.post("/login", login) // post request  for login

export default router;