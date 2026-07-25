const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const Tutor = require("../models/Tutor");

// Show registration page
router.get("/register-tutor", (req, res) => {
    res.render("register-tutor");
});

// Handle registration page
router.post("/register-tutor", async(req, res) => {
    try{
        const {
            name, email, password, phone, qualification, 
            teachingExperience, subject, classTeach, 
            feePerHour, area, city, bio,
            isDemoFree, isNegotiable 
        } = req.body;

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new tutor
        const newTutor = new Tutor({
            name, email,
            password: hashedPassword,
            phone, qualification, teachingExperience,
            subject, classTeach, feePerHour, 
            area, city, bio, 
            isDemoFree: isDemoFree === "on",
            isNegotiable: isNegotiable === "on"
        });

        await newTutor.save();
        res.redirect("/login");
    } catch (err) {
        console.log(err);
        res.send("Something went wrong. Please try again.");
    }
});

// Handles search page
router.get("/search", async (req, res) => {
    try {
        // get city and subject typed by the user from the URL(get request)
       const { city, subject } = req.query;
     
       // find all tutors matching that city and subjest
       const tutors = await Tutor.find({city, subject});

       // show the search results page, passing tutor + what was searched
       res.render("search", {tutors, city, subject});

    } catch(err) {
        console.log(err);
        res.status(500).send("Something went wrong");
    }
});

// Handles tutor profile after searching
router.get("/tutor/:id", async (req, res) => {
    try {
        //get the tutor's unique ID form the URL path itselg (e.g. /tutor/64f1a2..)
        const id = req.params.id;

        // fetch that one specific tutor's full data from MongoDB
        const tutor = await Tutor.findById(id);

        // show the tutor's full profile page, passing that tutor's data
        res.render("tutor-profile", { tutor });

       } catch(err) {
        console.log(err);
        req.flash("error", "Something went wrong. Please check your details and try again.");
        res.redirect("/register-tutor");
       }
});

module.exports = router;