// fakeData.js
import solar from "../../assets/projects/solar.webp";
import projectImage1 from "../../assets/projects/solar1.webp";
import projectImage2 from "../../assets/projects/mcr3.jpg";
import projectImage3 from "../../assets/projects/wtc1.jpg";
import residential from "../../assets/projects/residential2.webp";
import school from "../../assets/projects/school1.webp";
import government from "../../assets/projects/government2.jpg";
import hospital from "../../assets/projects/hospital.webp";
import road from "../../assets/projects/rd.webp";
import isnpec from "../../assets/projects/inspect.jpg";
import mcr from "../../assets/projects/mcr.jpg";
import aviation from "../../assets/projects/avitaion village.jpg";
import aviation1 from "../../assets/projects/aviation1.jpg";
import aviation2 from "../../assets/projects/aviation2.jpg";
import akpabiosch1 from "../../assets/projects/akpabio sch1.jpg";
import akpabiosch2 from "../../assets/projects/akpabio sch2.jpg";
import cng from "../../assets/projects/cng station.jpg";
import cng2 from "../../assets/projects/cng1.jpg";
import cng3 from "../../assets/projects/cng2.jpg";

const projects = [
  {
    id: "uniuyo-solar-power",
    title: "Solar Power Project",
    location: "Akwa Ibom, Nigeria",
    category: "Construction",
    description: "University of Uyo Solar Power Project",

    coverImage: solar,
    images: [
      {
        img: projectImage1,
        des: "Building of a 2.9MW Solar power generation infrastructure.",
      },
      {
        img: projectImage2,
        des: "MCR Building at the Uniuyo Solar Power Project",
      },
      {
        img: projectImage3,
        des: "WTC Building at the Uniuyo Solar Power Project",
      },
      {
        img: isnpec,
        des: "Site Inpection by Officials of Government at the Uniuyo Solar Power Project ",
      },
      {
        img: mcr,
        des: "MCR Equipment installed and fully functional ",
      },
    ],
    status: "ongoing",
    year: 2024,
  },
  {
    id: "residential",
    title: "Residential",
    location: "Port Harcourt, Nigeria",
    description: ["Foundation and reinforcement work for private residence."],
    coverImage: residential,
    images: ["/projects/residential/1.jpg", "/projects/residential/2.jpg"],
    status: "completed",
    year: 2025,
  },
  {
    id: "school-construction",
    title: "School",
    location: "Port Harcourt, Nigeria",
    description: [
      "Construction of Schools with cutting-edge technology to meet world class standard.",
    ],
    coverImage: school,
    images: [
      {
        img: akpabiosch2,
        des: "Building of the main hostel, Akpabio University, Uyo.",
      },
      {
        img: akpabiosch1,
        des: "Construction of Internal roads, Akpabio University, Uyo.",
      },
    ],
    status: "completed",
    year: 2025,
  },
  {
    id: "government",
    title: "Government",
    location: "Abuja, Nigeria",
    description: [
      "Construction of Government Building with cutting-edge technology to meet world class standard.",
    ],
    coverImage: government,
    images: [
      {
        img: aviation,
        des: "Building of a 2 bedroom bungalow at the Aviation Village, Uyo.",
      },
      {
        img: aviation1,
        des: "Construction of internal roads at the Aviation Village, Uyo.",
      },
      {
        img: aviation2,
        des: "Landscaping at the Aviation Village, Uyo.",
      },
      {
        img: cng,
        des: "Construction of the Conversion Center, CNG gas station at the Permanent site, University of Uyo.",
      },
      {
        img: cng3,
        des: "Construction of the CNG gas station Canopy at the Permanent site, University of Uyo.",
      },
      {
        img: cng2,
        des: "Installation of the CNG gas Canisters at the Permanent site, University of Uyo.",
      },
    ],
    status: "completed",
    year: 2025,
  },
  {
    id: "hospital",
    title: "Hospital",
    location: "Calabar, Nigeria",
    description: [
      "Construction of Ultra-modern Hospital with cutting-edge technology to meet world class standard.",
    ],
    coverImage: hospital,
    images: ["/projects/residential/1.jpg", "/projects/residential/2.jpg"],
    status: "completed",
    year: 2025,
  },
  {
    id: "road",
    title: "Road-Construction",
    location: "Uyo, Nigeria",
    description: [
      "Construction of Dual Carriage-way with cutting-edge technology to meet world class standard.",
    ],
    coverImage: road,
    images: ["/projects/residential/1.jpg", "/projects/residential/2.jpg"],
    status: "completed",
    year: 2025,
  },
];

export default projects;
