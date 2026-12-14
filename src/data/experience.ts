import type { ExperienceEntry } from "./types";

export const experiences: ExperienceEntry[] = [
  {
    id: "edu-versity",
    organization: "Edu-versity",
    period: "Jan 2026 – Mar 2026",
    department: "AI & ML Department",
    roles: [
      {
        title: "Machine Learning Intern",
        responsibilities: [
          "Conducted problem analysis, dataset preparation, and feature preprocessing for industrial machine learning workflows.",
          "Developed, trained, and evaluated supervised ML and computer vision models for predictive and quality-control use cases.",
          "Documented model behavior, preprocessing pipelines, and evaluation trade-offs for technical review.",
        ],
      },
    ],
    projects: [
      {
        title: "Predictive Maintenance System",
        context: "Industrial Telemetry & Failure Forecasting",
        summary:
          "End-to-end machine learning workflow for analyzing equipment condition signals and forecasting maintenance requirements.",
        highlights: [
          "Performed exploratory data analysis, dataset preparation, and signal preprocessing.",
          "Developed and evaluated predictive classification/regression models for maintenance analysis.",
          "Structured repeatable evaluation pipelines with clear train/validation metric logging.",
        ],
        stack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Data Preprocessing"],
      },
      {
        title: "Industrial Defect Detection",
        context: "Manufacturing Quality Control",
        summary:
          "Computer vision pipeline aimed at identifying surface and structural defects in manufacturing inspection imagery.",
        highlights: [
          "Handled image dataset preparation, augmentation, and preprocessing for visual inspection.",
          "Built and evaluated computer vision defect detection models tailored to manufacturing QC.",
        ],
        stack: ["Python", "Computer Vision", "Image Preprocessing", "Model Evaluation"],
      },
    ],
  },
  {
    id: "symbionic",
    organization: "Symbionic Pvt. Ltd.",
    period: "May 2026 – Jul 2026",
    roles: [
      {
        title: "CAD Designing Intern",
        responsibilities: [
          "Created and refined 3D CAD parts and multi-component assemblies for engineering prototypes.",
          "Applied dimensional tolerances, mechanical clearances, and design-for-manufacturing considerations.",
          "Prepared technical CAD documentation and revision-ready geometry for downstream fabrication.",
        ],
      },
      {
        title: "Research and Development Intern",
        responsibilities: [
          "Supported R&D prototyping cycles through mechanical concept exploration and component evaluation.",
          "Assisted in iterative hardware testing, design trade-off analysis, and feasibility validation.",
          "Collaborated across design and engineering workflows to translate R&D requirements into physical prototypes.",
        ],
      },
    ],
    projects: [
      {
        title: "Next-Generation Gym Assistant System (NDA-Protected)",
        context: "Symbionic Pvt. Ltd. — Current-Generation Hardware & CAD R&D",
        summary:
          "Actively contributed to the current-generation Gym Assistant system at Symbionic Pvt. Ltd., advancing from the company's earlier-generation gym assistant platform through mechanical CAD refinement, R&D prototyping, and iterative validation.",
        highlights: [
          "Worked on the current-generation Gym Assistant architecture building upon Symbionic Pvt. Ltd.'s prior-generation product.",
          "Handled parametric mechanical CAD modeling, assembly refinement, and design-for-manufacturing (DFM) improvements.",
          "Executed iterative R&D prototyping, physical fit checks, and component validation.",
          "Documented engineering revisions and test feedback while maintaining strict confidentiality under NDA.",
        ],
        stack: [
          "Mechanical CAD",
          "Assembly Refinement",
          "R&D Prototyping",
          "DFM",
          "Prototype Validation",
        ],
        verificationNote:
          "Proprietary hardware, CAD files, and technical specifications are protected under a signed non-disclosure agreement (NDA) with Symbionic Pvt. Ltd.",
      },
    ],
  },
  {
    id: "skylume-visions",
    organization: "Skylume Visions",
    period: "Aug 2026 – Oct 2026",
    roles: [
      {
        title: "UAV Engineering & Manufacturing Intern",
        responsibilities: [
          "Refined UAV airframe and structural sub-assembly CAD models in SolidWorks and Fusion 360.",
          "Prepared parts for additive manufacturing, executed mechanical assembly, and performed component fit checks.",
          "Supported UAV test preparation, mechanical integration, and field flight-test exposure.",
          "Gained shop-floor exposure to subtractive and metrology workflows alongside senior manufacturing engineers.",
        ],
      },
    ],
    projects: [
      {
        title: "Cargo-Transport UAV",
        context: "Airframe CAD, Fabrication & Mechanical Integration",
        summary:
          "Contributed to structural CAD refinement, additive manufacturing preparation, and mechanical integration for a cargo-transport UAV platform.",
        highlights: [
          "Refined airframe and payload-mounting CAD assemblies using SolidWorks and Fusion 360.",
          "Prepared structural components for additive fabrication and conducted physical fit checks.",
          "Participated in mechanical integration, pre-flight UAV test preparation, and flight-test exposure.",
        ],
        stack: [
          "SolidWorks",
          "Fusion 360",
          "FDM 3D Printing",
          "Mechanical Integration",
          "UAV Test Prep",
        ],
      },
      {
        title: "LiDAR-Integrated Multirotor UAV",
        context: "Platform Exposure & Application Context",
        summary:
          "Observed and gained platform-level exposure to a publicly demonstrated LiDAR-integrated multirotor UAV and its aerial mapping application context.",
        highlights: [
          "Studied multirotor airframe integration and payload mounting layout for aerial LiDAR deployment.",
          "Scope limited to platform and application context exposure; no individual LiDAR point-cloud processing claimed.",
        ],
        stack: ["Multirotor UAV Platform", "Payload Context", "Airframe Integration"],
      },
    ],
    manufacturingExposure: {
      operated: [
        "FDM 3D printing & additive manufacturing preparation",
        "Mechanical assembly & sub-assembly integration",
        "CAD & manufacturing file preparation (SolidWorks / Fusion 360)",
        "Component tolerance & physical fit checks",
      ],
      assistedOrObserved: [
        "CO2 laser cutting (assisted / observed)",
        "CNC milling (assisted / observed)",
        "CNC routing (assisted / observed)",
        "VMC — Vertical Machining Center (assisted / observed)",
        "3D scanning (assisted / observed)",
      ],
    },
  },
  {
    id: "robohatch",
    organization: "RoboHatch",
    period: "Sep 2026 – Present",
    roles: [
      {
        title: "Product Design & Additive Manufacturing Intern",
        responsibilities: [
          "Designed functional mechanical housings, dispensing mechanisms, and 3D-printed product enclosures.",
          "Prepared iterative additive manufacturing builds and verified mechanical fit for field prototypes.",
        ],
      },
      {
        title: "Embedded Systems & IoT Intern",
        responsibilities: [
          "Integrated microcontrollers, sensors, and electromechanical actuators for smart prototype systems.",
          "Supported embedded control logic, hardware wiring, and prototype-level IoT integration.",
        ],
      },
    ],
    projects: [
      {
        title: "Seed-Dropping / Seed-Sowing Dispenser",
        context: "Agricultural Mechatronic Prototype",
        summary:
          "Mechanical seed storage and controlled release dispenser combining additive-manufactured components with embedded actuation support.",
        highlights: [
          "Designed mechanical dispensing, seed storage, and release geometry for repeatable actuation.",
          "Integrated mechanical assembly with embedded control prototype components.",
        ],
        stack: [
          "Product Design",
          "FDM Additive Manufacturing",
          "Embedded Control",
          "Mechanical Integration",
        ],
        verificationNote:
          "Associated with an agricultural dispenser initiative; prototype-level controller and peripheral checks documented.",
      },
      {
        title: "AI/ML Smart Dustbin",
        context: "Smart Waste-Management Prototype",
        summary:
          "Embedded hardware and waste-identification prototype exploring automated sorting/classification for smart waste management.",
        highlights: [
          "Integrated embedded hardware components with waste identification/classification workflows.",
          "Developed physical enclosure and prototype mechatronic assembly.",
        ],
        stack: [
          "Embedded Systems",
          "AI/ML Classification",
          "IoT Prototyping",
          "Additive Manufacturing",
        ],
        verificationNote:
          "Prototype-stage dry/wet segregation rig with Raspberry Pi 4B, ESP32, and EfficientNetV2-S classification.",
      },
    ],
  },
];
