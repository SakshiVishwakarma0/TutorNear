const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const Student = require("../models/Student");

// Show registration page
router.get("/register-student", (req, res) => {
    res.render("register-student");
});

// Handle registration page
router.post("/register-student", async(req, res) => {
    try{
        const {
            name, email, password, phone,
            classGrade, subject, area, city
        } = req.body;

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new tutor
        const newStudent = new Student({
            name, email,
            password: hashedPassword,
            phone, classGrade, subject,
            area, city
        });

        await newStudent.save();
        res.redirect("/login");
    } catch (err) {
        console.log(err);
        req.flash("error", "Something went wrong. Please check your details and try again.");
        res.redirect("/register-student");
    }
});

module.exports = router;