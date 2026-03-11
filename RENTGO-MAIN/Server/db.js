// db.js
const mongoose = require("mongoose");

const uri = "mongodb://127.0.0.1:27017/carRental";

mongoose
  .connect(uri)
  .then(() => {
    console.log("Connected to MongoDB successfully");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error.message);
  });

module.exports = mongoose;