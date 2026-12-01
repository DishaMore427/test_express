const express = require("express");
const { connectDB } = require("./db");
const session = require("express-session");
const router = require("./Router/userRouter");

const methodOverride = require("method-override");
const broute = require("./Router/blogRouter");

const app = express();
connectDB();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.use(methodOverride("_method"));
app.use(
  session({
    secret: "test",
    resave: false,
    saveUninitialized: false,
  }),
);

app.use("/", router);
app.use("/", broute);
app.listen(4000, (req, resp) => {
  console.log("Running...");
});
