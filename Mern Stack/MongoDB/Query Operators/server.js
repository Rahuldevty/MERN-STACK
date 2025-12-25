const express = require("express");
const app = express();
const { MongoClient, ServerApiVersion } = require("mongodb");
const PORT = 5000;
//username:rdt007
//pwd:Rahul@123
//mongodburl:mongodb+srv://rdt007:Rahul%40123@cluster0.kpnhxdb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

const client = new MongoClient(
  "mongodb+srv://rdt007:Rahul%40123@cluster0.kpnhxdb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
  {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  }
);
const connectdb = async () => {
  try {
    await client.connect();
    console.log("Mongodb connected successfully");
    //1.Database name(school)
    const database = client.db("NIT");
    const books = database.collection("books");
    const result = await books.insertMany([
      {
        name: "Rahul",
        age: 20,
        subjects: ["Math", "Physics"],
      },
      {
        name: "Antony",
        age: 21,
        subjects: ["CS", "IT"],
      },
      {
        name: "Alen",
        age: 21,
        subjects: ["CS", "IT"],
      },
    ]);
    //const resultCursor = books.find();
    //const results = await resultCursor.toArray();
    //const result2 = await books.findOne({
    //name: "Rahul",
    //});
    //console.log(result2);
    //2.Collections(books)
    const results3 = await books.updateMany(
      {
        age: 20,
      },
      {
        $set: { age: 45 },
      }
    );
    const empcursor = books.find({ age: { $gte: 21, $lte: 30 } });
    const results = await empcursor.toArray();
    const bookcursor = books.find({ $nor: [{ age: 21 }, { name: "Alen" }] });
    const results2 = await bookcursor.toArray();
    console.log(results2);
  } catch (error) {
    console.log(error);
  }
};
connectdb();
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
