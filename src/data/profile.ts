import type { ProfileData } from "./types";

export const profile: ProfileData = {
  name: "Sam Joseph",
  headline: "Engineering Intelligent Systems. Building Real-World Machines.",
  tagline:
    "Hardware-Integrated AI | Robotics | UAV Engineering | Embedded Systems | Mechanical Design",
  heroSummary:
    "I'm Sam Joseph, an Artificial Intelligence and Robotics engineering undergraduate focused on building intelligent physical systems through robotics, UAV engineering, embedded intelligence, mechanical design and manufacturing.",
  location: "Chennai, Tamil Nadu, India",
  degree: "B.E. Computer Science, Artificial Intelligence & Robotics",
  institution: "Sathyabama Institute of Science & Technology, Chennai",
  educationPeriod: "2024–2028",
  cgpa: "7.36/10",
  academicStatus:
    "Currently pursuing undergraduate degree (Expected graduation: 2028)",
  expectedGraduation: "2028",
  githubUrl: "https://github.com/sam-black007",
  linkedinUrl: "https://in.linkedin.com/in/sam-josephtimothyh007",
  emailPlaceholder: "contact@samjoseph-engineering.example",
  emailConfirmed: false,
  engineeringDomains: [
    {
      code: "01 / AI & ML",
      title: "Applied AI & Machine Learning",
      summary:
        "End-to-end data preprocessing, computer vision pipelines, calibrated tabular ensembles, and explainable inference systems designed for real-world deployment.",
      capabilities: [
        "Scikit-Learn, XGBoost & TensorFlow",
        "OpenCV & MediaPipe Vision",
        "SHAP Explainability & Calibration",
        "FastAPI & Flask Inference APIs",
      ],
    },
    {
      code: "02 / ROBOTICS",
      title: "Robotics & Autonomous Systems",
      summary:
        "Kinematics, simulation-to-hardware architecture, ROS/ROS2 motion planning, and multi-actuator mechatronic integration for legged, wheeled, and manipulator platforms.",
      capabilities: [
        "ROS 1 Noetic & ROS 2 Humble",
        "MoveIt!, Gazebo & PyBullet",
        "6-DOF Inverse Kinematics & URDF",
        "Multi-DOF Servo & Skid-Steer Control",
      ],
    },
    {
      code: "03 / UAV & AERO",
      title: "UAV Engineering & Airframe Integration",
      summary:
        "Airframe CAD refinement, payload mounting, additive fabrication prep, mechanical fit checks, and flight-test preparation for multirotor and cargo-transport UAVs.",
      capabilities: [
        "Cargo-Transport UAV Structures",
        "SolidWorks & Fusion 360 Airframes",
        "Sub-Assembly Integration & Fit Checks",
        "Pre-Flight & Field Test Exposure",
      ],
    },
    {
      code: "04 / EMBEDDED",
      title: "Embedded Systems & IoT Telemetry",
      summary:
        "Deterministic dual-MCU architectures, low-latency wireless links, hardware safety watchdogs, sensor fusion, and real-time web/telemetry dashboards.",
      capabilities: [
        "ESP32, Arduino Mega & UNO R3",
        "ESP-NOW, UART & I2C Protocols",
        "Hardware E-Stops & Watchdogs",
        "Motor Drivers & Relay Actuation",
      ],
    },
    {
      code: "05 / CAD & DFM",
      title: "Mechanical Design & Manufacturing",
      summary:
        "Parametric 3D modeling, tolerance-aware assembly design, FDM additive manufacturing, and workshop exposure across CNC, VMC, laser cutting, and 3D scanning.",
      capabilities: [
        "SolidWorks, Fusion 360 & OpenSCAD",
        "FDM 3D Printing & Slicing Prep",
        "CNC / VMC / CO2 Laser Exposure",
        "Mechatronic Enclosure Design",
      ],
    },
    {
      code: "06 / FULL-STACK",
      title: "Telemetry & Decision Interfaces",
      summary:
        "Connecting physical hardware and ML models to responsive web consoles, WebSocket streams, and structured clinical or agricultural decision dashboards.",
      capabilities: [
        "React 18, Next.js 14 & TypeScript",
        "WebSockets & AsyncWebServer",
        "Real-Time Sensor Visualization",
        "Privacy-First Local Desktop Tools",
      ],
    },
  ],
  aboutNarrative: {
    academicBackground:
      "Pursuing a B.E. in Computer Science, Artificial Intelligence & Robotics at Sathyabama Institute of Science & Technology, Chennai (2024–2028, CGPA: 7.36/10). My coursework and independent lab work bridge software intelligence with physical hardware constraints.",
    engineeringPhilosophy:
      "Intelligent software only delivers value in the physical world when paired with reliable mechanical design, deterministic embedded control, and honest validation. I prioritize building testable, safety-bounded systems over theoretical demos.",
    integrationApproach:
      "Across robotics, UAVs, and IoT platforms, I work across the full stack—from CAD geometry and 3D-printed mounts to microcontroller firmware, ROS/simulation pipelines, and operator-facing telemetry dashboards.",
    researchAndProductFocus:
      "My industry internships span machine learning (Edu-versity), CAD and R&D (Symbionic Pvt. Ltd.), UAV engineering and manufacturing (Skylume Visions / Sky Lume), and product design plus embedded IoT (RoboHatch). I am focused on advancing embodied AI, field robotics, and manufacturable autonomous hardware.",
  },
};
