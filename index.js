const express = require("express");
const app = express();
require("dotenv").config();
const connectDb = require("./config/db");
const customerRoute = require("./routes/customerRoute");
const userRoute = require("./routes/userRoute");

connectDb();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Welcome to Customer Relation Mangement System");
});
app.use("/api", customerRoute);
app.use("/api", userRoute);

app.listen(process.env.PORT, () => {
  console.log(`Server is Running on:http://localhost:${process.env.PORT}`);
});
