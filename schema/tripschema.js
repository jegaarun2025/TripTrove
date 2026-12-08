
const mongoose = require('mongoose');

let tripschema = mongoose.Schema({

    tripName: {
        type: String,
        required: [true, "Trip Name Is Required"],
        minlength: [3, "Minimum 3 characters required"]
    },
    description: {
        type: String,
        required: [true, "Description Is Required"]
    },
    destination: {
        type: String,
        required: [true, "Destination Is Required"]
    },
    image: {
        type: String,
        required: [true, "Trip Image Is Required"]
    },
    startDate: {
        type: Date,
        required: [true, "Start Date Is Required"]
    },
    endDate: {
        type: Date,
        required: [true, "End Date Is Required"]
    },
    budget: {
        type: Number,
        required: [true, "Budget Is Required"],
        min: [0, "Budget cannot be negative"]
    },
    travelType: {
        type: String,
        enum: ["Adventure", "Family", "Solo", "Couple", "Friends"]
    },
    status: {
        type: String,
        enum: ["Planned", "Ongoing", "Completed"]
    }

}, { timestamps: true });

let tripModel = mongoose.model("Trip", tripschema);

module.exports = tripModel;
