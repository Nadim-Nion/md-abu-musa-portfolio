// Gallery Images
import convocation1 from "../assets/images/convocation-1.webp";
import convocation2 from "../assets/images/convocation-2.webp";
import convocation3 from "../assets/images/convocation-3.webp";

import malaysia1 from "../assets/images//malaysia-1.webp";
import malaysia2 from "../assets/images/malaysia-2.webp";
import malaysia3 from "../assets/images/malaysia-3.webp";

import annualGroupTour from "../assets/images/annual-group-tour.webp";
import atMyOffice from "../assets/images/at-my-office.webp";
import dynamicTeamMember from "../assets/images/dynamic-team-member.webp";
import manager from "../assets/images/manager.webp";
import nationalConf from "../assets/images/national-conf.webp";
import pharmaSales from "../assets/images/pharma-sales.webp";
import professionalInteraction from "../assets/images/professional-interaction.webp";
import teamMemberCelebration from "../assets/images/team-member-celebration.webp";
import zonalBestPerformer from "../assets/images/zonal-best-performer.webp";
// International Travel Images
import internationalTravel1 from "../assets/images/international-travel-1.webp";
import internationalTravel2 from "../assets/images/international-travel-2.webp";
import internationalTravel3 from "../assets/images/international-travel-3.webp";
import internationalTravel4 from "../assets/images/international-travel-4.webp";
import internationalTravel5 from "../assets/images/international-travel-5.webp";
import internationalTravel6 from "../assets/images/international-travel-6.webp";
import internationalTravel7 from "../assets/images/international-travel-7.webp";

// Certificate Images
import medicalCertificate from "../assets/images/certificates/Certificate-3.webp";
import databaseCertificate from "../assets/images/certificates/Database_Programming_Certificate.webp";
import englishCertificate from "../assets/images/certificates/Spoken_English_Course.webp";
import leadershipCertificate from "../assets/images/certificates/training.webp";

export const nav = [
  "Home",
  "About",
  "Experience",
  "Education",
  "Research",
  "Certificates",
  "Gallery",
  "Contact",
];
export const roles = [
  [
    "Oct 2026 – Present",
    "Field Manager, Sales & Marketing",
    "Somatec Pharmaceutical Ltd. Bangladesh",
    "Lead and supervise medical promotion teams to achieve sales and marketing objectives. Monitor territory performance, market trends and business growth opportunities. Strengthen relationships with healthcare professionals and implement promotional strategies.",
  ],
  [
    "Jan – Jun 2026",
    "Managing Director · Part-time",
    "Future Study Abroad, Malaysia",
    "Manage overall consultancy operations and business development activities.Coordinate international university admissions and student recruitment.Develop institutional partnerships and strategic relationships with Malaysian universities.",
  ],
  [
    "Feb – Dec 2025",
    "Education Consultant & International Marketing Officer · Part-time",
    "Global Assistant Ltd. Malaysia",
    "Advise prospective students on international education opportunities and admission processes.Coordinate student applications and university admissions.Support international marketing activities and institutional partnerships with Malaysian universities.",
  ],
  [
    "Aug 2022 – Dec 2024",
    "Senior Area Manager (Sales & Marketing)",
    "One Pharma Ltd. Bangladesh",
    "Supervised area-level sales operations and guided sales teams to achieve business objectives.Developed territory sales plans, identified market opportunities and monitored sales performance.Motivated and supported team members while ensuring effective execution of sales and marketing strategies.",
  ],
  [
    "Jan 2020 – Jul 2022",
    "Area Manager (Sales & Marketing)",
    "The Ibn Sina Pharmaceutical Industry Ltd. Bangladesh",
    "Managed area-level sales operations and supervised medical promotion teams.Developed sales plans and monitored territory performance to achieve business targets.Built relationships with healthcare professionals and implemented market development strategies.",
  ],
  [
    "Dec 2011 – Dec 2019",
    "Medical Representative to Medical Promotion Executive (Sales & Marketing)",
    "The Ibn Sina Pharmaceutical Industry Ltd. Bangladesh",
    "Started my career in pharmaceutical field sales, product promotion and healthcare professional engagement.Promoted to Senior Medical Promotion Officer in 2014 and Medical Promotion Executive in 2017.Gained experience in territory management, market development and pharmaceutical marketing.",
  ],
];

export const email = "abumusaahmedipi@gmail.com";
export const linkedin = "https://www.linkedin.com/in/md-abu-musa-443002257/";

// Gallery Type
export type GalleryPhoto = [image: string, title: string, description: string];

// Shared descriptions
const convocationDescription = "Islamic University, Kushtia, Bangladesh • 2018";

const malaysiaDescription =
  "Visiting the University of Cyberjaya, Malaysia, and experiencing its academic environment, modern campus facilities, and international higher education setting.";

const malaysiaDescription2 =
  "Visiting Asia Pacific University of Technology & Innovation (APU), Malaysia, and exploring its modern campus, innovative learning environment, and international academic community.";

const malaysiaTravelDescription3 =
  "Visiting Taylor’s University, Malaysia, and gaining exposure to its international academic environment, modern campus facilities, and multicultural educational setting.";

const malaysiaTravelDescription4 =
  "Visiting the iconic Petronas Twin Towers, a symbol of Malaysia’s modern architecture, urban development, and international prominence.";

const singaporeTravelDescription =
  "Visiting the iconic Marina Bay Sands and experiencing Singapore’s modern architecture, urban development, and vibrant international environment.";

const indiaTravelDescription =
  "Capturing a travel moment at Chennai International Airport, India, as part of my international travel experience and exposure to global connectivity at Kolkata, Vellore and Chennai.";

const thailandTravelDescription =
  "Exploring Pattaya, Thailand, and experiencing its vibrant tourism, cultural diversity, and international atmosphere.";

const bangladeshTravelDescription =
  "Beginning my first international journey to Malaysia for higher education, marking an important milestone in my academic journey and personal development.";

// Gallery Data
export const photos: GalleryPhoto[] = [
  // Academic Achievements
  [convocation1, "4th Convocation", convocationDescription],
  [convocation2, "4th Convocation Ceremony", convocationDescription],
  [convocation3, "4th Convocation Address", convocationDescription],

  // International University Visits
  [
    malaysia1,
    "Academic & International Experience – Asia Pacific University (APU), Malaysia",
    malaysiaDescription2,
  ],
  [
    malaysia2,
    "Academic & International Experience – University of Cyberjaya, Malaysia",
    malaysiaDescription,
  ],
  [malaysia3, "Collaboration with Malaysian Universities", malaysiaDescription],

  // Professional Training & Conferences
  [
    pharmaSales,
    "Pharma Sales Leadership for High Performance",
    "A two-day, methods-based workshop on pharmaceutical sales leadership and high performance.",
  ],
  [
    nationalConf,
    "National Conference 2020",
    "The Ibn Sina Pharmaceutical Industry Ltd. • Hotel Sea Palace, Cox’s Bazar, Bangladesh.",
  ],

  // Awards & Recognition
  [
    zonalBestPerformer,
    "Zonal Best Performance Award 2019",
    "Recognized by The Ibn Sina Pharmaceutical Industry Ltd. for outstanding performance and professional contributions at the zonal level.",
  ],

  // Professional Engagement
  [
    professionalInteraction,
    "Professional Interaction with Sales Leadership",
    "With the National Sales Manager and Regional Sales Manager at the Zonal Conference 2022, One Pharma Ltd., Bangladesh.",
  ],
  [
    manager,
    "Zonal Budget Meeting 2023",
    "With my National Sales Manager and colleagues at the Zonal Budget Meeting of One Pharma Ltd., Bangladesh.",
  ],
  [
    dynamicTeamMember,
    "Zonal Budget Meeting 2025",
    "With my dynamic team members at One Pharma Ltd., Bangladesh. Held in December 2024.",
  ],

  // Corporate Activities
  [
    annualGroupTour,
    "Annual Group Tour to Cox’s Bazar and Saint Martin’s Island",
    "Team bonding and corporate engagement with colleagues from The Ibn Sina Pharmaceutical Industry Ltd.",
  ],
  [
    atMyOffice,
    "At My Office as Managing Director",
    "Future Study Abroad, Malaysia.",
  ],
  [
    teamMemberCelebration,
    "Team Member Celebration",
    "Celebrating with my team at Future Study Abroad, Malaysia.",
  ],

  // International Travel & Global Exposure
  [
    internationalTravel1,
    // "International Travel & Global Exposure",
    "International Travel and Global Exposure – Chennai International Airport, India",
    indiaTravelDescription,
  ],
  [
    internationalTravel2,
    // "International Travel & Global Exposure",
    "International Travel and Global Exposure – Hazrat Shahjalal International Airport, Bangladesh",
    bangladeshTravelDescription,
  ],
  [
    internationalTravel3,
    // "Exploring Pattaya City, Thailand",
    "International Travel and Global Exposure – Pattaya, Thailand",
    thailandTravelDescription,
  ],
  [
    internationalTravel4,
    // "Taylor’s University, Malaysia",
    "Academic & International Experience – Taylor’s University, Malaysia",
    malaysiaTravelDescription3,
  ],
  [
    internationalTravel5,
    // "Petronas Twin Towers, Malaysia",
    "International Travel and Global Exposure – PETRONAS Twin Towers, Kuala Lumpur, Malaysia",
    malaysiaTravelDescription4,
  ],
  [
    internationalTravel6,
    // "International Travel & Global Exposure",
    "International Travel and Global Exposure – Chennai International Airport, India",
    indiaTravelDescription,
  ],
  [
    internationalTravel7,
    // "Marina Bay Sands, Singapore",
    "International Travel and Global Exposure – Marina Bay Sands, Singapore",
    singaporeTravelDescription,
  ],
];

export const educationData = [
  {
    id: 1,
    year: "2026",
    degree: "MBA in Healthcare Management",
    institution: "Lincoln University College",
    location: "Malaysia",
  },
  {
    id: 2,
    year: "2010",
    degree: "BA in Arabic Language & Literature",
    institution: "Islamic University",
    location: "Kushtia, Bangladesh",
  },
];

// Certificates Data
export const certificates = [
  {
    id: 1,
    image: medicalCertificate,
    title: "Rural Medical Practitioner (RMP) Refresher Training",
    organization: "Office of the Civil Surgeon, Brahmanbaria",
    date: "15 November 2022",
    description:
      "Completed a 21-day refresher course in primary health care, health education, disease prevention, maternal and child health, diarrhoeal disease control and family planning at Nabinagar Upazila Hospital.",
  },
  {
    id: 2,
    image: leadershipCertificate,
    title: "Advanced Leadership & Selling Skills",
    organization: "The Ibn Sina Pharmaceutical Industry Ltd.",
    date: "22–23 November 2020",
    description:
      "Completed a two-day professional training programme on advanced leadership and selling skills for first-line supervisors at the IPI Training Center, Bosila, Dhaka.",
  },
  {
    id: 3,
    image: englishCertificate,
    title: "Spoken English Language Course",
    organization: "FM Institute",
    date: "20 October 2012",
    description:
      "Successfully completed a 12-week spoken English language course at FM Institute, an English language laboratory and research centre, achieving Grade A.",
  },
  {
    id: 4,
    image: databaseCertificate,
    title: "Database Programming",
    organization: "Bangladesh Technical Education Board, Dhaka",
    date: "July–December 2011",
    description:
      "Successfully completed a six-month, 360-hour National Skill Standard Basic Course in Database Programming, achieving Grade A+. Certificate issued on 24 March 2012.",
  },
] as const;

export type Certificate = (typeof certificates)[number];

// Additional Training Data
export const additionalTraining = [
  // {
  //   id: 1,
  //   year: "2022",
  //   title: "Rural Medical Practitioner",
  //   organization: "Primary Health Care, Nabinagar Upazila Hospital",
  // },
  // {
  //   id: 2,
  //   year: "2020",
  //   title: "Advanced Leadership Training",
  //   organization: "The Ibn Sina Pharmaceutical Industry Ltd.",
  // },
  {
    id: 3,
    year: "2013",
    title: "English (Elective)",
    organization: "Moulvibazar Government College",
  },
  // {
  //   id: 4,
  //   year: "2012",
  //   title: "Spoken English Language Course",
  //   organization: "FM Institute",
  // },
  // {
  //   id: 5,
  //   year: "2011",
  //   title: "Database Programming",
  //   organization: "Bangladesh Technical Education Board",
  // },
] as const;
