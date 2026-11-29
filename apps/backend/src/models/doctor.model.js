const mongoose = require("mongoose");
const User = require("./user.model.js");

const doctorSchema = new mongoose.Schema({
  photo: String,
  description: String,
  approvalStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
  hospital: {
    type: String,
    enum: [
      "",
      "Hospital GMC Patiala",
      "Hospital Aiims Bhatinda",
      "Hospital Manipal Patiala",
      "Hospital Rajindra Patiala",
      "Hospital Amar Patiala",
      "Hospital PGIMER Chandigarh",
      "Hospital CMC Ludhiana",
      "Hospital DMCH Ludhiana",
      "Hospital Civil Amritsar",
      "Hospital GMCH Chandigarh",
    ],
  },
  specialty: {
    type: String,
    enum: [
      "Generalist",
      "Cardiologist",
      "Dermatologist",
      "Endocrinologist",
      "Gastroenterologist",
      "Neurologist",
      "Pediatrician",
      "Psychiatrist",
    ],
    default: "Generalist",
  },
  price: {
    type: Number,
    min: [0, "Price cannot be negative"],
    max: [10000, "Price must not exceed ₹10,000/hr"],
  },
  degrees: [String],
  certifications: [String],
  schedule: [String],
  experience: {
    type: String,
    enum: ["Less than a year", "1 - 5 years", "+5 years"],
  },
});

const Doctor = User.discriminator("doctor", doctorSchema);

module.exports = Doctor;
