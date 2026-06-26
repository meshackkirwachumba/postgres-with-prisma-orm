const express = require("express");
const {
  addBookCtrl,
  getBooksCtrl,
  getBookByIdCtrl,
  updateBookTitleCtrl,
  deleteBookCtrl,
} = require("../controllers/bookController");

const bookRoutes = express.Router();

bookRoutes.post("/add-new-book", addBookCtrl);
bookRoutes.get("/get-all-books", getBooksCtrl);
bookRoutes.get("/get-book/:id", getBookByIdCtrl);
bookRoutes.put("/update-book/:id", updateBookTitleCtrl);
bookRoutes.delete("/delete-book/:id", deleteBookCtrl);

module.exports = bookRoutes;
