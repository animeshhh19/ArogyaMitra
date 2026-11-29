// require the necessary libraries
const { faker } = require("@faker-js/faker");
const mongoose = require("mongoose");
const config = require("../config/config");
const logger = require("../config/logger");
const { Doctor } = require("../models");
const randomPhone = require("../utils/randomPhone");

const documentNumbers = 20;

function randomIntFromInterval(min, max) {
  // min and max included
  return Math.floor(Math.random() * (max - min + 1) + min);
}

const specialities = [
  "Generalist",
  "Cardiologist",
  "Dermatologist",
  "Endocrinologist",
  "Gastroenterologist",
  "Neurologist",
  "Pediatrician",
  "Psychiatrist",
];

const experiences = ["Less than a year", "1 - 5 years", "+5 years"];
const hospitals = [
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
];

const degrees = [
  "Doctor of Medicine (MD)",
  "Doctor of Osteopathic Medicine (DO)",
  "Bachelor of Medicine and Surgery (MBBS)",
  "Doctor of Dental Surgery (DDS)",
  "Doctor of Pharmacy (PharmD)",
  "Doctor of Podiatric Medicine (DPM)",
  "Doctor of Optometry (OD)",
  "Doctor of Veterinary Medicine (DVM)",
  "Doctor of Public Health (DrPH)",
];

const certificates = [
  "Certificate in Cardiology",
  "Certificate in General Surgery",
  "Certificate in Dermatology",
  "Certificate in Pediatrics",
  "Certificate in Obstetrics and Gynecology",
  "Certificate in Anesthesiology",
  "Certificate in Internal Medicine",
  "Certificate in Radiology",
  "Certificate in Oncology",
];
const schedule = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

async function seedDoctorCollection() {
  try {
    await mongoose.connect(config.mongoose.url, config.mongoose.options);
    logger.info("Connected to MongoDB");

    await Doctor.deleteMany({ role: "doctor" }).exec();

    let doctors = [];

    for (let i = 0; i < documentNumbers; i++) {
      const firstName = faker.person.firstName();
      const lastName = faker.person.lastName();
      const specialtyIndex = Math.floor(Math.random() * specialities.length);
      const experienceIndex = Math.floor(Math.random() * experiences.length);
      const hospitalIndex = Math.floor(Math.random() * hospitals.length);
      const randomParam = Math.random();
      const gender = randomParam > 0.3 ? "male" : "female";
      const profileUrl = `https://xsgames.co/randomusers/avatar.php?g=${gender}&random=${randomParam}`;

      let newDoctor = {
        specialty: specialities[specialtyIndex],
        degrees: [],
        certifications: [],
        schedule: [],
        email: faker.internet.email(firstName, lastName),
        role: "doctor",
        address: faker.location.streetAddress(true),
        age: faker.number.int({ min: 18, max: 100 }),
        city: faker.location.city(),
        description: faker.lorem.lines({ min: 2, max: 4 }),
        experience: experiences[experienceIndex],
        firstName,
        hospital: hospitals[hospitalIndex],
        lastName,
        phone: randomPhone(),
        price: faker.helpers.arrayElement([0, 200, 300, 400, 500, 600, 700, 800, 1000, 1200, 1500, 2000]),
        zip: faker.location.zipCode("######"),
        photo: profileUrl,
        isProfileCompleted: true,
        approvalStatus: "approved",
      };

      // array
      for (let j = 0; j < randomIntFromInterval(1, 5); j++) {
        const newDegree = degrees[Math.floor(Math.random() * degrees.length)];
        const newCertfication =
          certificates[Math.floor(Math.random() * certificates.length)];
        newDoctor.degrees.push(newDegree);
        newDoctor.certifications.push(newCertfication);
      }

      for (let k = 0; k < randomIntFromInterval(1, 7); k++) {
        const emploiDisponible = schedule.filter(
          (jour) => !newDoctor.schedule.includes(jour),
        );
        const nouvelEmploi =
          emploiDisponible[Math.floor(Math.random() * emploiDisponible.length)];
        newDoctor.schedule.push(nouvelEmploi);
      }

      doctors.push(newDoctor);
    }

    await Doctor.create(doctors);

    logger.info("Doctor model seeded! :)");

    process.exit();
  } catch (err) {
    console.log(err.stack);
    process.exit(1);
  }
}

seedDoctorCollection();
