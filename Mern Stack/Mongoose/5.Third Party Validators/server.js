const express = require("express");
const mongoose = require("mongoose");
const validator = require("validator");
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
const UserProfileSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Please username is required"],
      minLength: 1,
      maxLength: 10,
      validator: (value) => {
        return validator.isAlphanumeric(value, { min: 0, max: 120 });
      },
      message: "Invalid Logic",
    },
    email: {
      type: String,
      required: [true, "Please enter an valid email-id"],
      match: /@/,
      validate: {
        validator: (value) => {
          return validator.isEmail(value);
        },
        message: "Invalid Email",
      },
    },
    age: {
      type: Number,
      required: [true, "Please age is required"],
      min: 18,
      max: 65,
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      default: "Other",
    },
  },
  {
    timestamps: true,
  }
);
const User = mongoose.model("User", UserProfileSchema);
const createDoc = async () => {
  try {
    const user_create = await User.create({
      age: 30,
      username: "Rahul",
      email: "rahuldevty@gmail.com",
    });
    console.log(user_create);
  } catch (error) {
    console.log(error);
  }
};
createDoc();
app.listen(PORT, console.log(`Server running on http://localhost:${PORT}`));
