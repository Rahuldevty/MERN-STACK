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

const studentSchema = new mongoose.Schema({
  name: String,
  courses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "course",
    },
  ],
});
const courseSchema = new mongoose.Schema({
  title: String,
  students: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "student",
    },
  ],
});
const student = new mongoose.model("student", studentSchema);
const course = new mongoose.model("course", courseSchema);
const createData = async () => {
  const st = await student.create({ name: "Rahul Dev T Y" });
  const cr = await course.create({ title: "Algorithms" });
  st.courses.push(cr._id);
  await st.save();
  cr.students.push(st._id);
  await cr.save();
};
createData();
