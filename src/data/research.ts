import type { ResearchDirection } from "./types";

export const researchDirections: ResearchDirection[] = [
  {
    code: "R-01",
    title: "Edge-AI Perception & Fault-Tolerant Autonomy for Field UAVs",
    problem:
      "Small-to-medium cargo and inspection UAVs operating in GPS-degraded or dynamic outdoor environments require low-latency onboard perception without exceeding payload power budgets.",
    approach:
      "Combine quantized vision/depth models on embedded edge compute with deterministic flight-controller safety interlocks and vibration-isolated airframe mounts.",
    hardware: [
      "Multirotor / Cargo UAV Airframes",
      "Embedded Edge AI Compute Modules",
      "IMU / Optical-Flow / Rangefinder Sensors",
    ],
    aiComponents: [
      "Quantized Object & Obstacle Detection",
      "Sensor-Fusion State Estimation",
      "Fail-Safe Contingency Triggering",
    ],
    priorPreparation:
      "Grounded in Cargo-Transport UAV CAD/integration exposure at Skylume Visions and embedded safety watchdogs built in INTENT.",
    evaluationPlan:
      "Bench-in-the-loop latency profiling followed by tethered hover and controlled obstacle-avoidance flight trials.",
  },
  {
    code: "R-02",
    title: "Sim-to-Real Locomotion & Compliant Manipulation",
    problem:
      "Policies and inverse-kinematics trajectories validated in physics simulators frequently degrade on low-cost physical actuators due to backlash, compliance, and latency.",
    approach:
      "Systematically characterize actuator dynamics and joint compliance in PyBullet and Gazebo, pairing analytical IK with closed-loop state feedback.",
    hardware: [
      "12-DOF Quadruped Platform (REX)",
      "6-DOF Robotic Manipulator (PROMETHEUS)",
      "PCA9685 / Stepper & Servo Actuators",
    ],
    aiComponents: [
      "Domain-Randomized Sim-to-Real Transfer",
      "Analytical & Optimization-Based IK",
      "Trajectory Smoothing & Watchdog Supervision",
    ],
    priorPreparation:
      "Built directly on the REX ROS 2 Humble + PyBullet stack and PROMETHEUS MoveIt! 1.1 + Gazebo 11 motion pipeline.",
    evaluationPlan:
      "Compare simulated vs. physical joint tracking error, gait stability, and disturbance recovery across uneven surfaces.",
  },
  {
    code: "R-03",
    title: "Closed-Loop Autonomous Precision Agriculture Systems",
    problem:
      "Current agricultural tools often separate soil/crop sensing from mechanical field actuation, limiting targeted water, nutrient, and seed delivery.",
    approach:
      "Unify field rover mechatronics and seed-dispensing hardware with agronomic evapotranspiration (FAO-56) and computer-vision crop pathology models.",
    hardware: [
      "6WD Field Rover (ARATOR)",
      "Seed-Sowing Dispenser Mechanics",
      "ESP32 Microclimate & Soil Sensor Nodes (SYNTERRA)",
    ],
    aiComponents: [
      "Multimodal Crop Disease & Stress Vision",
      "Agronomic Water-Balance & Risk Forecasting",
      "Row/Target Localization for Actuation",
    ],
    priorPreparation:
      "Supported by ARATOR 6WD rover hardware, SYNTERRA full-stack agronomy platform, and RoboHatch seed-dispenser prototyping.",
    evaluationPlan:
      "Validate sensor-to-actuation loop accuracy, seed-spacing repeatability, and water-use efficiency in controlled plot tests.",
  },
  {
    code: "R-04",
    title: "Safety-Bounded Human-Intent Interfaces for Assistive Robotics",
    problem:
      "Assistive mobility and manipulation devices must translate noisy biosignals or head/hand gestures into smooth motion while guaranteeing zero unsafe commands.",
    approach:
      "Pair adaptive intent-filtering algorithms with independent hardware watchdogs, bounded velocity envelopes, and physical emergency-stop overrides.",
    hardware: [
      "Dual-ESP32 Wireless Controllers",
      "6-Axis IMUs & Proximity Sensors",
      "Differential-Drive Assistive Platforms",
    ],
    aiComponents: [
      "Gesture & Intent Filtering",
      "Anomaly / Spurious-Motion Rejection",
      "Context-Aware Speed Scaling",
    ],
    priorPreparation:
      "Anchored by the INTENT gesture-controlled wheelchair (20Hz ESP-NOW, 500ms/700ms watchdogs, hardware E-stop).",
    evaluationPlan:
      "Measure packet-drop recovery time, false-trigger rejection rate, and user trajectory smoothness in obstacle-course trials.",
  },
  {
    code: "R-05",
    title: "Design-for-Manufacturing (DfM) in Hybrid Additive-Subtractive Robotics",
    problem:
      "Rapidly iterated robotic and UAV prototypes often fail mechanically at fastener interfaces or suffer weight penalties when transitioning from 3D printing to machined parts.",
    approach:
      "Establish parametric CAD rulesets that bridge FDM polymer prototyping with CNC/laser-cut structural plates and 3D-scanned fit verification.",
    hardware: [
      "FDM 3D-Printed Structural Parts",
      "CNC / VMC / Laser-Cut Sub-Assemblies",
      "3D Metrology & Fit-Check Fixtures",
    ],
    aiComponents: [
      "Automated Tolerance & Mass Optimization",
      "Vision-Based Surface Defect Inspection",
    ],
    priorPreparation:
      "Informed by CAD/R&D work at Symbionic, manufacturing exposure at Skylume Visions, and defect-detection ML work at Edu-versity.",
    evaluationPlan:
      "Quantify assembly fit-check pass rates, mass reduction, and structural stiffness across iterative hardware revisions.",
  },
];
