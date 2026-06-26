const {
  addNewAuthorToDatabase,
  deleteAuthorByIdFromDatabase,
} = require("../services/authorService");

exports.addAuthorCtrl = async (req, res) => {
  try {
    const { name } = req.body;
    const newAuthor = await addNewAuthorToDatabase(name);
    res.status(201).json(newAuthor);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

exports.deleteAuthorCtrl = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedAuthor = await deleteAuthorByIdFromDatabase(parseInt(id));
    res.status(200).json({
      message: `Author with ID ${deletedAuthor.id} and their associated books have been deleted successfully`,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
