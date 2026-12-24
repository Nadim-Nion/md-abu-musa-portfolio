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
    "Somatec Pharmaceutical Ltd.",
    "I supervise medical promotion teams, track territory performance and work with healthcare professionals in Bangladesh.",
  ],
  [
    "Jan – Jun 2026",
    "Managing Director · Part-time",
    "Future Study Abroad",
    "I managed the consultancy in Malaysia, coordinated university admissions and developed partnerships for international recruitment.",
  ],
  [
    "Feb – Dec 2025",
    "Education Consultant & International Marketing Officer · Part-time",
    "Global Assistant Ltd.",
    "I advised students on study options and worked with Malaysian universities on applications and recruitment.",
  ],
  [
    "Aug 2022 – Dec 2024",
    "Senior Area Manager",
    "One Pharma Ltd.",
    "I coached regional sales teams and used market trends to plan expansion and assess performance.",
  ],
  [
    "Dec 2011 – Jul 2022",
    "Medical Representative to Area Manager",
    "The Ibn Sina Pharmaceutical Industry Ltd.",
    "I moved from field visits and product promotion into team leadership, becoming Senior Medical Promotion Officer in 2014, Medical Promotion Executive in 2017 and Area Manager in 2020.",
  ],
];

export const email = "abumusaahmedipi@gmail.com";
export const linkedin = "https://www.linkedin.com/in/md-abu-musa-443002257/";

// Gallery Type
export type GalleryPhoto = [image: string, title: string, description: string];

// Shared descriptions
const convocationDescription = "Islamic University, Kushtia, Bangladesh • 2018";

const malaysiaDescription =
  "International Student Admissions and Recruitment • Future Study Abroad, Malaysia";

const internationalTravelDescription =
  "Travel Memories from Thailand, Singapore, India and Malaysia";

// Gallery Data
export const photos: GalleryPhoto[] = [
  // Academic Achievements
  [convocation1, "4th Convocation", convocationDescription],
  [convocation2, "4th Convocation Ceremony", convocationDescription],
  [convocation3, "4th Convocation Address", convocationDescription],

  // International University Visits
  [malaysia1, "University Visits in Malaysia", malaysiaDescription],
  [malaysia2, "University of Cyberjaya Visit", malaysiaDescription],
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
    "International Travel & Global Exposure",
    internationalTravelDescription,
  ],
  [
    internationalTravel2,
    "International Travel & Global Exposure",
    internationalTravelDescription,
  ],
  [
    internationalTravel3,
    "Exploring Pattaya City, Thailand",
    internationalTravelDescription,
  ],
  [
    internationalTravel4,
    "Taylor’s University, Malaysia",
    internationalTravelDescription,
  ],
  [
    internationalTravel5,
    "Petronas Twin Towers, Malaysia",
    internationalTravelDescription,
  ],
  [
    internationalTravel6,
    "International Travel & Global Exposure",
    internationalTravelDescription,
  ],
  [
    internationalTravel7,
    "Marina Bay Sands, Singapore",
    internationalTravelDescription,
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
