const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const Tutor = require("../models/Tutor");
const Student = require("../models/Student");
const isLoggedIn = require("../middleware/isLoggedIn");

// Show login page
router.get("/login", (req, res) => {
    res.render("login");
});


// Handle login form submission 
router.post("/login", async(req, res) => {
    try{
        const {email, password, role} = req.body;

        let user;

        // Find user based on role
        if(role === "tutor"){
            user = await Tutor.findOne({ email });
        } else {
            user = await Student.findOne({ email });
        }

        // Check if user exists
        if(!user){
            req.flash("error", "No account found with this email");
            return res.redirect("/login");
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            req.flash("error", "Incorrect password");
            return res.redirect("/login");
        }

        // Save the session
        req.session.userId = user._id;
        req.session.role = role;
        req.session.name = user.name;

        // Redirect based on role
        if(role === "tutor"){
            res.redirect("/tutor-dashboard");
        } else {
            res.redirect("/student-dashboard");
        }
    
    } catch (err) {
        console.log(err);
        res.send("Something went wrong!");
    }
});

// Logout 
router.get("/logout", (req, res) => {
    req.session.destroy();
    res.redirect("/");
});

// Student-dashboard
router.get("/student-dashboard", isLoggedIn, async(req, res) => {
    try {

    //   // check if user is logged in, if not redirect to login page
    //   if(!req.session.userId){
    //     return res.redirect("/login");
    //  }
     

     // Extra safety - to make sure it's STUDENT session not a tutor
    if(req.session.role !== "student"){
        return res.redirect("/login");
    }

    // fetch full student record using the ID stored in session 
    const student = await Student.findById(req.session.userId);

    // find tutors matching this student's city + subject
    const tutors = await Tutor.find({
        city: student.city,
        subject: student.subject
    });

    // render the page, handing over both pieces of data
    res.render("student-dashboard", { student, tutors});

   } catch(err){
     console.log(err);
     res.status(500).send("Something went wrong loading the dashboard");
   }
});


// Tutor-dashboard
router.get("/tutor-dashboard", isLoggedIn, async(req, res) => {
    try {
    //   // check if user is logged in, if not redirect to login page
    //   if(!req.session.userId){
    //     return res.redirect("/login");
    //  }
     

     // Extra safety - to make sure it's TUTOR session not a tutor
    if(req.session.role !== "tutor"){
        return res.redirect("/login");
    }

    // fetch full tutor record using the ID stored in session 
    const tutor = await Tutor.findById(req.session.userId);

    // find Students matching this tutors's city + subject
    const students = await Student.find({
        city: tutor.city,
        subject: tutor.subject
    });

    // render the page, handing over both pieces of data
    res.render("tutor-dashboard", { tutor, students});

   } catch(err){
     console.log(err);
     res.status(500).send("Something went wrong loading the dashboard");
   }
});

module.exports = router;