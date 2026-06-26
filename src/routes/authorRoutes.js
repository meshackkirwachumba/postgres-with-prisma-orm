const express = require("express");
const {
  addAuthorCtrl,
  deleteAuthorCtrl,
} = require("../controllers/authorController");

const authorRouter = express.Router();

authorRouter.post("/add-author", addAuthorCtrl);
authorRouter.delete("/delete-author/:id", deleteAuthorCtrl);

module.exports = authorRouter;
