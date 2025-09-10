import express from "express";
import { createBook } from "../controller/bookController";
// import { getBooks, createBook } from "../controller/bookController";

const bookRouter = express.Router();
// router.get("/", getBooks);
bookRouter.post("/createBook/:id", createBook);

export default bookRouter