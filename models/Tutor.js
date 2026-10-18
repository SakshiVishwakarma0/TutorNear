const mongoose = require("mongoose");

const tutorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    classTeach: {
        type: String,
        required: true
    },
    area: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    feePerHour: {
        type: Number,
        required: true
    },
    qualification: {
        type: String,
        required: true
    },
    teachingExperience: {
        type: String,
        required: true
    },
    bio: {
        type: String
    },
    isDemoFree: {
        type: Boolean,
        default: true
    },
    isNegotiable: {
        type: Boolean,
        default: false
    },
});

const Tutor = mongoose.model("Tutor", tutorSchema);

module.exports = Tutor;