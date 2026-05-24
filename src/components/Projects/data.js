// fakeData.js
import solar from '../../assets/projects/solar.webp';
import projectImage1 from '../../assets/projects/20251017_80329AMByGPSMapCamera@-857604530.jpg';
import projectImage2 from '../../assets/projects/20251017_80637AMByGPSMapCamera@415930798.jpg';
import projectImage3 from '../../assets/projects/20251017_80735AMByGPSMapCamera@1237993453.jpg';
import residential from '../../assets/projects/residential.webp';
import school from '../../assets/projects/school1.webp';
import government from '../../assets/projects/government.webp';
import hospital from '../../assets/projects/hospital.webp';
import road from '../../assets/projects/rd.webp';

const projects = [
  {
    id: "uniuyo-block-work",
    title: "Solar Power Project",
    location: "Akwa Ibom, Nigeria",
    category: "Construction",
    description:
      "Building of a 2.9MW Solar power generation infrastructure.",
    coverImage: solar,
    images: [
      projectImage1,projectImage2,projectImage3
    ],
    status: "ongoing",
    year: 2024,
  },
  {
    id: "residential-foundation",
    title: "Residential",
    location: "Port Harcourt, Nigeria",
    description: "Foundation and reinforcement work for private residence.",
    coverImage: residential,
    images: ["/projects/residential/1.jpg", "/projects/residential/2.jpg"],
    status: "completed",
    year: 2025,
  },
  {
    id: "school-construction",
    title: "School",
    location: "Port Harcourt, Nigeria",
    description: "Construction of Schools with cutting-edge technology to meet world class standard.",
    coverImage: school,
    images: ["/projects/residential/1.jpg", "/projects/residential/2.jpg"],
    status: "completed",
    year: 2025,
  },
  {
    id: "government",
    title: "Government",
    location: "Abuja, Nigeria",
    description: "Construction of Government Building with cutting-edge technology to meet world class standard.",
    coverImage: government,
    images: ["/projects/residential/1.jpg", "/projects/residential/2.jpg"],
    status: "completed",
    year: 2025,
  },
  {
    id: "hospital",
    title: "Hospital",
    location: "Calabar, Nigeria",
    description: "Construction of Ultra-modern Hospital with cutting-edge technology to meet world class standard.",
    coverImage: hospital,
    images: ["/projects/residential/1.jpg", "/projects/residential/2.jpg"],
    status: "completed",
    year: 2025,
  },
  {
    id: "road",
    title: "Road-Construction",
    location: "Uyo, Nigeria",
    description: "Construction of Dual Carriage-way with cutting-edge technology to meet world class standard.",
    coverImage: road,
    images: ["/projects/residential/1.jpg", "/projects/residential/2.jpg"],
    status: "completed",
    year: 2025,
  },
];

export default projects;
