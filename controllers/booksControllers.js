//corrected code...
import MODEL from "../utils/allModels.js";

export const addBook = async (req, res) => {
  const { name, author, price } = req.body;

  if (!name || !author || !price)
    return res.status(404).send(" name ,author,price required.");

  try {
    const book = await MODEL.ADMIN.create({ name, author, price });

    if (!book) {
      res.status(404).send(" Error creating book");
    }

    res.status(200).json({ message: "book added successfully", book });
  } catch (err) {
    res.status(500).send("Error adding book");
  }
};

export const getBooks = async (req, res) => {
  try {
    const books = await MODEL.ADMIN.findAll();

    if (!books) {
      res.status(404).send(" no books found");
    }

    res.status(200).json({ message: "books fetch successfully", books });
  } catch (err) {
    res.status(500).send(" Error fetching books");
  }
};

export const getBookById = async (req, res) => {
  try {
    const book = await MODEL.ADMIN.findOne({
      where: { id: req.query.id },
    });

    if (!book) {
      res.status(404).send("❌ Error creating book");
    }

    res.status(200).json({ message: "book fetch successfully", book });
  } catch (err) {
    res.status(500).send("❌ Error fetching book");
  }
};

export const updateBook = async (req, res) => {
  const { name, author, price } = req.body;
  const { id } = req.query;

  try {
    const book = await MODEL.ADMIN.findOne({ where: { id } });

    if (!book) {
      res.status(404).send("❌ Error finding book");
    }

    book.name = name ?? book.name;
    book.author = author ?? book.author;
    book.price = price ?? book.price;
    await book.save();

    res.status(200).json({ message: "book updated successfully" });
  } catch (err) {
    res.status(500).send("❌ Error updating book");
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.query;

    const book = await MODEL.BOOKS.findOne({ where: { id } });

    if (!book) {
      res.status(404).send("❌ Error finding book");
    }
    await book.destroy();

    res.status(200).json({ message: "book deleted successfully" });
  } catch (err) {
    res.status(500).send("❌ Error deleting book");
  }
};
// //
// export const addBooksBulk = async (req, res) => {
//   const { books } = req.body;

//   // validation
//   if (!Array.isArray(books) || books.length === 0) {
//     return res.status(400).send("❌ Books array is required.");
//   }

//   // optional: validate each book
//   for (const book of books) {
//     if (!book.name || !book.author || !book.price) {
//       return res
//         .status(400)
//         .send("❌ Each book must have name, author, and price.");
//     }
//   }

//   try {
//     const createdBooks = await MODEL.BOOKS.bulkCreate(books);

//     res.status(200).json({
//       message: "📚 Books added successfully",
//       count: createdBooks.length,
//       books: createdBooks,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("❌ Error adding books in bulk");
//   }
// };
