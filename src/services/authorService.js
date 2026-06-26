require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function addNewAuthorToDatabase(name) {
  try {
    const newlyCreatedAuthor = await prisma.author.create({
      data: { name },
    });
    return newlyCreatedAuthor;
  } catch (error) {
    console.error("Error adding author to database:", error);
    throw error;
  }
}

async function deleteAuthorByIdFromDatabase(authorId) {
  try {
    const deletedAuthor = await prisma.author.delete({
      where: { id: authorId },
      include: { books: true },
    });
    return deletedAuthor;
  } catch (error) {
    console.error("Error deleting author from database:", error);
    throw error;
  }
}

module.exports = { addNewAuthorToDatabase, deleteAuthorByIdFromDatabase };
