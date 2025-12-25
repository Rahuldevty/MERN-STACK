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
const StudentSchema = new mongoose.Schema(
  {
    name: String,
    age: Number,
    number: Number,
    email: String,
    grade: String,
  },
  { timestamps: true }
);
const classroomSchema = new mongoose.Schema(
  {
    className: String,
    students: [StudentSchema],
  },
  {
    timestamps: true,
  }
);
const User = mongoose.model("classroom", classroomSchema);
const createUser = async () => {
  try {
    const newUser = await User.create({
      className: "CSE",
      students: [
        {
          name: "Rahul",
          age: 22,
          number: 439483948,
          email: "rahuldevty@gmail.com",
          grade: "A",
        },
        {
          name: "Antony",
          age: 22,
          number: 439483948,
          email: "rahuldevty@gmail.com",
          grade: "A",
        },
      ],
    });
    console.log(newUser);
  } catch (error) {
    console.log(error);
  }
};
createUser();
app.listen(PORT, console.log(`Server running on http://localhost:${PORT}`));
