const express = require("express");
const connectDB = require("./models/db");
require("dotenv").config();
const bodyparser=require("body-parser");
const cors=require("cors");
const AuthRouter=require("./routes/Authrouter");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(bodyparser.json());
app.use(cors());
app.use("/auth",AuthRouter);

const startServer = async () => {
  try {
    console.log(" Connecting to DB...");
    await connectDB(); 
    console.log(" DB Connected, starting server...");

    app.get("/ping", (req, res) => {
      res.send("PONG");
    });

    app.listen(PORT, () => {
      console.log(` Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to connect to DB:", err.message);
  }
};

startServer();
