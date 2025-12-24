const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    }
})

const CourseModel = mongoose.model('course', CourseSchema);
module.exports = CourseModel;   