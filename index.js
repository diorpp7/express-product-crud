const express = require("express");
const app = express();

app.use(express.json());

let products = [];
let id = 1;


app.post("/products", (req, res) => {
  let product = {
    id: id,
    title: req.body.title,
    price: req.body.price,
    inStock: req.body.inStock
  };

  id++;
  products.push(product);
  res.send(product);
});


app.get("/products", (req, res) => {
  res.send(products);
});


app.get("/products/:id", (req, res) => {
  let product = products.find(p => p.id == req.params.id);
  res.send(product);
});


app.put("/products/:id", (req, res) => {
  let product = products.find(p => p.id == req.params.id);

  product.title = req.body.title;
  product.price = req.body.price;
  product.inStock = req.body.inStock;

  res.send(product);
});


app.delete("/products/:id", (req, res) => {
  products = products.filter(p => p.id != req.params.id);
  res.send("deleted");
});

app.listen(3000, () => {
  console.log("server started");
});
