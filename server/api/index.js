const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const enquiryRouter = require("../APP/Route/web/enquiryRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/enquiry", enquiryRouter);

mongoose.connect(process.env.DBURL)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });

module.exports = app;