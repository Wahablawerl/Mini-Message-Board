const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

//Middleware
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true })); // to handle form data

const indexRouter = require("./routes/index");

// Mount indexRouter for the root path
app.use("/", indexRouter);

app.listen(PORT, () => {
  console.log("Server running at http://localhost:3000/");
});
