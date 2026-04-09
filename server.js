const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Product = require("./MongoDB/product"); 
const app = express();
app.use(cors());
app.use(express.json());
const dbURI = "mongodb://muhammadabubakersiddque11_db_user:muhammadabubakersiddque11_db_user@ac-t824tqw-shard-00-00.sudkbcn.mongodb.net:27017,ac-t824tqw-shard-00-01.sudkbcn.mongodb.net:27017,ac-t824tqw-shard-00-02.sudkbcn.mongodb.net:27017/CurdDB?ssl=true&replicaSet=atlas-12y1gk-shard-0&authSource=admin&appName=Project1";
mongoose.connect(dbURI)
.then(() => console.log("MongoDB connected successfully"));
app.get("/products", (req, res) => {
  Product.find().then(data => res.json(data));
});
app.post("/products", (req, res) => {
  const product = new Product(req.body);
  product.save().then(data => res.json(data));
});
app.put("/products/:id", (req, res) => {
  Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then(data => res.json(data));
});
app.delete("/products/:id", (req, res) => {
  Product.findByIdAndDelete(req.params.id)
    .then(() => res.json({ message: "Product deleted" }));
});
app.listen(8000, () => {
  console.log("🚀 Server running on http://127.0.0.1:8000");
});