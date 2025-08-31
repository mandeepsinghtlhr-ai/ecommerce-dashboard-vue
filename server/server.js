import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

const products = [
  { id: 1, name: "Laptop", price: 55000 },
  { id: 2, name: "Phone", price: 25000 },
  { id: 3, name: "Headphones", price: 3000 }
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.listen(4000, () => {
  console.log("🚀 Server running at http://localhost:4000");
});
