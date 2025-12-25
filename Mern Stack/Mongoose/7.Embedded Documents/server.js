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
const addressSchema = new mongoose.Schema({
  street: String,
  city: String,
  state: String,
  pincode: Number,
});
const UserProfileSchema = new mongoose.Schema(
  {
    name: String,
    age: Number,
    number: Number,
    email: String,
    address: addressSchema,
  },
  { timestamps: true }
);
const User = mongoose.model("User", UserProfileSchema);
const createUser = async () => {
  try {
    const newUser = await User.create({
      name: "Rahul",
      age: 22,
      number: 9495205980,
      email: "rahuldevty@gmail.com",
      address: {
        street: "ZC NORTH ROAD",
        city: "Calicut",
        state: "Kerala",
        pincode: 673002,
      },
    });
    console.log(newUser);
  } catch (error) {
    console.log(error);
  }
};
createUser();
app.listen(PORT, console.log(`Server running on http://localhost:${PORT}`));
