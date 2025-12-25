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
//const newUser = new User({
//username: "Rahul Dev T Y",
//age: 21,
//birthday: new Date("2001-04-15"),
//isActive: true,
//hobbies: ["Soccer", "Reading", "Coding"],
//address: {
//street: "Calicut",
//city: "Kozhikode",
//postCode: 673002,
//},
//customData: {
//country: "India",
//},
//});
//newUser
//.save()
//.then((data) => {
//console.log(data);
//})
//.catch((e) => console.log(e));
//User.create({
//username: "Rahul Dev T Y",
//age: 21,
//birthday: new Date("2001-04-15"),
//isActive: true,
//hobbies: ["Soccer", "Reading", "Coding"],
//address: {
//street: "Calicut",
//city: "Kozhikode",
//postCode: 673002,
//},
//customData: {
//country: "India",
//},
//}).then((data) => {
//console.log(data);
//});
//Read Operation
//User.findOne({ age: 21 }).then((data) => {
//console.log(data);
//});
//.where,.sort,.limit
//const findusers = async () => {
//try {
//const users = await User.find()
//.where("age")
//.gte(20)
//.sort({ username: 1 })
//.limit(2);
//console.log(users);
//} catch (error) {
//console.log(error);
//}
//};
//findusers();
//UPDATE OPERATIONS
//.updateOne()
//const updateDoc = async () => {
//try {
//const updateddoc = await User.updateOne(
//{ username: "Rahul" },
// { age: 35, isActive: false },
// {}
//);
//console.log(updateddoc);
//} catch (error) {
//console.log(error);
//}
//};
const updateDoc = async () => {
  try {
    const updateddoc = await User.findOneAndUpdate(
      { username: "Rahul" },
      { age: 35, isActive: false },
      {}
    );
    console.log(updateddoc);
  } catch (error) {
    console.log(error);
  }
};
updateDoc();
const removeDoc = async () => {
  try {
    const removed = await User.deleteMany({ age: { $lt: 40 } });
    console.log(removed);
  } catch (error) {
    console.log(error);
  }
};
removeDoc();
app.listen(PORT, console.log(`Server running on http://localhost:${PORT}`));
