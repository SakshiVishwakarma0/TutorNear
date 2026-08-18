const express = require("express");
const router = express.Router();
const Tutor = require("../models/Tutor");
const Student = require("../models/Student");
const Review = require("../models/Review");
const isLoggedIn = require("../middleware/isLoggedIn");

router.post("/tutor/:id/review", isLoggedIn, async(req, res) => {
     try {
        const tutorId = req.params.id;
        const studentId = req.user.userId;
        const {rating, comment} = req.body;

        const existingReview = await Review.findOne({ tutor: tutorId, student: studentId });

        if (existingReview) {
            req.flash("error", "You've already reviewed this tutor.");
            return res.redirect(`/tutor/${tutorId}`);
        }

        const newReview = new Review({
            tutor: tutorId,
            student: studentId,
            rating: rating,
            comment: comment
        });

        await newReview.save();
        res.redirect(`/tutor/${tutorId}`);

     } catch(err) {
        console.log(err);
        res.status(500).send("Something went wrong while submitting your review.");
     }
});

module.exports = router;