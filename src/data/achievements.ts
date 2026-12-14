import type { AchievementItem } from "./types";

export const achievements: AchievementItem[] = [
  // =========================================================================
  // 1. COMPETITIONS, HACKATHONS & ROBOTICS EVENTS
  // =========================================================================
  {
    title: "THREX Hackathon — 6th Place Final Round (Team REX)",
    category: "Competition / Hackathon",
    issuer: "THREX Hackathon",
    status: "Verified via LinkedIn",
    notes:
      "3-Day THREX Hackathon finalist placement with Team REX for designing, 3D printing, and assembling the REX quadruped robotic dog.",
    evidenceLinks: [
      {
        label: "LinkedIn Post (Finalist Certificate)",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7428267134130233344/",
      },
      {
        label: "Post-Hackathon Validation",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7431125577073422336/",
      },
    ],
  },
  {
    title: "Roboyudh 2026 — 2nd Place (Robo Soccer)",
    category: "Competition / Hackathon",
    issuer: "Sathyabama Institute of Science & Technology, Chennai",
    issued: "Mar 2026",
    status: "Verified via LinkedIn",
    notes:
      "Secured 2nd Place in the Robo Soccer robotics competition at Roboyudh 2026.",
  },
  {
    title: "Roboyudh 2026 — RoboSumo",
    category: "Competition / Hackathon",
    issuer: "Sathyabama Institute of Science & Technology, Chennai",
    issued: "Feb 2026",
    status: "Verified via LinkedIn",
    notes:
      "Received Certificate of Participation competing in the RoboSumo autonomous/combat robotics event at Roboyudh 2026.",
  },
  {
    title: "Zoho Hackathon — 4th Place (REX Project)",
    category: "Competition / Hackathon",
    issuer: "Zoho",
    issued: "Feb 2026",
    status: "Verified via LinkedIn",
    notes:
      "Awarded 4th Place at the Zoho Hackathon for engineering and presenting the REX quadruped robotics project.",
  },
  {
    title: "Smart India Hackathon (SIH) — Nominated for Finals (Team Sortifyx)",
    category: "Competition / Hackathon",
    issuer: "Smart India Hackathon / Sathyabama Startup Cell",
    status: "Verified via LinkedIn",
    notes:
      "Institute-nominated and shortlisted for the Smart India Hackathon Internal Edition & Finals with Team Sortifyx for the AI/ML-assisted Smart Waste Management Dustbin prototype (Raspberry Pi 4B, ESP32, and EfficientNetV2-S).",
    evidenceLinks: [
      {
        label: "LinkedIn SIH Nomination Post",
        url: "https://www.linkedin.com/posts/abishek-kishan_i-am-really-glad-to-share-that-our-smart-ugcPost-7507769934110863360--DGi/",
      },
      {
        label: "Smart Dustbin Prototype Post",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7515035402756464640/",
      },
    ],
  },
  {
    title: "Startup Fest 2026 — Custom LiDAR Multirotor UAV Showcase",
    category: "Competition / Hackathon",
    issuer: "Sathyabama Institute of Science & Technology / Skylume Visions",
    issued: "2026",
    status: "Verified via LinkedIn",
    notes:
      "Exhibited a custom-built multirotor UAV platform integrated with LiDAR alongside Skylume Visions.",
    evidenceLinks: [
      {
        label: "LinkedIn Showcase Post",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7506328693942816768/",
      },
    ],
  },
  {
    title: "Technathon 2025 — Top 4 Finalist",
    category: "Competition / Hackathon",
    issuer: "Technathon",
    issued: "2025",
    status: "Documented on CV",
    notes:
      "Placed Top 4 at Technathon 2025 as recorded on the engineering CV.",
  },

  // =========================================================================
  // 2. WORKSHOPS & TECHNICAL MENTORING
  // =========================================================================
  {
    title: "AICTE IDEA Lab, Sathyabama Institute — Innovation & Prototyping Workshop",
    category: "Mentoring / Workshop",
    issuer: "AICTE IDEA Lab, Sathyabama Institute",
    status: "Verified via LinkedIn",
    notes:
      "Presented the Raspberry Pi-powered REX quadruped robotic platform (mechanical design, fabrication, and electronics) and guided students on CNC, CO2 laser, and 3D printing during workshop sessions.",
    evidenceLinks: [
      {
        label: "LinkedIn Workshop Post",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7508561495602151425/",
      },
    ],
  },

  // =========================================================================
  // 3. EDUCATION CERTIFICATIONS & LICENSING (BY DOMAIN)
  // =========================================================================
  // --- Robotics, Control & Simulation ---
  {
    title: "Simulink Fundamentals",
    category: "Certification / Training",
    domain: "Robotics, Control & Simulation",
    issuer: "MathWorks Training Services",
    issued: "Jul 2026",
    status: "Verified via LinkedIn",
    notes:
      "Completed 100% of the MathWorks Simulink Fundamentals self-paced training course (9h 25m) covering block-diagram modeling and dynamic system simulation.",
    evidenceLinks: [
      {
        label: "Verify Simulink Certificate",
        url: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=b7a2f0a0-0228-4be4-955c-2d2528cd9646&",
      },
    ],
  },
  {
    title: "Image Processing Onramp",
    category: "Certification / Training",
    domain: "Robotics, Control & Simulation",
    issuer: "MathWorks",
    issued: "Jun 2026",
    status: "Verified via LinkedIn",
    notes:
      "Completed MathWorks Image Processing Onramp covering image filtering, segmentation, and computer-vision preprocessing workflows.",
    evidenceLinks: [
      {
        label: "Verify Image Processing Certificate",
        url: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=b63491b0-5988-415e-815f-c754aad11a0e&",
      },
    ],
  },

  // --- AI, Cloud & Data Science ---
  {
    title: "Cloud Computing",
    category: "Certification / Training",
    domain: "AI, Cloud & Data Science",
    issuer: "NPTEL",
    issued: "Nov 2026",
    credentialId: "NPTEL26CS150S685126050",
    status: "Verified via LinkedIn",
    notes:
      "Completed NPTEL Cloud Computing certification covering virtualization, distributed cloud architectures, and service models.",
  },
  {
    title: "Cloud Computing with AI",
    category: "Certification / Training",
    domain: "AI, Cloud & Data Science",
    issuer: "Unstop",
    issued: "Jul 2026",
    credentialId: "4cee45fb-fa7b-4875-a730-738755857a88",
    status: "Verified via LinkedIn",
    notes:
      "Completed Unstop Certificate of Completion for Cloud Computing with AI.",
    evidenceLinks: [
      {
        label: "Verify Unstop Certificate",
        url: "https://unstop.com/certificate-preview/4cee45fb-fa7b-4875-a730-738755857a88",
      },
    ],
  },
  {
    title: "Python for Data Science",
    category: "Certification / Training",
    domain: "AI, Cloud & Data Science",
    issuer: "Reliance Foundation",
    issued: "Apr 2025",
    status: "Verified via LinkedIn",
    notes:
      "Completed Reliance Foundation Skilling Academy certification in Python for Data Science.",
  },

  // --- IoT & Embedded Systems ---
  {
    title: "IoT and Smart Automation Devices with AI",
    category: "Certification / Training",
    domain: "IoT & Embedded Systems",
    issuer: "Technots",
    issued: "Sep 2026",
    status: "Verified via LinkedIn",
    notes:
      "Completed certification in IoT and Smart Automation Devices with AI covering connected embedded sensors and intelligent edge automation.",
  },

  // --- Programming & Foundations ---
  {
    title: "Python (Basic)",
    category: "Certification / Training",
    domain: "Programming & Foundations",
    issuer: "HackerRank",
    issued: "Apr 2025",
    credentialId: "20F44E0E5A76",
    status: "Verified via LinkedIn",
    notes:
      "Passed the HackerRank Python (Basic) skill certification assessment.",
    evidenceLinks: [
      {
        label: "Verify Python Certificate",
        url: "https://www.hackerrank.com/certificates/iframe/20f44e0e5a76",
      },
    ],
  },
  {
    title: "Go Programming Language (Basic)",
    category: "Certification / Training",
    domain: "Programming & Foundations",
    issuer: "HackerRank",
    issued: "Apr 2025",
    status: "Verified via LinkedIn",
    notes:
      "Passed the HackerRank Go (Basic) skill certification assessment.",
    evidenceLinks: [
      {
        label: "Verify Go Certificate",
        url: "https://www.hackerrank.com/certificates/iframe/e60bdd903c07",
      },
      {
        label: "Go Basics LinkedIn Post",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7316016323547844608/",
      },
    ],
  },
];
