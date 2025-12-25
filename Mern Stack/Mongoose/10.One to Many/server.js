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

const commentSchema = new mongoose.Schema(
  {
    text: String,
  },
  {
    timestamps: true,
  }
);
const Comment = mongoose.model("Comment", commentSchema);
const blogSchema = new mongoose.Schema(
  {
    title: String,
    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment",
      },
    ],
  },
  { timestamps: true }
);
const Post = mongoose.model("Post", blogSchema);
// const createPost = async () => {
//   try {
//     const newDoc = await Post.create({
//       title: "Brief history",
//     });
//     console.log(newDoc);
//   } catch (error) {
//     console.log(error);
//   }
// };
// createPost();
const createComment = async () => {
  try {
    const post = await Post.findById("689a51aab8c56a59700a2b19");
    console.log(post);
    const newcomm = await Comment.create({
      text: "Good Book",
    });
    console.log(newcomm);
    post.comments.push(newcomm);
    await post.save();
  } catch (error) {
    console.log(error);
  }
};
createComment();
app.listen(PORT, console.log(`Server running on http://localhost:${PORT}`));
