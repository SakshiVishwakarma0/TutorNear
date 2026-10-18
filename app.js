const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session"); require("dotenv").config();
const tutorRoutes = require("./routes/tutorRoutes");
const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");
const flash = require("connect-flash");
const cookieParser = require("cookie-parser"); require("dotenv").config();
const MongoStore = require("connect-mongo").default;
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();
const PORT = process.env.PORT || 8080;

//middlewares
app.use(express.urlencoded({ extended: true}));  //reads form data
app.use(express.json());                         //reads JSON data
app.use(express.static("public"));              //serves CSS/JS files
app.use(cookieParser());

//Set view engine
app.set("view engine", "ejs");

//Session setup 
app.use(session({
    secret: process.env.SESSION_SECRET,      //This handles login sessions(installed seperately via npm)
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URL })
}));

app.use(flash());

app.use((req, res, next) => {
    res.locals.error = req.flash("error");
    next();
});

app.use("/", tutorRoutes);
app.use("/", studentRoutes);
app.use("/", authRoutes);
app.use("/", reviewRoutes);

//MongoDB connection
mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("MongoDB connected successfully!");
})
.catch((err) => {
    console.log("MongoDB connection error:", err);
});

//Test route
app.get("/", (req, res) => {
    // res.send("Tutor Platform is running!");
    res.render("home");
});

//Start server
app.listen(PORT, () => {
    console.log("Server started on port 8080");
});