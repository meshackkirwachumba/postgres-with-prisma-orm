require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function addBookToDatabase(title, publishedDate, authorId) {
  try {
    const newlyCreatedBook = await prisma.book.create({
      data: { title, publishedDate, author: { connect: { id: authorId } } },
      include: { author: true },
    });
    return newlyCreatedBook;
  } catch (error) {
    console.error("Error adding book to database:", error);
    throw error;
  }
}

async function getAllBooksFromDatabase() {
  try {
    const allBooks = await prisma.book.findMany({
      include: { author: true },
    });
    return allBooks;
  } catch (error) {
    console.error("Error fetching books from database:", error);
    throw error;
  }
}

async function getBookByIdFromDatabase(bookId) {
  try {
    const book = await prisma.book.findUnique({
      where: { id: bookId },
      include: { author: true },
    });

    if (!book) {
      throw new Error(`Book with ID ${bookId} not found`);
    }
    return book;
  } catch (error) {
    console.error("Error fetching book by ID from database:", error);
    throw error;
  }
}

async function updateBookTitleInDatabase(bookId, newTitle) {
  try {
    const book = await prisma.book.findUnique({
      where: { id: bookId },
      include: { author: true },
    });

    if (!book) {
      throw new Error(`Book with ID ${bookId} not found`);
    }
    const updatedBook = await prisma.book.update({
      where: { id: bookId },
      data: { title: newTitle },
      include: { author: true },
    });
    return updatedBook;
  } catch (error) {
    console.error("Error updating book in database:", error);
    throw error;
  }
}

//update the book title in the database by book id using Transaction
async function updateBookTitleInDatabaseUSING_TRANSACTION(bookId, newTitle) {
  const updateBook = await prisma.$transaction(async (prisma) => {
    const book = await prisma.book.findUnique({ where: { id: bookId } });
    if (!book) {
      throw new Error(`Book with ID ${bookId} not found`);
    }
    return prisma.book.update({
      where: { id: bookId },
      data: { title: newTitle },
      include: { author: true },
    });
  });
}

async function deleteBookByIdFromDatabase(bookId) {
  try {
    const book = await prisma.book.findUnique({
      where: { id: bookId },
    });

    if (!book) {
      throw new Error(`Book with ID ${bookId} not found`);
    }

    return prisma.book.delete({
      where: { id: bookId },
    });
  } catch (error) {
    console.error("Error deleting book from database:", error);
    throw error;
  }
}

module.exports = {
  addBookToDatabase,
  getAllBooksFromDatabase,
  getBookByIdFromDatabase,
  updateBookTitleInDatabase,
  updateBookTitleInDatabaseUSING_TRANSACTION,
  deleteBookByIdFromDatabase,
};
