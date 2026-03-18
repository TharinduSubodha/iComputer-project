import express from "express";
import {
  createStudentAsync,
  getAllStudents,
} from "../controllers/studentController.js";

const studentRouter = express.Router();

studentRouter.get("/", getAllStudents);

studentRouter.post("/", createStudentAsync);

export default studentRouter;
