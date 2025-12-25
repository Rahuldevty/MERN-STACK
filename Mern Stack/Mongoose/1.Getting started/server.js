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
  username: String,
  age: Number,
  birthday: Date,
  isActive: Boolean,
  hobbies: [String],
  objectId: mongoose.Schema.Types.ObjectId,
  address: {
    street: String,
    city: String,
    postCode: Number,
  },
  customData: mongoose.Schema.Types.Mixed,
});
const User = mongoose.model("User", UserProfileSchema);
app.listen(PORT, console.log(`Server running on http://localhost:${PORT}`));
