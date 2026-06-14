import {
  Layers,
  Monitor,
  Zap,
  Triangle,
  Smartphone,
  Box,
  Map,
  Flame,
  Cpu,
  Database,
  Globe,
} from "./components/Icons";
import smvduImg from "./assets/smvduverse.png";
import samridhiImg from "./assets/samriddhiinsuranceservices.png";
import ccidesignsImg from "./assets/ccidesigns.png";
import choudharyImg from "./assets/choudharycaraccessories.png";
import enviroImg from "./assets/enviroearth.png";
import toolboxImg from "./assets/toolbox.png";
import campusHubImg from "./assets/campushub.png";
import netflixImg from "./assets/netflixclone.png";
import qrcodeImg from "./assets/qrcodewebsite.png";

import smvduVideo from "./assets/smvduverse.mp4";
import samridhiVideo from "./assets/samridhiinsuranceservices.mp4";
import ccidesignsVideo from "./assets/ccidesigns.mp4";
import choudharyVideo from "./assets/choudharycaraccessories.mp4";
import enviroVideo from "./assets/enviroearth.mp4";
import toolboxVideo from "./assets/toolbox.mp4";
import campusHubVideo from "./assets/campus-hub.mp4";
import netflixVideo from "./assets/metflix clone.mp4";
import qrcodeVideo from "./assets/qrcodewebsite.mp4";

export const PROJECTS = [
  {
    id: 1,
    title: "SMVDUverse",
    sub: "3D Immersive Campus Navigation",
    cat: "Passion Project",
    tags: [
      "React",
      "Three.js",
      "Leaflet.js",
      "Firebase",
      "MapBox GL",
      "A-Frame",
      "Pannellum",
    ],
    desc: "Full-scale immersive campus navigation for SMVDU. 3D globe entry, real 360° photosphere views, voice-assisted turn-by-turn navigation, live location sharing, admin dashboard & Firebase auth.",
    github: "https://github.com/sanayamahajan-23/smvduverse",
    live: "https://smvduverse-lyart.vercel.app",
    img: smvduImg,
    color: "#00c6a7",
    featured: true,
    video: smvduVideo,
  },
  {
    id: 2,
    title: "Samridhi Insurance",
    sub: "Live Client Website · Real Domain",
    cat: "Client Project",
    tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP"],
    desc: "Fully live insurance site at client's own domain. Service listings, team, testimonials, PHP contact forms, privacy & terms pages.",
    github: "https://github.com/sanayamahajan-23/SamridhiInsuranceService",
    live: "https://samridhiinsuranceservices.com",
    img: samridhiImg,
    color: "#26de81",
    video: samridhiVideo,
  },
  {
    id: 3,
    title: "CCI Designs",
    sub: "Capital Constructions & Interiors",
    cat: "Client Project",
    tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5", "AOS", "Swiper.js"],
    desc: "Real estate & interior design site. Animated sections, property listings, agent profiles, services with hero: Transforming Spaces, Transforming Lives.",
    github: "https://github.com/sanayamahajan-23/CCIDesigns",
    live: "https://ccidesigns.vercel.app",
    img: ccidesignsImg,
    color: "#f7b731",
    video: ccidesignsVideo,
  },
  {
    id: 4,
    title: "Choudhary Car Accessories",
    sub: "Automobile Business Website",
    cat: "Client Project",
    tags: ["HTML5", "CSS3", "JavaScript", "Carousel", "Responsive"],
    desc: "Branded storefront for a car accessories business. Services, car model carousel, 'Book Us' CTA and dark automotive aesthetic.",
    github: "https://github.com/sanayamahajan-23/ChoudharyCarAccessories",
    live: "https://choudhary-car-accessories.vercel.app/",
    img: choudharyImg,
    color: "#fc5c65",
    video: choudharyVideo,
  },
  {
    id: 5,
    title: "EnviroEarth",
    sub: "Environmental Awareness Platform",
    cat: "Client Project",
    tags: ["React", "React Router", "CSS3", "Slider"],
    desc: "Multi-page React website for EES. Home, Services, About, Mission, Contact & Join Us with custom slider and green branding.",
    github: "https://github.com/sanayamahajan-23/enviroearth",
    live: "https://enviroearth.vercel.app/",
    img: enviroImg,
    color: "#20bf6b",
    video: enviroVideo,
  },
  {
    id: 6,
    title: "Toolbox",
    sub: "Shareholder Newsletter Platform",
    cat: "Client Project",
    tags: ["React", "React Slick", "Axios", "Video Gallery"],
    desc: "React media platform for 'Shorten The Gap'. Video gallery, downloadables, banner carousel, shareholder newsletter UI.",
    github: "https://github.com/sanayamahajan-23/toolbox",
    live: "https://toolbox-eight-green.vercel.app/",
    img: toolboxImg,
    color: "#fd9644",
    video: toolboxVideo,
  },
  {
    id: 7,
    title: "CampusHub",
    sub: "Smart College Management Portal",
    cat: "Full Stack",
    tags: ["Next.js 16", "React 19", "MySQL", "Chart.js", "Dashboard"],
    desc: "Next.js 16 + React 19 college portal. Live dashboard stats, Students/Courses/Clubs modules and animated analytics charts.",
    github: "https://github.com/sanayamahajan-23/campus-hub",
    live: "https://campus-hub-tau-five.vercel.app",
    img: campusHubImg,
    color: "#45aaf2",
    video: campusHubVideo,
  },
  {
    id: 8,
    title: "Netflix Clone",
    sub: "Streaming UI Frontend Clone",
    cat: "Personal Project",
    tags: ["HTML5", "CSS3", "JavaScript", "TMDB API"],
    desc: "Pixel-perfect Netflix UI clone. Featured hero banner, ORIGINALS carousel, responsive dark layout powered by real TMDB data.",
    github: "https://github.com/sanayamahajan-23/NetflixClone",
    live: "https://netflix-clone-sanaya.vercel.app/",
    img: netflixImg,
    color: "#e74c3c",
    video: netflixVideo,
  },
  {
    id: 9,
    title: "QR Code Generator",
    sub: "Full-Stack Utility with Email",
    cat: "Personal Project",
    tags: ["Node.js", "Express", "EJS", "Nodemailer", "QRCode"],
    desc: "Full-stack QR generator. Enter URL → generate QR → download PNG → email it via Nodemailer/Mailjet.",
    github: "https://github.com/sanayamahajan-23/qrcodewebsite",
    live: "https://qrcodewebsite-bice.vercel.app/",
    img: qrcodeImg,
    color: "#a55eea",
    video: qrcodeVideo,
  },
];

export const FILTER_TABS = [
  "All",
  "Client Project",
  "Passion Project",
  "Full Stack",
  "Personal Project",
];

export const SKILLS = [
  { name: "React.js", pct: 90, Icon: Layers, cat: "Frontend" },
  { name: "HTML5 & CSS3", pct: 95, Icon: Monitor, cat: "Frontend" },
  { name: "JavaScript ES6+", pct: 88, Icon: Zap, cat: "Frontend" },
  { name: "Next.js", pct: 72, Icon: Triangle, cat: "Frontend" },
  { name: "Bootstrap", pct: 85, Icon: Smartphone, cat: "Frontend" },
  { name: "Three.js / R3F", pct: 78, Icon: Box, cat: "3D & Maps" },
  { name: "Leaflet / MapBox", pct: 80, Icon: Map, cat: "3D & Maps" },
  { name: "Firebase", pct: 74, Icon: Flame, cat: "Backend" },
  { name: "Node.js / Express", pct: 68, Icon: Cpu, cat: "Backend" },
  { name: "MySQL / MongoDB", pct: 64, Icon: Database, cat: "Backend" },
  { name: "Git & GitHub", pct: 88, Icon: Monitor, cat: "Tools" },
  { name: "Vercel Deploy", pct: 90, Icon: Globe, cat: "Tools" },
];
