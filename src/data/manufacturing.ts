import type { ManufacturingStage } from "./types";

export const manufacturingOverview = {
  title: "Hardware Fabrication & Manufacturing Exposure",
  summary:
    "Hands-on experience spans parametric CAD, FDM additive manufacturing, mechatronic assembly, and fit verification across UAV airframes, robotics frames, and IoT prototypes—complemented by assisted and observed shop-floor exposure to industrial CNC, VMC, laser cutting, and 3D scanning.",
  distinctionNote:
    "Direct operator experience (CAD, FDM printing, assembly, fit checks) is explicitly separated from assisted, observed, or theoretical industrial machining exposure at Skylume Visions and product prototyping at RoboHatch.",
};

export const manufacturingStages: ManufacturingStage[] = [
  {
    code: "STAGE 01",
    title: "Mechanical Design",
    exposureLevel: "Direct Operator (Personal, Symbionic, Skylume Visions & RoboHatch)",
    scope:
      "Parametric 3D component and multi-part assembly modeling, kinematic/URDF setup, and iterative tolerance refinement before fabrication.",
    processesAndTools: [
      "SolidWorks (parts, assemblies, UAV airframe & payload mounts)",
      "Autodesk Fusion 360 (parametric assemblies & DFM refinement)",
      "OpenSCAD (parametric controller enclosures)",
      "URDF / Xacro, PyBullet & Gazebo 11 kinematic validation",
    ],
    materialsAndTolerances:
      "Design-for-manufacturing clearances and tolerance refinement for 3D-printed brackets, servo horns, fasteners, and UAV payload structures.",
    linkedProjects: [
      { label: "REX Quadruped", href: "/projects/rex-quadruped-robot" },
      { label: "Cargo-Transport UAV", href: "/projects/cargo-transport-uav" },
      { label: "INTENT Wheelchair", href: "/projects/intent-assistive-wheelchair" },
      { label: "PROMETHEUS Arm", href: "/projects/prometheus-arm" },
    ],
  },
  {
    code: "STAGE 02",
    title: "Additive Manufacturing",
    exposureLevel: "Direct Operator (Skylume Visions, RoboHatch & Personal Builds)",
    scope:
      "End-to-end FDM 3D printing workflow including slicing preparation, print orientation for structural load paths, and physical printed component iteration.",
    processesAndTools: [
      "FDM 3D Printing & Slicing Preparation",
      "Load-Path Print Orientation & Support Strategy",
      "Physical Printed Structural Brackets, Enclosures & Dispensers",
    ],
    materialsAndTolerances:
      "PLA / PETG / structural polymer prototyping with post-print dimensional fit verification for bearings, servos, and hardware fasteners.",
    linkedProjects: [
      { label: "REX Quadruped (STL v2.2)", href: "/projects/rex-quadruped-robot" },
      { label: "Cargo-Transport UAV", href: "/projects/cargo-transport-uav" },
      { label: "Seed-Dropping Dispenser", href: "/projects/seed-dropping-dispenser" },
      { label: "AI/ML Smart Dustbin", href: "/projects/ai-ml-smart-dustbin" },
    ],
  },
  {
    code: "STAGE 03",
    title: "Machining and Production",
    exposureLevel: "Assisted / Observed / Theoretical Exposure (Skylume Visions)",
    scope:
      "Shop-floor exposure during UAV engineering internship observing and assisting senior engineers with subtractive machining, sheet cutting, and 3D metrology—explicitly distinct from personally operated FDM printing and mechanical assembly.",
    processesAndTools: [
      "CNC Milling (assisted / observed)",
      "CNC Routing (assisted / observed)",
      "Vertical Machining Center — VMC (assisted / observed)",
      "CO2 Laser Cutting (assisted / observed)",
      "3D Scanning & Geometry Reference (assisted / observed)",
    ],
    materialsAndTolerances:
      "Observed industrial toolpath workflows, fixture alignment, and sheet/plate tolerances for airframe components (not claimed as solo machinist operation).",
    linkedProjects: [
      { label: "Cargo-Transport UAV", href: "/projects/cargo-transport-uav" },
      { label: "Skylume Visions Internship", href: "/experience" },
    ],
  },
  {
    code: "STAGE 04",
    title: "Prototyping and Assembly",
    exposureLevel: "Direct Operator (Skylume Visions, RoboHatch & Personal Builds)",
    scope:
      "Mechanical sub-assembly, fastener and mounting integration, power/signal electrical wiring, and iterative prototype refinement.",
    processesAndTools: [
      "Mechanical Assembly, Fasteners & Structural Mounting",
      "Electrical Integration (BTS7960, L298N, PCA9685, 5V Relays)",
      "Dual-MCU UART / ESP-NOW Harnesses & Hardware E-Stops",
      "Iterative Prototype Fit & Clearance Refinement",
    ],
    materialsAndTolerances:
      "Strain relief, logic-to-power isolation, and benchtop continuity checks prior to powered bring-up.",
    linkedProjects: [
      { label: "ARATOR Rover", href: "/projects/arator-rover" },
      { label: "HELIOS MOTION", href: "/projects/helios-motion-solar-tracker" },
      { label: "INTENT Wheelchair", href: "/projects/intent-assistive-wheelchair" },
      { label: "SYNTERRA Platform", href: "/projects/synterra-precision-ag" },
    ],
  },
  {
    code: "STAGE 05",
    title: "Testing and Validation",
    exposureLevel: "Direct Operator & UAV Test-Prep Exposure",
    scope:
      "Functional benchtop testing, mechanical fit checks, hardware debugging, UAV pre-flight test preparation, and robotics system demonstrations.",
    processesAndTools: [
      "Mechanical Fit & Dimensional Clearance Checks",
      "Hardware Debugging & 500ms/700ms Watchdog / E-Stop Verification",
      "UAV Pre-Flight Test Prep & Flight-Test Exposure (Skylume Visions)",
      "Live Robotics & Telemetry Demonstrations",
    ],
    materialsAndTolerances:
      "Explicit separation of bench-verified hardware, simulation-verified stacks, and prototype-stage builds.",
    linkedProjects: [
      { label: "INTENT Wheelchair", href: "/projects/intent-assistive-wheelchair" },
      { label: "REX Quadruped", href: "/projects/rex-quadruped-robot" },
      { label: "SYNTERRA Platform", href: "/projects/synterra-precision-ag" },
      { label: "Cargo-Transport UAV", href: "/projects/cargo-transport-uav" },
    ],
  },
];
