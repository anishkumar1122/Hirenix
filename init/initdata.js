const mongoose = require("mongoose");
const Registration =  require("../models/registration");

main()
.then((res)=>console.log("success"))
.catch((err) => console.log(err));


async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/hirenix");
}

async function initiate() {
    await Registration.insertMany(
        [
  {
    "company": "Nexora Technologies",
    "position": "Software Engineer",
    "jobtype": "Full-time",
    "experience": "0-2 years"
  },
  {
    "company": "Cloudvanta Labs",
    "position": "Backend Developer",
    "jobtype": "Full-time",
    "experience": "1-3 years"
  },
  {
    "company": "Quantivex Solutions",
    "position": "SDE-1",
    "jobtype": "Full-time",
    "experience": "0-1 years"
  },
  {
    "company": "Devnity Systems",
    "position": "Software Developer",
    "jobtype": "Full-time",
    "experience": "0-2 years"
  },
  {
    "company": "Aetherbyte",
    "position": "Frontend Engineer",
    "jobtype": "Full-time",
    "experience": "1-2 years"
  },
  {
    "company": "Infraloom Technologies",
    "position": "DevOps Engineer",
    "jobtype": "Full-time",
    "experience": "1-3 years"
  },
  {
    "company": "Codevera Labs",
    "position": "Software Engineer Intern",
    "jobtype": "Internship",
    "experience": "0 years"
  },
  {
    "company": "Datacrest Analytics",
    "position": "Data Engineer",
    "jobtype": "Full-time",
    "experience": "1-3 years"
  },
  {
    "company": "Byteforge Solutions",
    "position": "SDE-1",
    "jobtype": "Full-time",
    "experience": "0-2 years"
  },
  {
    "company": "Stackora Technologies",
    "position": "Backend Engineer",
    "jobtype": "Full-time",
    "experience": "2-4 years"
  },
  {
    "company": "Algomint Systems",
    "position": "Software Engineer Intern",
    "jobtype": "Internship",
    "experience": "0-1 years"
  },
  {
    "company": "Cybranta Security",
    "position": "Security Engineer",
    "jobtype": "Full-time",
    "experience": "1-3 years"
  },
  {
    "company": "Appnexa Digital",
    "position": "Full Stack Developer",
    "jobtype": "Full-time",
    "experience": "1-3 years"
  },
  {
    "company": "Techvoro Labs",
    "position": "Machine Learning Engineer",
    "jobtype": "Full-time",
    "experience": "1-3 years"
  },
  {
    "company": "Inovexa Systems",
    "position": "Software Developer",
    "jobtype": "Full-time",
    "experience": "0-2 years"
  },
  {
    "company": "Cloudzen Technologies",
    "position": "Cloud Engineer",
    "jobtype": "Full-time",
    "experience": "1-3 years"
  },
  {
    "company": "Logicraft Solutions",
    "position": "Java Developer",
    "jobtype": "Full-time",
    "experience": "1-2 years"
  },
  {
    "company": "Webnexa Innovations",
    "position": "Web Developer Intern",
    "jobtype": "Internship",
    "experience": "0 years"
  },
  {
    "company": "Datavanta Systems",
    "position": "Database Engineer",
    "jobtype": "Full-time",
    "experience": "2-4 years"
  },
  {
    "company": "Softqube Technologies",
    "position": "Software Engineer",
    "jobtype": "Full-time",
    "experience": "0-2 years"
  }
]
)
}

// initiate();