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
const UserProfileSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    set: (value) => value.trim(),
  },
  author: {
    type: String,
    required: true,
    set: (value) => value.trim(),
  },
  price: {
    type: Number,
    required: true,
    set: (value) => Math.round((value * 100) / 100),
  },
});
const User = mongoose.model("User", UserProfileSchema);
const createDoc = async () => {
  try {
    const user_create = await User.create({
      title: "nejndej",
      author: "dnjenjenc",
      price: 450.66,
    });
    console.log(user_create);
  } catch (error) {
    console.log(error);
  }
};
createDoc();
app.listen(PORT, console.log(`Server running on http://localhost:${PORT}`));
