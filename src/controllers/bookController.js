const {
  addBookToDatabase,
  getAllBooksFromDatabase,
  getBookByIdFromDatabase,
  updateBookTitleInDatabase,
  deleteBookByIdFromDatabase,
} = require("../services/bookService");

const addBookCtrl = async (req, res) => {
  try {
    const { title, publishedDate, authorId } = req.body;
    const newBook = await addBookToDatabase(
      title,
      new Date(publishedDate),
      authorId,
    );
    res.status(201).json(newBook);
  } catch (error) {
    console.error("Error adding book:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getBooksCtrl = async (req, res) => {
  try {
    const books = await getAllBooksFromDatabase();
    res.status(200).json(books);
  } catch (error) {
    console.error("Error fetching books:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getBookByIdCtrl = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await getBookByIdFromDatabase(parseInt(id));
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.status(200).json(book);
  } catch (error) {
    console.error("Error fetching book:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

const updateBookTitleCtrl = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;
    const updatedBook = await updateBookTitleInDatabase(parseInt(id), title);
    res.status(200).json(updatedBook);
  } catch (error) {
    console.error("Error updating book:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

const deleteBookCtrl = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBook = await deleteBookByIdFromDatabase(parseInt(id));
    res.status(200).json({
      message: "Book deleted successfully",
      bookID: `${deletedBook.id}`,
    });
  } catch (error) {
    console.error("Error deleting book:", error.message);
    res.status(404).json({ error: "Book not found" });
  }
};

module.exports = {
  addBookCtrl,
  getBooksCtrl,
  getBookByIdCtrl,
  updateBookTitleCtrl,
  deleteBookCtrl,
};
