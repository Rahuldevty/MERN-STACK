const express = require("express");
const mongoose = require("mongoose");
const PORT = 5000 || process.env.PORT;
const app = express();
const URL =
  "mongodb+srv://rdt007:Rahul%40123@cluster0.kpnhxdb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const connectdb = async () => {
  try {
    await mongoose.connect(URL);
    console.log("Mongodb connected successfully");
  } catch (error) {
    console.log(error);
  }
};
connectdb();

const authorSchema = new mongoose.Schema(
  {
    name: String,
  },
  {
    timestamps: true,
  }
);
const Author = mongoose.model("Author", authorSchema);
const BooksSchema = new mongoose.Schema(
  {
    title: String,
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
    },
  },
  { timestamps: true }
);
const Books = mongoose.model("Books", BooksSchema);
const createAuthor = async () => {
  try {
    const newDoc = await Author.create({
      name: "Carlito Rovelli",
    });
    console.log(newDoc);
  } catch (error) {
    console.log(error);
  }
};
createAuthor();
const createBook = async () => {
  try {
    const doc = await Books.create({
      title: "Beyond Horizon",
      author: "689868198ff5972e925e2942",
    });
    console.log(doc);
  } catch (error) {
    console.log(error);
  }
};
createBook();
app.listen(PORT, console.log(`Server running on http://localhost:${PORT}`));
