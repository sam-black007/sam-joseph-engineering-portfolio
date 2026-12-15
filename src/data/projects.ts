import type { ArchiveRepoItem, DomainCategory, ProjectItem } from "./types";

export const domainCategories: DomainCategory[] = [
  "Robotics",
  "UAV Engineering",
  "AI/ML",
  "Embedded Systems",
  "Mechanical Design",
  "Agriculture",
  "Assistive Technology",
  "Manufacturing",
];

export const projects: ProjectItem[] = [
  {
    slug: "rex-quadruped-robot",
    title: "REX: Quadruped Robot",
    subtitle: "12-DOF ROS 2 Humble & PyBullet Quadruped Platform",
    featured: true,
    categories: ["Robotics", "Embedded Systems", "Mechanical Design", "Manufacturing"],
    status: "Active Hardware & Sim Build",
    statusTone: "verified",
    repoUrl: "https://github.com/sam-black007/rex-robo_dog",
    summary:
      "Joint hardware-and-software 12-DOF quadruped robot combining a 3D-printed v2.2 chassis, 12x RC servos driven via PCA9685 on Raspberry Pi 4/5, and a containerized ROS 2 Humble + PyBullet simulation stack.",
    problemStatement:
      "Developing legged locomotion requires tight parity between kinematic simulation and physical servo actuation, without prohibitive commercial actuator costs.",
    systemOverview:
      "REX bridges a Dockerized ROS 2 Humble + PyBullet physics environment with a 12-DOF physical quadruped powered by a Raspberry Pi 4/5 and PCA9685 PWM driver.",
    roleAndContribution: {
      ownershipType: "Joint Hardware & Software",
      individualContribution:
        "Contributed across ROS 2 Humble Dockerized control stack, PyBullet locomotion simulation, Raspberry Pi / PCA9685 servo actuation, and 3D-printed STL v2.2 frame assembly.",
    },
    hardwareAndElectronics: [
      "Raspberry Pi 4 / 5 onboard compute",
      "PCA9685 16-channel 12-bit I2C PWM servo driver",
      "12x RC hobby servos (3-DOF per leg: hip, thigh, knee)",
      "Regulated servo power distribution bus",
    ],
    mechanicalAndCad: [
      "3D-printed STL chassis and leg linkages (Frame v2.2)",
      "Modular leg joint brackets sized for standard RC servo horns",
    ],
    softwareAndAi: [
      "ROS 2 Humble (Dockerized workspace)",
      "PyBullet physics simulation & gait testing",
      "Inverse kinematics & trotting gait generator",
      "I2C PCA9685 hardware bridge",
    ],
    implementedFeatures: [
      "Containerized ROS 2 Humble + PyBullet simulation environment",
      "12-DOF kinematic leg control and walking gait execution",
      "3D-printed STL v2.2 mechanical frame and servo assembly",
      "Raspberry Pi to PCA9685 multi-servo hardware interface",
    ],
    plannedOrConceptual: [
      "Closed-loop IMU terrain stabilization",
      "Onboard vision/SLAM autonomy integration",
    ],
    manufacturingSequence: [
      {
        stage: "CAD Design",
        detail: "3D-printed STL v2.2 chassis, leg linkages, and servo horn brackets modeled for 12-DOF articulation.",
      },
      {
        stage: "Fabrication",
        detail: "FDM 3D printing of modular leg links and body frame plates.",
      },
      {
        stage: "Component Preparation",
        detail: "Post-print hole sizing, servo horn alignment, and power-bus harness preparation.",
      },
      {
        stage: "Assembly",
        detail: "12x RC servos mounted across 4 legs (3-DOF per leg) with Raspberry Pi 4/5 and PCA9685 board.",
      },
      {
        stage: "Integration",
        detail: "Dockerized ROS 2 Humble + PyBullet stack bridged to physical I2C PCA9685 servo actuation.",
      },
      {
        stage: "Testing",
        detail: "Simulated gait verification in PyBullet followed by benchtop and floor walking gait tests.",
      },
    ],
    testingAndValidation: {
      observedResults: [
        "Containerized ROS 2 Humble + PyBullet simulation executes 12-DOF trotting gaits.",
        "Physical Raspberry Pi + PCA9685 bridge actuates all 12 servo channels during walking tests.",
      ],
      challenges: [
        "Maintaining mechanical stiffness and servo horn alignment under dynamic walking loads.",
        "Bridging simulated joint targets to physical RC servo limits without brownouts.",
      ],
      limitations: [
        "Open-loop gait execution without closed-loop IMU terrain stabilization.",
        "Hobby RC servos limit payload capacity and continuous torque.",
      ],
    },
    engineeringTradeoffs: [
      {
        challenge: "Servo brownouts under simultaneous 12-DOF stance transitions",
        rootCause: "Peak stall current across 12 RC servos starved the Raspberry Pi logic rail when sharing power.",
        resolution: "Separated the high-current servo bus from Raspberry Pi 5V compute power and routed PWM via PCA9685 over I2C.",
      },
      {
        challenge: "ROS 1 deprecation & dependency drift on Raspberry Pi 3",
        rootCause: "Limited RAM and legacy ROS 1 Noetic packages slowed kinematics iteration.",
        resolution: "Containerized ROS 2 Humble in Docker on Raspberry Pi 4/5 with PyBullet gait validation prior to hardware deployment.",
      },
    ],
    powerAndBom: [
      { subsystem: "Onboard Compute", component: "Raspberry Pi 4/5", railOrSpec: "5V Logic Rail", notes: "Runs Dockerized ROS 2 Humble & IK gait nodes" },
      { subsystem: "PWM Multiplexer", component: "PCA9685 16-Ch Driver", railOrSpec: "I2C (3.3V/5V)", notes: "Drives 12 joint channels (3 DOF per leg)" },
      { subsystem: "Joint Actuation", component: "12x RC Servos", railOrSpec: "Dedicated Servo Bus", notes: "Hip, thigh, and knee articulation" },
      { subsystem: "Airframe / Chassis", component: "FDM 3D-Printed Frame v2.2", railOrSpec: "23 STL Parts", notes: "Topology-optimized leg links" },
    ],
    specs: [
      { label: "Degrees of Freedom", value: "12-DOF (3 per leg)" },
      { label: "Middleware", value: "ROS 2 Humble (Docker)" },
      { label: "Simulator", value: "PyBullet" },
      { label: "Compute & Driver", value: "Raspberry Pi 4/5 + PCA9685" },
      { label: "Chassis Revision", value: "3D-Printed STL v2.2" },
    ],
    architectureNodes: [
      {
        layer: "Simulation & Control",
        components: ["ROS 2 Humble (Docker)", "PyBullet Physics", "Gait & IK Solver"],
      },
      {
        layer: "Onboard Compute",
        components: ["Raspberry Pi 4/5", "I2C Bus Interface"],
      },
      {
        layer: "Actuation & Structure",
        components: ["PCA9685 PWM Driver", "12x RC Servos", "3D-Printed Frame v2.2"],
      },
    ],
    media: {
      primaryImage: "/images/projects/rex-quadruped-robot/walking.gif",
      videos: [
        {
          url: "/videos/rex-threx-assembly.mov",
          label: "THREX HACKATHON // ASSEMBLY & ACTUATION",
          caption:
            "REX 12-DOF 3D-printed chassis assembly, servo alignment, and THREX hackathon testing",
        },
      ],
      gallery: [
        {
          url: "/images/projects/rex-quadruped-robot/walking.gif",
          caption: "REX quadruped walking gait execution",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/rex-quadruped-robot/walking-2.gif",
          caption: "REX locomotion and servo articulation test",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/rex-quadruped-robot/walking-3.gif",
          caption: "REX quadruped physical prototype gait trial",
          category: "Prototype",
        },
        {
          url: "/images/projects/rex-quadruped-robot/walking-4.gif",
          caption: "REX chassis and leg linkage prototype motion",
          category: "Prototype",
        },
        {
          url: "/images/linkedin/rex_threx_validation.jpg",
          caption: "Post-hackathon 3D-printed quadruped mechanical stress & stability testing",
          category: "Testing & Results",
        },
        {
          url: "/images/manufacturing/rex_topology_optimized_leg_cad.jpeg",
          caption: "REX Quadruped topology-optimized leg linkage CAD assembly in Fusion 360",
          category: "CAD & Mechanical",
        },
      ],
    },
  },
  {
    slug: "arator-rover",
    title: "ARATOR: Agricultural Field Robotics Rover",
    subtitle: "6WD Skid-Steer Rover with 4-DOF Planting Arm & Rotary Auger",
    featured: true,
    categories: ["Robotics", "Agriculture", "Embedded Systems", "Mechanical Design"],
    status: "Hardware Prototype Verified",
    statusTone: "verified",
    repoUrl: "https://github.com/sam-black007/arator-rover",
    summary:
      "Six-wheel-drive skid-steer agricultural rover built on Arduino Mega 2560 and dual BTS7960 high-current motor drivers, featuring a 4-DOF SG90 planting arm with EEPROM sequence memory, plow, and rotary auger.",
    problemStatement:
      "Small-scale soil preparation and seed/sapling placement are labor-intensive; ruggedized, modular actuation is needed before adding autonomous field navigation.",
    systemOverview:
      "ARATOR combines a 6WD skid-steer drivetrain with interchangeable mechanical implements (plow and rotary auger) and a teachable 4-DOF robotic planting arm.",
    roleAndContribution: {
      ownershipType: "Individual",
      individualContribution:
        "Designed and integrated the 6WD drivetrain, dual BTS7960 power stage, Arduino Mega 2560 firmware, 4-DOF planting arm EEPROM sequence playback, and plow/auger attachments.",
    },
    hardwareAndElectronics: [
      "Arduino Mega 2560 microcontroller",
      "2x BTS7960 43A H-bridge high-current motor drivers",
      "6WD DC gear-motor skid-steer drivetrain",
      "4-DOF SG90 servo planting arm",
    ],
    mechanicalAndCad: [
      "6-wheel skid-steer rover chassis",
      "Mechanical soil plow attachment",
      "Rotary auger drilling mechanism",
    ],
    softwareAndAi: [
      "Arduino C/C++ differential skid-steer control",
      "EEPROM-backed 4-DOF arm pose recording and replay",
    ],
    implementedFeatures: [
      "6WD skid-steer mobility via dual BTS7960 drivers",
      "4-DOF SG90 planting arm with EEPROM sequence memory",
      "Mechanical plow and rotary auger soil-prep implements",
    ],
    plannedOrConceptual: [
      "Autonomous GPS/waypoint field navigation (NOT implemented)",
      "Computer vision crop/weed detection (NOT implemented)",
    ],
    manufacturingSequence: [
      {
        stage: "CAD Design",
        detail: "6WD skid-steer chassis layout, 4-DOF planting arm geometry, and plow/auger mounting brackets.",
      },
      {
        stage: "Fabrication",
        detail: "Chassis structural framing and custom mounting hardware for drive motors and implements.",
      },
      {
        stage: "Component Preparation",
        detail: "High-current wiring harness for dual BTS7960 43A drivers and SG90 servo linkage prep.",
      },
      {
        stage: "Assembly",
        detail: "6WD gear-motor drivetrain, 4-DOF planting arm, plow, and rotary auger mounted to chassis.",
      },
      {
        stage: "Integration",
        detail: "Arduino Mega 2560 firmware integrating differential skid-steer control and EEPROM arm sequence playback.",
      },
      {
        stage: "Testing",
        detail: "Benchtop and ground-level drivetrain, auger rotation, and EEPROM planting sequence validation.",
      },
    ],
    testingAndValidation: {
      observedResults: [
        "6WD skid-steer drivetrain responds reliably via dual BTS7960 H-bridge drivers.",
        "4-DOF SG90 arm records and replays multi-step planting sequences from EEPROM.",
        "Mechanical plow and rotary auger attachments actuate under manual control.",
      ],
      challenges: [
        "Isolating logic power from high-current DC drive motor transients.",
        "Managing mechanical backlash in lightweight SG90 arm joints.",
      ],
      limitations: [
        "Operates under manual/teleoperated control; autonomous GPS navigation is not implemented.",
        "No computer-vision crop or weed detection is implemented.",
      ],
    },
    specs: [
      { label: "Drivetrain", value: "6WD Skid-Steer" },
      { label: "Motor Drivers", value: "2x BTS7960 (43A)" },
      { label: "Controller", value: "Arduino Mega 2560" },
      { label: "Manipulator", value: "4-DOF SG90 + EEPROM Memory" },
      { label: "Implements", value: "Plow & Rotary Auger" },
    ],
    architectureNodes: [
      {
        layer: "Control & Memory",
        components: ["Arduino Mega 2560", "EEPROM Sequence Store"],
      },
      {
        layer: "Power & Drive",
        components: ["2x BTS7960 Drivers", "6WD Gear Motors"],
      },
      {
        layer: "Field Tooling",
        components: ["4-DOF Planting Arm", "Plow", "Rotary Auger"],
      },
    ],
    engineeringTradeoffs: [
      {
        challenge: "High traction current spikes during soil-plowing & auger engagement",
        rootCause: "6WD skid-steer drive + rotary auger draw heavy stall currents that cause MCU resets.",
        resolution: "Used dual BTS7960 43A high-current H-bridge drivers on the traction bus isolated from the Arduino Mega logic rail.",
      },
      {
        challenge: "Repeatable sapling placement without optical feedback",
        rootCause: "Manual teleoperation alone makes consistent planting depth and angle slow.",
        resolution: "Added EEPROM-backed trajectory recording/playback on the 4-DOF SG90 planting arm.",
      },
    ],
    powerAndBom: [
      { subsystem: "Main Controller", component: "Arduino Mega 2560", railOrSpec: "5V Logic", notes: "Coordinates 6WD drive, auger, and 4-DOF arm" },
      { subsystem: "Traction Drive", component: "2x BTS7960 (43A)", railOrSpec: "High-Current H-Bridge", notes: "6-wheel skid-steer motor banks" },
      { subsystem: "Planting Arm", component: "4-DOF SG90 Servos", railOrSpec: "5V Regulated", notes: "EEPROM-stored planting sequence" },
      { subsystem: "Field Tooling", component: "Plow + Rotary Auger", railOrSpec: "Mechanical + Motor", notes: "Furrow opening & hole boring" },
    ],
    media: {
      primaryImage: "/images/projects/arator-rover/complete-project.jpg",
      gallery: [
        {
          url: "/images/projects/arator-rover/complete-project.jpg",
          caption: "Complete ARATOR 6WD agricultural rover assembly",
          category: "CAD & Mechanical",
        },
        {
          url: "/images/linkedin/arator_v1_side.jpg",
          caption: "ARATOR V1 side view showing 6WD 3D-printed chassis, arm, and auger drill",
          category: "CAD & Mechanical",
        },
      ],
    },
  },
  {
    slug: "intent-assistive-wheelchair",
    title: "INTENT: Gesture-Controlled Assistive Wheelchair",
    subtitle: "Dual-ESP32 ESP-NOW Mobility System with Hardware Safety Watchdogs",
    featured: true,
    categories: [
      "Assistive Technology",
      "Embedded Systems",
      "Robotics",
      "Mechanical Design",
    ],
    status: "Hardware & Safety Tested",
    statusTone: "verified",
    repoUrl: "https://github.com/sam-black007/INTENT",
    liveUrl:
      "https://www.linkedin.com/feed/update/urn:li:activity:7518716642386894848/",
    summary:
      "Dual-ESP32 assistive wheelchair controller translating MPU6050 head/hand tilt gestures over 20Hz ESP-NOW into bounded differential drive commands, protected by a hardware E-stop and 500ms/700ms fail-safe watchdogs.",
    problemStatement:
      "Users with limited fine motor control need an intuitive, low-latency mobility interface that fails safely if wireless packets drop or sensor orientation spikes.",
    systemOverview:
      "A wearable MPU6050 + ESP32 transmitter streams tilt vectors at 20Hz over ESP-NOW to a wheelchair-mounted ESP32 receiver driving an L298N stage, supervised by dual watchdogs and a SoftAP diagnostic console.",
    roleAndContribution: {
      ownershipType: "Individual",
      individualContribution:
        "Architected the dual-ESP32 ESP-NOW protocol, MPU6050 tilt filtering, 500ms/700ms safety watchdogs, SoftAP web telemetry console, L298N motor stage, and OpenSCAD enclosure.",
    },
    hardwareAndElectronics: [
      "2x ESP32 microcontrollers (wearable TX + chassis RX)",
      "MPU6050 6-axis IMU gesture sensor",
      "L298N dual H-bridge motor driver",
      "Physical hardware Emergency-Stop (E-Stop) switch",
    ],
    mechanicalAndCad: [
      "Parametric OpenSCAD protective controller enclosure",
    ],
    softwareAndAi: [
      "20Hz ESP-NOW peer-to-peer wireless link",
      "500ms packet-loss & 700ms motion safety watchdogs",
      "ESP32 SoftAP live web console & calibration UI",
    ],
    implementedFeatures: [
      "Real-time MPU6050 gesture-to-differential-drive mapping",
      "20Hz ESP-NOW communication with deterministic fail-safe stop",
      "500ms / 700ms watchdog timers plus physical E-stop override",
      "SoftAP web console for live IMU telemetry and tuning",
      "OpenSCAD custom enclosure design",
    ],
    plannedOrConceptual: [
      "Ultrasonic/LiDAR obstacle-avoidance interlock",
      "Brushless high-torque wheelchair hub motor upgrade",
    ],
    manufacturingSequence: [
      {
        stage: "CAD Design",
        detail: "Parametric OpenSCAD protective controller enclosure sized for ESP32 and wiring clearances.",
      },
      {
        stage: "Fabrication",
        detail: "3D-printed controller housing and wearable IMU mounting bracket.",
      },
      {
        stage: "Component Preparation",
        detail: "ESP32 TX/RX pairing, MPU6050 I2C wiring, and physical E-stop switch integration.",
      },
      {
        stage: "Assembly",
        detail: "Chassis-mounted ESP32 RX, L298N H-bridge, E-stop loop, and differential drive motors.",
      },
      {
        stage: "Integration",
        detail: "20Hz ESP-NOW wireless protocol, 500ms/700ms safety watchdogs, and SoftAP diagnostic web UI.",
      },
      {
        stage: "Testing",
        detail: "Packet-loss timeout verification, E-stop cutoff testing, and live SoftAP IMU calibration.",
      },
    ],
    testingAndValidation: {
      observedResults: [
        "20Hz ESP-NOW tilt stream translates head/hand gestures into bounded differential drive commands.",
        "500ms packet-loss and 700ms motion watchdogs halt motors deterministically on signal drop.",
        "Physical E-stop overrides firmware and cuts drive output immediately.",
      ],
      challenges: [
        "Filtering MPU6050 drift and sudden unintentional head movements via deadband tuning.",
        "Ensuring predictable fail-safe behavior during Wi-Fi SoftAP telemetry polling.",
      ],
      limitations: [
        "Prototype uses L298N driver and small-scale motors rather than full-load wheelchair hub motors.",
        "No ultrasonic or LiDAR obstacle-avoidance interlock is currently integrated.",
      ],
    },
    specs: [
      { label: "MCUs", value: "Dual ESP32 (TX / RX)" },
      { label: "Telemetry Rate", value: "20 Hz ESP-NOW" },
      { label: "Safety Watchdogs", value: "500 ms / 700 ms + HW E-Stop" },
      { label: "IMU Sensor", value: "MPU6050 (6-Axis)" },
      { label: "Enclosure CAD", value: "OpenSCAD" },
    ],
    architectureNodes: [
      {
        layer: "Wearable Transmitter",
        components: ["MPU6050 IMU", "ESP32 TX", "20Hz ESP-NOW"],
      },
      {
        layer: "Safety & Receiver",
        components: ["ESP32 RX", "500ms/700ms Watchdogs", "SoftAP Web Console"],
      },
      {
        layer: "Drive & Protection",
        components: ["Hardware E-Stop", "L298N H-Bridge", "Differential Motors"],
      },
    ],
    media: {
      primaryImage: "/images/projects/intent-assistive-wheelchair/hardware-1.jpeg",
      primaryVideo: "/videos/intent-demo.mp4",
      gallery: [
        {
          url: "/images/projects/intent-assistive-wheelchair/hardware-1.jpeg",
          caption: "INTENT wheelchair hardware prototype setup",
          category: "Prototype",
        },
        {
          url: "/images/projects/intent-assistive-wheelchair/hardware-2.jpeg",
          caption: "Wearable gesture transmitter and chassis receiver hardware",
          category: "Prototype",
        },
        {
          url: "/images/projects/intent-assistive-wheelchair/dashboard.png",
          caption: "SoftAP live telemetry and calibration console",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/intent-assistive-wheelchair/wiring.svg",
          caption: "Dual-ESP32, MPU6050, L298N, and E-stop wiring diagram",
          category: "Circuit & Wiring",
        },
        {
          url: "/images/projects/intent-assistive-wheelchair/diagram.svg",
          caption: "System communication and safety architecture",
          category: "Architecture & Flow",
        },
        {
          url: "/images/projects/intent-assistive-wheelchair/demo-poster.jpg",
          caption: "Project demonstration poster and system summary",
          category: "Testing & Results",
        },
      ],
    },
    engineeringTradeoffs: [
      {
        challenge: "Deterministic low-latency wireless control without router dependency",
        rootCause: "Wi-Fi/HTTP introduces router pairing overhead and unpredictable packet jitter for mobility hardware.",
        resolution: "Selected peer-to-peer ESP-NOW at 20 Hz between the wearable TX ESP32 and chassis RX ESP32, paired with SoftAP telemetry.",
      },
      {
        challenge: "Safe halting on RF packet loss or operator involuntary tilt",
        rootCause: "Software-only deadman checks can fail if firmware hangs or RF drops mid-turn.",
        resolution: "Implemented dual-stage watchdogs (500 ms warning / 700 ms full motor cut) plus a physical hardware E-stop interlock.",
      },
    ],
    powerAndBom: [
      { subsystem: "Wearable TX", component: "ESP32 + MPU6050 IMU", railOrSpec: "3.3V / 20 Hz ESP-NOW", notes: "Tilt-gesture vector acquisition" },
      { subsystem: "Chassis RX", component: "ESP32 Receiver", railOrSpec: "500/700 ms Watchdog", notes: "Fail-safe command parser + SoftAP UI" },
      { subsystem: "Motor Stage", component: "L298N Dual H-Bridge", railOrSpec: "12V Drive + HW E-Stop", notes: "Differential wheelchair motor drive" },
      { subsystem: "Safety Sensing (Planned)", component: "Ultrasonic Obstacle Array", railOrSpec: "5V Echo/Trig (Not Integrated)", notes: "Planned proximity collision override" },
    ],
  },
  {
    slug: "synterra-precision-ag",
    title: "SYNTERRA: Precision Agriculture Platform",
    subtitle: "IoT Field Telemetry, FAO-56 Evapotranspiration & AI Pathology Studio",
    featured: true,
    categories: ["Agriculture", "AI/ML", "Embedded Systems"],
    status: "Full-Stack System Built",
    statusTone: "verified",
    repoUrl: "https://github.com/sam-black007/SYNTERRA",
    summary:
      "Full-stack precision agriculture platform pairing an ESP32 sensor/irrigation node (DHT11, FC-28, BH1750, 5V relay pump) with a Flask 3.0 + SocketIO backend, React 18 dashboard, FAO-56 ET0 water balance, Smith/Mills spore risk modeling, and Gemini Vision + Kindwise Crop.Health pathology.",
    problemStatement:
      "Growers often lack unified tools that combine real-time soil/microclimate telemetry with agronomic evapotranspiration math and rapid leaf-disease triage.",
    systemOverview:
      "SYNTERRA streams ESP32 field telemetry into a Flask 3.0 + SQLAlchemy + SocketIO server that computes FAO-56 ET0 irrigation schedules, Smith/Mills fungal risk, and multi-provider AI leaf pathology, dispatching alerts via Telegram/WhatsApp.",
    roleAndContribution: {
      ownershipType: "Individual",
      individualContribution:
        "Built the ESP32 sensor/relay firmware, Flask 3.0 + SocketIO + SQLAlchemy API, FAO-56 ET0 and Smith/Mills agronomic engines, React 18 + Vite + Recharts UI, and Gemini Vision / Kindwise integration.",
    },
    hardwareAndElectronics: [
      "ESP32 Wi-Fi microcontroller",
      "DHT11 ambient temperature & humidity sensor",
      "FC-28 soil moisture probe",
      "BH1750 digital ambient light (lux) sensor",
      "5V relay module + water pump actuation",
    ],
    mechanicalAndCad: [
      "2D hardware schematic & benchtop sensor testbed layout",
    ],
    softwareAndAi: [
      "Flask 3.0 + Flask-SocketIO + SQLAlchemy backend",
      "React 18 + Vite + Recharts telemetry & pathology UI",
      "Gemini Vision + Kindwise Crop.Health disease diagnostics",
      "FAO-56 Reference Evapotranspiration (ET0) model",
      "Smith/Mills fungal spore infection risk model",
      "Telegram & WhatsApp automated alert hooks",
    ],
    implementedFeatures: [
      "Live ESP32 telemetry streaming via WebSockets",
      "Automated/manual 5V relay pump irrigation control",
      "FAO-56 ET0 irrigation deficit calculation",
      "Smith/Mills microclimate spore-risk scoring",
      "AI Pathology Studio (Gemini Vision + Kindwise Crop.Health)",
      "Telegram and WhatsApp alert notifications",
    ],
    plannedOrConceptual: [
      "Solar-powered LoRaWAN multi-node mesh expansion",
      "Weatherproof IP65 field enclosure deployment",
    ],
    manufacturingSequence: [
      {
        stage: "CAD Design",
        detail: "2D hardware schematic and benchtop sensor-to-relay testbed layout.",
      },
      {
        stage: "Fabrication",
        detail: "Benchtop mounting board and fluid tubing layout for pump actuation tests.",
      },
      {
        stage: "Component Preparation",
        detail: "Sensor pinout verification for DHT11, FC-28 moisture probe, BH1750 I2C lux sensor, and 5V relay.",
      },
      {
        stage: "Assembly",
        detail: "ESP32 node wired to environmental sensors and 5V relay-switched water pump.",
      },
      {
        stage: "Integration",
        detail: "WebSocket telemetry linked to Flask 3.0 + SQLAlchemy backend, React 18 UI, and AI Pathology Studio.",
      },
      {
        stage: "Testing",
        detail: "Live sensor streaming, FAO-56 ET0 water balance, irrigation watchdog triggers, and leaf pathology API tests.",
      },
    ],
    testingAndValidation: {
      observedResults: [
        "Live ESP32 telemetry streams continuously to the React 18 dashboard via Flask-SocketIO.",
        "Irrigation watchdog and 5V relay pump respond to moisture thresholds and manual overrides.",
        "AI Pathology Studio returns structured leaf-disease triage via Gemini Vision and Kindwise Crop.Health.",
      ],
      challenges: [
        "Calibrating capacitive/resistive FC-28 soil probe readings against varying soil moisture.",
        "Handling external API latency and fallback states in the pathology workflow.",
      ],
      limitations: [
        "Tested on an indoor benchtop testbed rather than an IP65 outdoor field enclosure.",
        "Relies on local Wi-Fi connectivity rather than long-range LoRaWAN.",
      ],
    },
    specs: [
      { label: "Edge Node", value: "ESP32 + DHT11 + FC-28 + BH1750" },
      { label: "Backend", value: "Flask 3.0 + SocketIO + SQLAlchemy" },
      { label: "Frontend", value: "React 18 + Vite + Recharts" },
      { label: "Agronomy Models", value: "FAO-56 ET0 & Smith/Mills" },
      { label: "Vision AI", value: "Gemini Vision + Kindwise Crop.Health" },
    ],
    architectureNodes: [
      {
        layer: "Field Edge Node",
        components: ["ESP32", "DHT11 / FC-28 / BH1750", "5V Relay & Pump"],
      },
      {
        layer: "Backend & Agronomic Engine",
        components: [
          "Flask 3.0 + SocketIO",
          "SQLAlchemy DB",
          "FAO-56 ET0 & Smith/Mills",
          "Gemini Vision / Kindwise",
        ],
      },
      {
        layer: "Operator & Alerts",
        components: ["React 18 + Recharts UI", "Telegram / WhatsApp Alerts"],
      },
    ],
    media: {
      primaryImage: "/images/projects/synterra-precision-ag/esp32_hardware_setup.jpg",
      gallery: [
        {
          url: "/images/projects/synterra-precision-ag/esp32_hardware_setup.jpg",
          caption: "ESP32 sensor and 5V relay pump hardware testbed",
          category: "Prototype",
        },
        {
          url: "/images/projects/synterra-precision-ag/dashboard_live.png",
          caption: "SYNTERRA live telemetry and irrigation dashboard",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/synterra-precision-ag/dashboard_full_overview.png",
          caption: "Full agronomic overview with FAO-56 ET0 and risk panels",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/synterra-precision-ag/pathology_studio_live.png",
          caption: "AI Pathology Studio leaf-disease triage interface",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/synterra-precision-ag/irrigation_watchdog_live.png",
          caption: "Live irrigation watchdog and relay control status",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/synterra-precision-ag/hardware_schematic_2d.png",
          caption: "2D hardware wiring schematic (PNG)",
          category: "Circuit & Wiring",
        },
        {
          url: "/images/projects/synterra-precision-ag/hardware_schematic_2d.svg",
          caption: "2D hardware wiring schematic (vector diagram)",
          category: "Circuit & Wiring",
        },
      ],
    },
  },
  {
    slug: "helios-motion-solar-tracker",
    title: "HELIOS MOTION: Dual-Axis Solar Tracker",
    subtitle: "Dual-MCU UART (ESP32 + Arduino UNO R3) Solar Tracking & Web Telemetry",
    featured: true,
    categories: ["Embedded Systems", "Mechanical Design"],
    status: "Joint Hardware & Software Build",
    statusTone: "verified",
    repoUrl: "https://github.com/sam-black007/helios-motion",
    summary:
      "Dual-axis solar tracking system separating real-time LDR/servo closed-loop actuation on an Arduino UNO R3 from Wi-Fi AsyncWebServer telemetry and environmental monitoring on an ESP32 over UART.",
    problemStatement:
      "Single-MCU solar trackers often suffer timing jitter when serving Wi-Fi dashboards alongside continuous analog LDR sampling and PWM servo control.",
    systemOverview:
      "The Arduino UNO R3 samples 4x LDR quadrants and drives 2x MG996R pan/tilt servos, while streaming tracking angles plus DHT11/BMP280 readings over UART to an ESP32 hosting an AsyncWebServer dashboard.",
    roleAndContribution: {
      ownershipType: "Joint Hardware & Software",
      individualContribution:
        "Sam Joseph: Led software architecture, ESP32 firmware, AsyncWebServer live web dashboard, and dual-MCU UART communication protocol.",
      teamOrAttribution:
        "K M Sri Hari: Hardware assembly, circuit design, and Arduino UNO R3 servo/LDR control firmware.",
    },
    hardwareAndElectronics: [
      "ESP32 (Wi-Fi telemetry & AsyncWebServer host)",
      "Arduino UNO R3 (real-time sensor & servo controller)",
      "2x MG996R high-torque metal-gear servos (azimuth & elevation)",
      "4x LDR quadrant light-sensing array",
      "DHT11 temperature/humidity + BMP280 barometric pressure sensors",
    ],
    mechanicalAndCad: [
      "Dual-axis pan-tilt solar panel mount",
    ],
    softwareAndAi: [
      "ESP32 AsyncWebServer real-time telemetry dashboard",
      "Structured UART serial bridge between Arduino UNO R3 and ESP32",
      "Quadrant LDR differential tracking algorithm",
    ],
    implementedFeatures: [
      "Autonomous 2-axis sun-angle tracking via 4x LDR array",
      "Isolated dual-MCU UART architecture preventing Wi-Fi/PWM jitter",
      "Live AsyncWebServer dashboard displaying angles and DHT11/BMP280 telemetry",
    ],
    plannedOrConceptual: [
      "Current/voltage MPPT power-yield logging",
      "Astronomical RTC fallback during heavy cloud cover",
    ],
    manufacturingSequence: [
      {
        stage: "CAD Design",
        detail: "Dual-axis pan-tilt solar panel mount and 4-quadrant LDR baffle geometry.",
      },
      {
        stage: "Fabrication",
        detail: "Mechanical pan-tilt bracket fabrication and servo horn mounting plates.",
      },
      {
        stage: "Component Preparation",
        detail: "4x LDR voltage divider array, DHT11/BMP280 sensor prep, and dual-MCU UART level/pin check.",
      },
      {
        stage: "Assembly",
        detail: "2x MG996R servos assembled with solar panel mount, Arduino UNO R3, and ESP32.",
      },
      {
        stage: "Integration",
        detail: "UNO R3 closed-loop LDR tracking bridged via structured UART to ESP32 AsyncWebServer UI.",
      },
      {
        stage: "Testing",
        detail: "Directional light-source tracking tests, UART packet integrity checks, and live web dashboard verification.",
      },
    ],
    testingAndValidation: {
      observedResults: [
        "Isolating LDR sampling and PWM servo control on UNO R3 eliminates Wi-Fi-induced servo jitter.",
        "ESP32 AsyncWebServer renders live azimuth/elevation angles and DHT11/BMP280 readings over UART.",
      ],
      challenges: [
        "Tuning quadrant LDR hysteresis to prevent continuous hunting under diffuse ambient light.",
        "Synchronizing UART framing between UNO R3 control ticks and ESP32 web requests.",
      ],
      limitations: [
        "Lacks MPPT current/voltage power-yield logging on the current prototype.",
        "No RTC astronomical fallback is implemented for prolonged heavy cloud cover.",
      ],
    },
    specs: [
      { label: "Architecture", value: "Dual-MCU (ESP32 + UNO R3 via UART)" },
      { label: "Actuators", value: "2x MG996R Servos" },
      { label: "Sensors", value: "4x LDR, DHT11, BMP280" },
      { label: "Web Interface", value: "ESP32 AsyncWebServer" },
    ],
    architectureNodes: [
      {
        layer: "Real-Time Control (UNO R3)",
        components: ["4x LDR Array", "2x MG996R Servos", "Tracking Loop"],
      },
      {
        layer: "Inter-MCU Link",
        components: ["UART Serial Protocol"],
      },
      {
        layer: "Telemetry & UI (ESP32)",
        components: ["DHT11 & BMP280", "ESP32 AsyncWebServer Dashboard"],
      },
    ],
    media: {
      primaryImage: "/images/projects/helios-motion-solar-tracker/hardware.jpg",
      primaryVideo: "/videos/helios-testing.mp4",
      videos: [
        {
          url: "/videos/helios-testing.mp4",
          label: "HELIOS MOTION Dual-Axis Solar Tracker Hardware Test",
          caption:
            "Benchtop validation of dual-axis servo tracking driven by 4-quadrant LDR sensing and dual-MCU UART telemetry.",
        },
      ],
      gallery: [
        {
          url: "/images/projects/helios-motion-solar-tracker/hardware.jpg",
          caption: "HELIOS MOTION dual-axis solar tracker hardware",
          category: "Prototype",
        },
        {
          url: "/images/projects/helios-motion-solar-tracker/circuit_diagram.png",
          caption: "Full system circuit diagram",
          category: "Circuit & Wiring",
        },
        {
          url: "/images/projects/helios-motion-solar-tracker/circuit_schematic.png",
          caption: "System logic flow diagram for dual-MCU solar tracking and UART telemetry",
          category: "Circuit & Wiring",
        },
        {
          url: "/images/projects/helios-motion-solar-tracker/power_architecture.svg",
          caption: "Power distribution architecture for servos and MCUs",
          category: "Circuit & Wiring",
        },
        {
          url: "/images/projects/helios-motion-solar-tracker/system_architecture.svg",
          caption: "ESP32 + Arduino UNO R3 UART system architecture",
          category: "Architecture & Flow",
        },
        {
          url: "/images/projects/helios-motion-solar-tracker/tracking_algorithm_flowchart.svg",
          caption: "Quadrant LDR differential tracking algorithm flowchart",
          category: "Architecture & Flow",
        },
        {
          url: "/images/projects/helios-motion-solar-tracker/operating_modes_state_machine.svg",
          caption: "Tracker operating modes state machine",
          category: "Architecture & Flow",
        },
        {
          url: "/images/projects/helios-motion-solar-tracker/uart_protocol_flow.svg",
          caption: "Structured UART telemetry protocol flow",
          category: "Architecture & Flow",
        },
      ],
    },
    engineeringTradeoffs: [
      {
        challenge: "Separating real-time dual-axis servo tracking from Wi-Fi web UI latency",
        rootCause: "Running AsyncWebServer and WebSockets on the same loop as analog LDR sampling causes jitter.",
        resolution: "Split architecture: Arduino UNO R3 handles deterministic 4-quadrant LDR tracking while ESP32 serves the Wi-Fi dashboard over structured UART.",
      },
      {
        challenge: "Preventing continuous servo hunting under passing cloud shadows",
        rootCause: "Raw LDR difference noise triggers micro-oscillations and unnecessary servo wear.",
        resolution: "Applied hysteresis deadband thresholds and explicit operating state-machine modes (Auto / Manual / Night-Return).",
      },
    ],
    powerAndBom: [
      { subsystem: "Tracking MCU", component: "Arduino UNO R3", railOrSpec: "5V / Analog LDRs", notes: "Dual-axis azimuth & elevation PID/deadband" },
      { subsystem: "Telemetry MCU", component: "ESP32 Wi-Fi Node", railOrSpec: "UART Bridge", notes: "Hosts real-time web UI & manual override" },
      { subsystem: "Sensor Array", component: "4x LDR + DHT11/BMP280", railOrSpec: "5V Voltage Dividers", notes: "Irradiance quadrant + ambient telemetry" },
    ],
  },
  {
    slug: "prometheus-arm",
    title: "PROMETHEUS ARM: 6-DOF Robotic Manipulator",
    subtitle: "ROS 1 Noetic, MoveIt! 1.1, Gazebo 11 & Multi-Planner Motion Stack",
    featured: true,
    categories: ["Robotics", "Mechanical Design", "Embedded Systems"],
    status: "Simulation Verified / Reference HW",
    statusTone: "testing",
    repoUrl: "https://github.com/sam-black007/prometheus-arm",
    summary:
      "6-DOF robotic manipulator stack built on ROS 1 Noetic, MoveIt! 1.1, and Gazebo 11 featuring IKFast kinematics, OMPL/Pilz/CHOMP/STOMP planners, 3D OctoMap collision avoidance, and a Python safety watchdog, paired with a reference Arduino Mega + RAMPS hardware architecture.",
    problemStatement:
      "Validating collision-free 6-DOF motion planning across multiple kinematics and trajectory optimization solvers requires a unified simulation and safety layer prior to physical fabrication.",
    systemOverview:
      "PROMETHEUS ARM integrates 6-DOF manipulator kinematics with MoveIt! 1.1 and Gazebo 11 physics, supporting OctoMap point-cloud occupancy mapping and a Python safety watchdog, alongside a documented Arduino Mega + RAMPS 1.4 reference hardware design.",
    roleAndContribution: {
      ownershipType: "Individual",
      individualContribution:
        "Configured the ROS 1 Noetic + MoveIt! 1.1 + Gazebo 11 stack, IKFast solver integration, multi-planner pipelines (OMPL/Pilz/CHOMP/STOMP), OctoMap pipeline, Python safety watchdog, and reference hardware architecture.",
    },
    hardwareAndElectronics: [
      "Reference hardware architecture: Arduino Mega 2560 + RAMPS 1.4 stepper shield (documented architecture; not yet physically built)",
    ],
    mechanicalAndCad: [
      "6-DOF articulated manipulator CAD assembly with Robotiq 2F-140 gripper",
    ],
    softwareAndAi: [
      "ROS 1 Noetic & Gazebo 11 simulation",
      "MoveIt! 1.1 motion planning framework",
      "IKFast analytical inverse kinematics",
      "OMPL, Pilz Industrial Motion, CHOMP & STOMP planners",
      "OctoMap 3D point-cloud collision environment",
      "Python joint-limit & velocity safety watchdog",
    ],
    implementedFeatures: [
      "Full 6-DOF Gazebo 11 + MoveIt! 1.1 simulation pipeline",
      "IKFast analytical IK and multi-planner benchmarking",
      "3D OctoMap generation from processed point-cloud data",
      "Python safety watchdog node",
    ],
    plannedOrConceptual: [
      "Physical fabrication and Arduino Mega + RAMPS 1.4 bring-up (currently reference architecture only)",
    ],
    manufacturingSequence: [
      {
        stage: "CAD Design",
        detail: "6-DOF articulated arm CAD model, DH kinematic parameters, and Robotiq 2F-140 gripper integration.",
      },
      {
        stage: "Fabrication",
        detail: "Reference-only hardware specification (physical links not yet fabricated).",
      },
      {
        stage: "Component Preparation",
        detail: "IKFast analytical solver generation and MoveIt! 1.1 SRDF planning group configuration.",
      },
      {
        stage: "Assembly",
        detail: "Virtual assembly in Gazebo 11 with joint transmissions and collision geometries.",
      },
      {
        stage: "Integration",
        detail: "OMPL, Pilz, CHOMP, and STOMP planners integrated with OctoMap and Python safety watchdog.",
      },
      {
        stage: "Testing",
        detail: "Simulation benchmarking of pick-and-place state machine and point-cloud collision avoidance.",
      },
    ],
    testingAndValidation: {
      observedResults: [
        "Gazebo 11 + MoveIt! 1.1 executes collision-free 6-DOF trajectories with IKFast.",
        "OctoMap builds 3D occupancy grids from simulated point-cloud data for obstacle avoidance.",
        "Python safety watchdog monitors joint limits and velocity bounds in simulation.",
      ],
      challenges: [
        "Tuning planner switching and collision padding across OMPL, Pilz, CHOMP, and STOMP.",
        "Balancing OctoMap voxel resolution against real-time planning latency.",
      ],
      limitations: [
        "Simulation-verified only; the Arduino Mega + RAMPS 1.4 hardware layer is a reference architecture, not a physical build.",
      ],
    },
    specs: [
      { label: "DOF", value: "6-DOF Articulated" },
      { label: "ROS Stack", value: "ROS 1 Noetic + MoveIt! 1.1 + Gazebo 11" },
      { label: "IK & Planners", value: "IKFast, OMPL, Pilz, CHOMP, STOMP" },
      { label: "Perception", value: "OctoMap 3D Occupancy" },
      { label: "Hardware Status", value: "Reference Arduino Mega + RAMPS" },
    ],
    architectureNodes: [
      {
        layer: "Motion Planning & IK",
        components: ["MoveIt! 1.1", "IKFast", "OMPL / Pilz / CHOMP / STOMP"],
      },
      {
        layer: "Perception & Safety",
        components: ["OctoMap Point-Cloud", "Python Safety Watchdog"],
      },
      {
        layer: "Simulation / Reference HW",
        components: ["Gazebo 11 Sim", "Ref: Arduino Mega + RAMPS 1.4"],
      },
    ],
    media: {
      primaryImage: "/images/projects/prometheus-arm/robot_model_cad.jpg",
      gallery: [
        {
          url: "/images/projects/prometheus-arm/robot_model_cad.jpg",
          caption: "6-DOF manipulator & Robotiq 2F-140 gripper CAD assembly",
          category: "CAD & Mechanical",
        },
        {
          url: "/images/projects/prometheus-arm/dh_table.png",
          caption: "OWR 6-DOF joint specification table (joint limits, velocity, effort, mass)",
          category: "CAD & Mechanical",
        },
        {
          url: "/images/projects/prometheus-arm/architecture.png",
          caption: "ROS 1 Noetic & reference hardware architecture",
          category: "Architecture & Flow",
        },
        {
          url: "/images/projects/prometheus-arm/moveit_pipeline.png",
          caption: "MoveIt! 1.1 motion planning pipeline",
          category: "Architecture & Flow",
        },
        {
          url: "/images/projects/prometheus-arm/controller_stack.png",
          caption: "ROS controller and trajectory execution stack",
          category: "Architecture & Flow",
        },
        {
          url: "/images/projects/prometheus-arm/safety_stack.png",
          caption: "Python joint-limit and velocity safety watchdog stack",
          category: "Architecture & Flow",
        },
        {
          url: "/images/projects/prometheus-arm/pick_place_sm.png",
          caption: "Pick-and-place state machine workflow",
          category: "Architecture & Flow",
        },
        {
          url: "/images/projects/prometheus-arm/octomap_generated_from_processed_pointcloud_data.png",
          caption: "3D OctoMap generated from processed point-cloud data",
          category: "Testing & Results",
        },
      ],
    },
    engineeringTradeoffs: [
      {
        challenge: "Real-time collision-free 6-DOF trajectory planning vs. solver convergence",
        rootCause: "Generic numerical IK solvers occasionally stall near kinematic singularities or tight OctoMap obstacles.",
        resolution: "Generated an analytical IKFast plugin paired with OMPL, Pilz industrial motion, CHOMP, and STOMP planners in MoveIt! 1.1.",
      },
      {
        challenge: "Enforcing joint & velocity bounds before hardware command dispatch",
        rootCause: "Unchecked planner trajectories can command unsafe accelerations.",
        resolution: "Added a dedicated Python joint-limit and velocity safety watchdog node ahead of the ROS controller stack.",
      },
    ],
    powerAndBom: [
      { subsystem: "Planning & Sim", component: "ROS 1 Noetic + MoveIt! 1.1", railOrSpec: "Gazebo 11 + OctoMap", notes: "IKFast, OMPL, Pilz, CHOMP/STOMP" },
      { subsystem: "Safety Layer", component: "Python Watchdog Node", railOrSpec: "Joint/Velocity Clamps", notes: "E-stop & envelope verification" },
      { subsystem: "Reference HW", component: "Arduino Mega + RAMPS 1.4", railOrSpec: "12V Stepper Bus (Ref)", notes: "Documented reference interface only" },
    ],
  },
  {
    slug: "diabetes-risk-intelligence",
    title: "DiabetesRisk Intelligence",
    subtitle: "Calibrated 5-Model ML Ensemble, Conformal Intervals & Clinical PWA",
    featured: false,
    categories: ["AI/ML"],
    status: "Full-Stack ML App Built",
    statusTone: "caution",
    repoUrl: "https://github.com/sam-black007/diabetes-prediction",
    liveUrl:
      "https://diabetes-prediction-hrdxe713n-b-sam-josephtimothys-projects.vercel.app/",
    summary:
      "Explainable diabetes risk screening-support platform combining a 5-model soft-voting ensemble (LR, RF, GB, SVM, XGBoost) with Platt probability calibration, Tree-SHAP feature attributions, 90% conformal prediction intervals, FastAPI, Next.js 14 PWA, FHIR/CDA exports, wearable connectors, and Gemini 3.5 Flash synthesis.",
    problemStatement:
      "Black-box risk scores lack uncertainty bounds and feature-level transparency, making them unsuitable for educational screening exploration.",
    systemOverview:
      "A FastAPI inference backend serves a calibrated 5-model ensemble with Tree-SHAP explanations and 90% conformal intervals to a Next.js 14 PWA supporting FHIR/CDA exports, wearable telemetry connectors, and Gemini 3.5 Flash synthesis.",
    roleAndContribution: {
      ownershipType: "Team",
      individualContribution:
        "Sam Joseph Thimothy (Creator & Lead Maintainer): Built the 5-model ensemble training and Platt calibration pipeline, Tree-SHAP & conformal interval engine, FastAPI backend, Next.js 14 PWA, lab-report OCR, and Vercel + Render deployment.",
      teamOrAttribution:
        "Thavina A (@Thavina22) — Backend & API Contributor: Hardened the FastAPI screening route (failure logging and exception handling), refactored model-artifact resolution, and configured frontend API routing.",
    },
    hardwareAndElectronics: [],
    mechanicalAndCad: [],
    softwareAndAi: [
      "5-model soft-voting ensemble: Logistic Regression, Random Forest, Gradient Boosting, SVM, XGBoost",
      "Platt scaling calibration + 90% conformal prediction intervals",
      "Tree-SHAP local & global feature attribution simulator",
      "FastAPI backend + Next.js 14 Progressive Web App (PWA)",
      "FHIR / CDA structured export & wearable data connectors",
      "Gemini 3.5 Flash dynamic risk synthesis",
    ],
    implementedFeatures: [
      "Calibrated 5-model ensemble inference with 90% conformal bounds",
      "Interactive Tree-SHAP what-if simulator",
      "FHIR/CDA clinical format export & wearable telemetry views",
      "Gemini 3.5 Flash structured narrative synthesis",
    ],
    plannedOrConceptual: [
      "Prospective clinical validation (not pursued; educational scope only)",
    ],
    specs: [
      { label: "Ensemble", value: "LR + RF + GB + SVM + XGBoost" },
      { label: "Uncertainty", value: "Platt Calibration + 90% Conformal" },
      { label: "Explainability", value: "Tree-SHAP + Gemini 3.5 Flash" },
      { label: "Stack", value: "FastAPI + Next.js 14 PWA" },
      { label: "Interoperability", value: "FHIR / CDA Exports + Wearables" },
    ],
    architectureNodes: [
      {
        layer: "ML & Uncertainty Engine",
        components: [
          "5-Model Soft-Voting Ensemble",
          "Platt Calibration",
          "Tree-SHAP & 90% Conformal Intervals",
        ],
      },
      {
        layer: "API & Interoperability",
        components: ["FastAPI", "FHIR / CDA Exporters", "Gemini 3.5 Flash"],
      },
      {
        layer: "Client PWA",
        components: ["Next.js 14 PWA", "SHAP Simulator", "Wearable Telemetry"],
      },
    ],
    media: {
      primaryImage: "/images/projects/diabetes-risk-intelligence/live_vercel_app.png",
      gallery: [
        {
          url: "/images/projects/diabetes-risk-intelligence/live_vercel_app.png",
          caption:
            "DiabetesRisk Intelligence live Vercel app — Metabolic Health & Diabetes Risk Evaluation System",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/diabetes-risk-intelligence/clinical_results_shap.png",
          caption: "Clinical results view with Tree-SHAP simulator",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/diabetes-risk-intelligence/gemini_synthesis.png",
          caption: "Gemini 3.5 Flash dynamic risk synthesis",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/diabetes-risk-intelligence/03_connected_devices_telemetry.png",
          caption: "Connected wearable devices telemetry panel",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/diabetes-risk-intelligence/04_ada_action_plan_diet.png",
          caption: "Structured action plan and lifestyle guidance view",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/diabetes-risk-intelligence/06_lab_report_ocr_extractor.png",
          caption: "Lab report OCR extraction interface",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/diabetes-risk-intelligence/5_model_comparison.png",
          caption: "3-model comparison (Logistic Regression, SVM, Random Forest)",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/diabetes-risk-intelligence/6_roc_curves.png",
          caption: "ROC curves across evaluated classifiers",
          category: "Testing & Results",
        },
      ],
    },
    disclaimer:
      "Educational and screening-support tool only — NOT a medical diagnostic product and not intended for clinical decision-making.",
  },
  {
    slug: "ai-study-focus-analyzer",
    title: "AI Study Focus & Screen Activity Analyzer",
    subtitle: "Privacy-First Local Desktop Attention & Screen Context Engine",
    featured: false,
    categories: ["AI/ML"],
    status: "Desktop App Built",
    statusTone: "verified",
    repoUrl: "https://github.com/sam-black007/studyquality_metrics",
    summary:
      "Local privacy-first Python desktop application combining OpenCV and MediaPipe face/gaze/drowsiness tracking with a TensorFlow/MobileNetV2 screen-activity classifier to compute a real-time 0–100 study focus score.",
    problemStatement:
      "Students need objective feedback on study attention and screen distractions without uploading sensitive webcam feeds or screen captures to cloud servers.",
    systemOverview:
      "All inference runs locally on-device: MediaPipe extracts facial landmarks, gaze direction, and eye-aspect-ratio drowsiness cues while a MobileNetV2 classifier categorizes active screen context, fusing both into a 0–100 focus score.",
    roleAndContribution: {
      ownershipType: "Individual",
      individualContribution:
        "Designed and built the local Python desktop pipeline, MediaPipe gaze/drowsiness heuristics, TensorFlow/MobileNetV2 screen classifier, and 0–100 focus scoring engine.",
    },
    hardwareAndElectronics: [],
    mechanicalAndCad: [],
    softwareAndAi: [
      "Python desktop application (100% local processing)",
      "OpenCV & MediaPipe face mesh, gaze estimation, and drowsiness detection",
      "TensorFlow / MobileNetV2 screen activity classifier",
      "Weighted 0–100 focus score computation",
    ],
    implementedFeatures: [
      "Real-time webcam face, gaze, and drowsiness analysis",
      "Local MobileNetV2 screen-context classification",
      "Live 0–100 focus score without cloud data transmission",
    ],
    plannedOrConceptual: [
      "Longitudinal weekly focus trend exports",
      "Cross-platform packaged installer",
    ],
    specs: [
      { label: "Vision Pipeline", value: "OpenCV + MediaPipe" },
      { label: "Screen Classifier", value: "TensorFlow / MobileNetV2" },
      { label: "Output Metric", value: "0–100 Focus Score" },
      { label: "Privacy Model", value: "100% Local On-Device Inference" },
    ],
    architectureNodes: [
      {
        layer: "Local Inputs",
        components: ["Webcam Feed (OpenCV)", "Desktop Screen Capture"],
      },
      {
        layer: "On-Device Inference",
        components: [
          "MediaPipe Face/Gaze/Drowsiness",
          "TensorFlow MobileNetV2 Screen Classifier",
        ],
      },
      {
        layer: "Focus Scoring",
        components: ["0–100 Focus Score Fusion", "Local Desktop UI"],
      },
    ],
    media: {
      primaryImage: "/images/projects/ai-study-focus-analyzer/preview.svg",
      gallery: [
        {
          url: "/images/projects/ai-study-focus-analyzer/preview.svg",
          caption: "AI Study Focus Analyzer — On-device OpenCV, MediaPipe & MobileNetV2 telemetry UI",
          category: "Architecture & Flow",
        },
      ],
      diagramNote:
        "Privacy-first local architecture: Webcam (MediaPipe) and Desktop Screen (MobileNetV2) pipelines fuse into a real-time 0–100 Focus Score without cloud transmission.",
    },
  },
  {
    slug: "cargo-transport-uav",
    title: "Cargo-Transport UAV",
    subtitle: "Airframe CAD Refinement, FDM Part Prep & Mechanical Integration",
    featured: false,
    organizationContext: "Skylume Visions (Aug 2026 – Oct 2026)",
    categories: ["UAV Engineering", "Mechanical Design", "Manufacturing"],
    status: "Internship Contribution",
    statusTone: "verified",
    repoUrl: "",
    liveUrl:
      "https://www.linkedin.com/posts/sam-josephtimothyh007_drone-uav-robotics-ugcPost-7483122313903693824-tnHV/",
    summary:
      "Contributed to structural CAD refinement, additive manufacturing preparation, mechanical sub-assembly integration, and pre-flight test preparation for a cargo-transport UAV platform at Skylume Visions.",
    problemStatement:
      "Cargo-carrying UAV airframes require tight structural fit between payload mounting brackets, propulsion frames, and lightweight polymer/composite components.",
    systemOverview:
      "Supported the mechanical engineering workflow from SolidWorks/Fusion 360 sub-assembly refinement through FDM 3D printing, dimensional fit checks, and UAV test preparation.",
    roleAndContribution: {
      ownershipType: "Internship Project",
      individualContribution:
        "Refined UAV airframe and payload-mounting CAD models in SolidWorks and Fusion 360, prepared FDM 3D-printed structural parts, performed mechanical assembly and fit checks, and assisted with pre-flight UAV test prep.",
      teamOrAttribution:
        "Skylume Visions UAV Engineering & Manufacturing team (observed/assisted CNC, VMC, CO2 laser cutting, and 3D scanning on shop floor).",
    },
    hardwareAndElectronics: [
      "Cargo-transport UAV airframe & payload-mounting hardware (organization platform)",
    ],
    mechanicalAndCad: [
      "SolidWorks & Autodesk Fusion 360 airframe and sub-assembly CAD refinement",
      "FDM 3D-printed structural brackets and mounts",
      "Dimensional tolerance and physical fit verification",
    ],
    softwareAndAi: [],
    implementedFeatures: [
      "Refined structural CAD sub-assemblies for fabrication",
      "Prepared and fit-checked FDM additive-manufactured components",
      "Supported mechanical integration and pre-flight test readiness",
    ],
    plannedOrConceptual: [
      "Shop-floor subtractive machining (CNC/VMC/CO2 laser) handled by senior manufacturing staff (assisted/observed only)",
    ],
    specs: [
      { label: "Organization", value: "Skylume Visions" },
      { label: "Period", value: "Aug 2026 – Oct 2026" },
      { label: "CAD Tools", value: "SolidWorks & Fusion 360" },
      { label: "Fabrication", value: "FDM 3D Printing & Mechanical Assembly" },
    ],
    architectureNodes: [
      {
        layer: "CAD & Tolerance Prep",
        components: ["SolidWorks", "Fusion 360", "Clearance & Fit Checks"],
      },
      {
        layer: "Fabrication & Assembly",
        components: ["FDM 3D Printing", "Sub-Assembly Integration"],
      },
      {
        layer: "Field Readiness",
        components: ["Pre-Flight Test Prep", "Flight-Test Exposure"],
      },
    ],
    media: {
      primaryImage: "/images/linkedin/skylume_flight_session_poster.jpg",
      primaryVideo: "/videos/cargo-uav-demo.mp4",
      gallery: [
        {
          url: "/images/linkedin/skylume_flight_session_poster.jpg",
          caption:
            "Skylume Visions quadcopter flight session video still — practical exposure to flight dynamics and control systems (full video linked on LinkedIn)",
          category: "Testing & Results",
        },
      ],
      diagramNote:
        "Flight-session video post published on LinkedIn (https://lnkd.in/p/gTwMq3Ri); internal CAD and proprietary company files remain withheld out of respect for organizational IP.",
    },
    disclaimer:
      "Internship contribution at Skylume Visions. Direct work covered CAD refinement, FDM prep, mechanical assembly, fit checks, and test-prep exposure; CNC/VMC/laser/3D-scanning were assisted or observed.",
  },
  {
    slug: "lidar-multirotor-uav",
    title: "LiDAR-Integrated Multirotor UAV",
    subtitle: "Platform Exposure & Aerial Mapping Application Context",
    featured: false,
    organizationContext: "Skylume Visions (Aug 2026 – Oct 2026)",
    categories: ["UAV Engineering", "Mechanical Design"],
    status: "Platform Exposure",
    statusTone: "testing",
    repoUrl: "",
    liveUrl:
      "https://www.linkedin.com/feed/update/urn:li:activity:7506328693942816768/",
    summary:
      "Observed and gained platform-level engineering exposure to a publicly demonstrated LiDAR-integrated multirotor UAV and its aerial mapping payload context during the Skylume Visions internship.",
    problemStatement:
      "Integrating LiDAR payloads onto multirotor UAVs requires balancing payload mounting stability, airframe mass distribution, and field deployment workflows.",
    systemOverview:
      "Studied the multirotor airframe configuration, LiDAR payload mounting context, and operational workflow as part of broader UAV engineering exposure.",
    roleAndContribution: {
      ownershipType: "Internship Project",
      individualContribution:
        "Platform-level observation and application-context exposure to multirotor airframe layout and LiDAR payload integration. No individual LiDAR point-cloud processing or sensor-firmware development is claimed.",
      teamOrAttribution: "Skylume Visions engineering team.",
    },
    hardwareAndElectronics: [
      "Multirotor UAV airframe with integrated LiDAR payload (organization platform)",
    ],
    mechanicalAndCad: [
      "Payload mounting and airframe integration context",
    ],
    softwareAndAi: [],
    implementedFeatures: [
      "Platform-level study of multirotor LiDAR payload mounting and field context",
    ],
    plannedOrConceptual: [
      "Individual LiDAR point-cloud processing (not part of internship scope)",
    ],
    specs: [
      { label: "Organization", value: "Skylume Visions" },
      { label: "Period", value: "Aug 2026 – Oct 2026" },
      { label: "Scope", value: "Platform & Application Context Exposure" },
    ],
    architectureNodes: [
      {
        layer: "Airframe Platform",
        components: ["Multirotor UAV", "Payload Mounting Context"],
      },
      {
        layer: "Application Domain",
        components: ["Aerial LiDAR Mapping Context"],
      },
    ],
    media: {
      primaryImage: "/images/linkedin/lidar_multirotor_uav.jpg",
      gallery: [
        {
          url: "/images/linkedin/lidar_multirotor_uav.jpg",
          caption:
            "Custom-built LiDAR-integrated multirotor UAV showcased at Startup Fest 2026 (Skylume Visions)",
          category: "Prototype",
        },
      ],
      diagramNote:
        "Included strictly for verified platform-context exposure at Skylume Visions; no individual LiDAR processing duties are claimed.",
    },
    disclaimer:
      "Scope note: Exposure was limited to platform and application context at Skylume Visions; no individual LiDAR data processing or algorithm ownership is claimed.",
  },
  {
    slug: "seed-dropping-dispenser",
    title: "Seed-Dropping / Seed-Sowing Dispenser",
    subtitle: "Agricultural Mechatronic Dispenser & Additive-Manufactured Prototype",
    featured: false,
    organizationContext: "RoboHatch (Sep 2026 – Present)",
    categories: ["Agriculture", "Mechanical Design", "Embedded Systems", "Manufacturing"],
    status: "Prototype Built",
    statusTone: "testing",
    repoUrl: "",
    liveUrl:
      "https://www.linkedin.com/feed/update/urn:li:activity:7506328693942816768/",
    summary:
      "Agricultural mechatronic prototype developed at RoboHatch combining a 3D-printed seed storage hopper and controlled release mechanism with embedded actuation support.",
    problemStatement:
      "Controlled, repeatable seed release requires jam-resistant mechanical dispensing geometry paired with simple embedded actuation.",
    systemOverview:
      "Integrates additive-manufactured hopper and release components with microcontroller-driven actuation for prototype seed-sowing evaluation.",
    roleAndContribution: {
      ownershipType: "Internship Project",
      individualContribution:
        "Designed functional mechanical dispensing and seed-storage geometry, prepared FDM 3D-printed parts, and supported embedded actuation and mechanical integration.",
      teamOrAttribution: "RoboHatch product design and embedded systems team.",
    },
    hardwareAndElectronics: [
      "Microcontroller-driven actuator interface (prototype)",
    ],
    mechanicalAndCad: [
      "3D-printed seed storage hopper and controlled release mechanism",
      "Iterative FDM fit and clearance refinement",
    ],
    softwareAndAi: [
      "Embedded actuation control logic (prototype)",
    ],
    implementedFeatures: [
      "Functional 3D-printed seed storage and dispensing assembly",
      "Embedded actuation integration for controlled release testing",
    ],
    plannedOrConceptual: [
      "Extended field durability and multi-seed calibration",
    ],
    testingAndValidation: {
      observedResults: [
        "Benchtop mechanical fit and controller/peripheral actuation checks completed on FDM-printed hopper and release assembly.",
      ],
      challenges: [
        "Preventing seed bridging and mechanical jamming across variable seed geometries during continuous actuation cycles.",
      ],
      limitations: [
        "Validated at benchtop prototype scale; extended multi-acre field durability and multi-seed calibration remain future work.",
      ],
    },
    specs: [
      { label: "Organization", value: "RoboHatch" },
      { label: "Period", value: "Sep 2026 – Present" },
      { label: "Fabrication", value: "FDM Additive Manufacturing" },
      { label: "Domain", value: "Agricultural Mechatronics" },
    ],
    architectureNodes: [
      {
        layer: "Mechanical Dispenser",
        components: ["Seed Hopper", "Controlled Release Mechanism"],
      },
      {
        layer: "Embedded Actuation",
        components: ["Microcontroller", "Electromechanical Actuator"],
      },
    ],
    media: {
      primaryImage: "/images/projects/seed-dropping-dispenser/preview.jpg",
      gallery: [
        {
          url: "/images/projects/seed-dropping-dispenser/preview.jpg",
          caption: "Seed-Dropping Dispenser — FDM hopper, rotary metering disc & actuator concept render",
          category: "CAD & Mechanical",
        },
      ],
      diagramNote:
        "RoboHatch internship prototype. Schematic visual depicts the hopper, rotary release wheel, and actuator integration.",
    },
  },
  {
    slug: "ai-ml-smart-dustbin",
    title: "AI/ML Smart Dustbin",
    subtitle: "Embedded Hardware & Waste-Classification Prototype",
    featured: false,
    organizationContext: "RoboHatch (Sep 2026 – Present)",
    categories: ["AI/ML", "Embedded Systems", "Mechanical Design", "Manufacturing"],
    status: "Prototype Stage",
    statusTone: "caution",
    repoUrl: "",
    liveUrl:
      "https://www.linkedin.com/feed/update/urn:li:activity:7515035402756464640/",
    summary:
      "Smart waste-management prototype developed with Raspberry Pi 4B, ESP32, and an EfficientNetV2-S classification model to automate wet and dry waste segregation via servo and stepper actuation (demonstrated in LinkedIn video post).",
    problemStatement:
      "Automated waste sorting at the point of disposal requires combining physical enclosure/actuation hardware with reliable classification workflows.",
    systemOverview:
      "Pairs a 3D-printed mechatronic housing with Raspberry Pi 4B vision inference (EfficientNetV2-S) and ESP32 servo/stepper sorting actuation.",
    roleAndContribution: {
      ownershipType: "Internship Project",
      individualContribution:
        "Contributed to the dry/wet waste-segregation prototype through embedded/IoT integration, actuator control checks, and prototype enclosure assembly.",
      teamOrAttribution: "RoboHatch product design and IoT team.",
    },
    hardwareAndElectronics: [
      "Raspberry Pi 4B (onboard inference host) + ESP32 actuator controller",
      "Servo and stepper sorting actuation hardware with prototype sensor wiring",
    ],
    mechanicalAndCad: [
      "3D-printed smart-bin housing and mechanical sorting assembly",
    ],
    softwareAndAi: [
      "EfficientNetV2-S dry/wet waste image classification workflow",
      "ESP32 embedded sorting actuation and serial/IoT control logic",
    ],
    implementedFeatures: [
      "Physical prototype enclosure with Raspberry Pi 4B + ESP32 hardware integration",
      "Wet and dry waste classification and servo/stepper sorting demonstration",
    ],
    plannedOrConceptual: [
      "Production-grade dataset tuning and full deployment validation",
    ],
    testingAndValidation: {
      observedResults: [
        "Demonstrated live EfficientNetV2-S dry/wet inference and servo/stepper segregation actuation in benchtop prototype test videos.",
      ],
      challenges: [
        "Maintaining consistent lighting and camera framing inside a compact bin enclosure while synchronizing inference latency with mechanical trapdoor actuation.",
      ],
      limitations: [
        "Prototype-stage rig evaluated on controlled dry/wet samples; multi-class outdoor durability and long-term deployment remain future work.",
      ],
    },
    specs: [
      { label: "Organization", value: "RoboHatch" },
      { label: "Period", value: "Sep 2026 – Present" },
      { label: "Scope", value: "Embedded + AI/ML Prototype" },
    ],
    architectureNodes: [
      {
        layer: "Sensing & Classification",
        components: ["Camera Input", "Raspberry Pi 4B (EfficientNetV2-S)"],
      },
      {
        layer: "Embedded & Enclosure",
        components: ["ESP32 + Servo/Stepper Actuation", "3D-Printed Mechatronic Housing"],
      },
    ],
    media: {
      primaryImage: "/images/linkedin/smart_dustbin_sih.jpg",
      primaryVideo: "/videos/smart-dustbin-test.mp4",
      videos: [
        {
          url: "/videos/smart-dustbin-test.mp4",
          label: "HARDWARE & SEGREGATION TEST",
          caption:
            "Smart Dustbin hardware test — Raspberry Pi 4B, ESP32, and servo/stepper waste segregation",
        },
        {
          url: "/videos/smart-dustbin-ml-validation.mp4",
          label: "ML MODEL VALIDATION",
          caption:
            "EfficientNetV2-S waste classification model validation and live inference",
        },
      ],
      gallery: [
        {
          url: "/images/linkedin/smart_dustbin_sih.jpg",
          caption: "Smart Waste Management Dustbin prototype (Raspberry Pi, ESP32 & ML)",
          category: "Prototype",
        },
      ],
      diagramNote:
        "Prototype-stage dry/wet segregation system combining Raspberry Pi 4B, ESP32, and EfficientNetV2-S.",
    },
    disclaimer:
      "Prototype-stage build evaluated on controlled dry/wet test samples; production enclosure sealing and large-scale field deployment remain future work.",
  },
  {
    slug: "thrustlab-jet-engine-predictor",
    title: "THRUSTLAB: Turbofan Engine Predictive Maintenance",
    subtitle: "Cyber-Physical Digital Twin & RUL Prognostics on NASA C-MAPSS",
    featured: false,
    categories: ["AI/ML", "UAV Engineering"],
    status: "Software & ML System Built",
    statusTone: "verified",
    repoUrl: "https://github.com/sam-black007/Jet-Engine-Failure-Predictor",
    summary:
      "Cyber-physical turbofan engine prognostics and Remaining Useful Life (RUL) digital twin combining PyTorch sequence models (Bi-LSTM, Temporal Transformers, 1D-CNN), split conformal uncertainty, MATLAB/Simulink integration, and a Streamlit SCADA dashboard.",
    problemStatement:
      "Turbofan propulsion systems require early degradation forecasting and uncertainty-bounded Remaining Useful Life (RUL) estimates before sensor anomalies escalate into in-service failures.",
    systemOverview:
      "Multi-sensor NASA C-MAPSS / N-CMAPSS telemetry feeds PyTorch deep sequence models (Bi-LSTM, Temporal Multi-Head Transformers, 1D-CNN) calibrated with split conformal prediction intervals, Fault Detection, Isolation, and Recovery (FDIR) logic, and MATLAB/Simulink co-simulation inside a Streamlit SCADA interface.",
    roleAndContribution: {
      ownershipType: "Individual",
      individualContribution:
        "Designed and built the PyTorch RUL forecasting pipeline, split conformal uncertainty wrapper, FDIR diagnostics, MATLAB/Simulink integration, Streamlit SCADA dashboard, and Playwright verification suite.",
    },
    hardwareAndElectronics: [
      "Simulated multi-sensor turbofan telemetry (NASA C-MAPSS / N-CMAPSS datasets)",
    ],
    mechanicalAndCad: [],
    softwareAndAi: [
      "Python 3.11 & PyTorch 2.4 (Bi-LSTM, Temporal Multi-Head Transformers, 1D-CNN)",
      "Split conformal prediction intervals for calibrated RUL uncertainty",
      "Fault Detection, Isolation, and Recovery (FDIR) anomaly logic",
      "MathWorks MATLAB / Simulink integration",
      "Streamlit dark-mode SCADA telemetry UI & Playwright test suite",
    ],
    implementedFeatures: [
      "PyTorch sequence modeling for turbofan degradation & RUL prediction",
      "Split conformal uncertainty quantification around RUL estimates",
      "Interactive Streamlit SCADA dashboard with MATLAB/Simulink coupling",
      "Automated Playwright end-to-end UI verification suite",
    ],
    plannedOrConceptual: [
      "Physical benchtop turbine or hardware-in-the-loop (HIL) rig validation",
    ],
    specs: [
      { label: "Models", value: "Bi-LSTM, Transformer, 1D-CNN" },
      { label: "Dataset", value: "NASA C-MAPSS / N-CMAPSS" },
      { label: "Uncertainty", value: "Split Conformal Intervals" },
      { label: "Interface", value: "Streamlit SCADA + MATLAB/Simulink" },
    ],
    architectureNodes: [
      {
        layer: "Telemetry & Co-Simulation",
        components: ["NASA C-MAPSS / N-CMAPSS", "MATLAB / Simulink"],
      },
      {
        layer: "Prognostics Engine",
        components: ["PyTorch 2.4 (Bi-LSTM / Transformer / 1D-CNN)", "Split Conformal UQ", "FDIR"],
      },
      {
        layer: "SCADA Visualization",
        components: ["Streamlit Dark-Mode UI", "Degradation & RUL Alerts"],
      },
    ],
    media: {
      primaryImage: "/images/projects/thrustlab-jet-engine-predictor/dashboard_main_overview.png",
      gallery: [
        {
          url: "/images/projects/thrustlab-jet-engine-predictor/dashboard_main_overview.png",
          caption: "THRUSTLAB Streamlit SCADA dashboard and RUL degradation overview",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/thrustlab-jet-engine-predictor/thrustlab_linkedin_overview.jpg",
          caption: "Turbofan engine failure prediction & degradation analytics (NASA C-MAPSS)",
          category: "Architecture & Flow",
        },
      ],
    },
    disclaimer:
      "Simulation and benchmark dataset (NASA C-MAPSS / N-CMAPSS) prognostics platform; not certified for operational aviation maintenance.",
  },
  {
    slug: "careerbridge-ai",
    title: "CareerBridge AI",
    subtitle: "AI-Powered Campus Placement & Career Intelligence Platform (MERN + Gemini)",
    featured: false,
    categories: ["AI/ML"],
    status: "Live Web App Deployed",
    statusTone: "verified",
    repoUrl: "https://github.com/sam-black007/careerbridge-ai",
    liveUrl: "https://careerbridge-ai-omega.vercel.app/",
    summary:
      "Full-stack MERN campus placement and career intelligence platform integrating server-side Google Gemini (gemini-3.5-flash-lite), Zod schema validation, HS256 JWT authentication, and student/recruiter placement workflows.",
    problemStatement:
      "Campus placement cells and students need structured resume evaluation, role-readiness scoring, and placement tracking in one unified workflow.",
    systemOverview:
      "A React 18 + Vite frontend communicates with an Express + MongoDB Atlas backend that validates payloads via Zod, secures sessions with HS256 JWT, and invokes @google/genai server-side for career and resume intelligence.",
    roleAndContribution: {
      ownershipType: "Individual",
      individualContribution:
        "Designed and built the full-stack MERN architecture, Express REST API, Zod input validation, HS256 JWT auth, server-side Gemini integration, and frontend audit evidence.",
    },
    hardwareAndElectronics: [],
    mechanicalAndCad: [],
    softwareAndAi: [
      "React 18 + Vite 8 frontend",
      "Node.js + Express + MongoDB Atlas backend",
      "Server-side @google/genai (gemini-3.5-flash-lite)",
      "Zod schema validation & HS256 JWT authentication",
    ],
    implementedFeatures: [
      "Student dashboard, profile management, and resume intelligence workflows",
      "Server-side Gemini AI evaluation with Zod validation",
      "Production Vercel frontend and Render backend deployment",
    ],
    plannedOrConceptual: [
      "Institutional ERP/SIS single sign-on integration",
    ],
    specs: [
      { label: "Stack", value: "MERN (React 18 + Express + MongoDB)" },
      { label: "AI Engine", value: "Gemini 3.5 Flash Lite (Server-Side)" },
      { label: "Auth & Validation", value: "HS256 JWT + Zod" },
      { label: "Deployment", value: "Vercel + Render" },
    ],
    architectureNodes: [
      {
        layer: "Client Application",
        components: ["React 18 + Vite 8", "Student & Placement Dashboards"],
      },
      {
        layer: "API & Auth",
        components: ["Express REST API", "HS256 JWT", "Zod Validation"],
      },
      {
        layer: "Data & AI",
        components: ["MongoDB Atlas", "Server-Side @google/genai"],
      },
    ],
    media: {
      primaryImage:
        "/images/projects/careerbridge-ai/02-student-dashboard-1440x900.png",
      gallery: [
        {
          url: "/images/projects/careerbridge-ai/02-student-dashboard-1440x900.png",
          caption: "CareerBridge AI student dashboard (1440x900)",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/careerbridge-ai/04-student-resume-1440x900.png",
          caption: "CareerBridge AI student resume analysis interface",
          category: "Testing & Results",
        },
      ],
    },
  },
  {
    slug: "high-speed-uav-cfd-fea",
    title: "High-Speed UAV CFD (800 km/h)",
    subtitle: "920 mm High-Subsonic Blended Airframe CFD (Mach 0.653, 142 kPa Stagnation)",
    featured: false,
    categories: ["UAV Engineering", "Mechanical Design", "Manufacturing"],
    status: "Simulation & CAD Tested",
    statusTone: "testing",
    repoUrl: "",
    summary:
      "Compressible high-subsonic aerodynamic CFD pipeline for a 920 mm high-speed UAV airframe analyzed at 800 km/h (Mach 0.653, 142 kPa stagnation) in SimScale, resolving 3D surface pressure and Mach 0.74–0.85 acceleration streamlines.",
    problemStatement:
      "High-speed UAV airframes must withstand aerodynamic stagnation loads and subsonic compressibility effects before physical composite or additive fabrication.",
    systemOverview:
      "Combines parametric 920 mm blended UAV airframe geometry with compressible high-subsonic SimScale CFD to evaluate 3D surface pressure, midplane stagnation zones, and velocity streamlines up to Mach 0.85.",
    roleAndContribution: {
      ownershipType: "Individual",
      individualContribution:
        "Modeled the 920 mm high-speed UAV airframe in CAD and executed SimScale 3D compressible CFD pressure and streamline studies.",
    },
    hardwareAndElectronics: [],
    mechanicalAndCad: [
      "920 mm fixed-wing / blended high-speed UAV airframe CAD",
    ],
    softwareAndAi: [
      "SimScale 3D CFD (Mach 0.653 / 800 km/h pressure & Mach 0.74–0.85 streamlines)",
    ],
    implementedFeatures: [
      "800 km/h (Mach 0.653) 3D surface & midplane pressure analysis (142 kPa nose stagnation)",
      "High-subsonic acceleration pocket & streamline visualization (Mach 0.74–0.85)",
    ],
    plannedOrConceptual: [
      "Wind-tunnel correlation & composite layup physical specimen testing",
    ],
    testingAndValidation: {
      observedResults: [
        "SimScale 800 km/h (Mach 0.653) 3D surface pressure run resolved 142 kPa nose stagnation and Mach 0.74–0.85 acceleration pockets.",
      ],
      challenges: [
        "Balancing boundary-layer mesh density around thin leading edges without exceeding solver memory limits.",
      ],
      limitations: [
        "Computational CFD simulation study only—physical composite fabrication and wind-tunnel correlation have not yet been performed.",
      ],
    },
    specs: [
      { label: "Airframe Span", value: "920 mm High-Speed UAV" },
      { label: "CFD Regime", value: "800 km/h (Mach 0.653)" },
      { label: "Peak Pressure", value: "142 kPa Nose Stagnation" },
      { label: "Peak Local Flow", value: "Mach 0.74–0.85" },
    ],
    architectureNodes: [
      {
        layer: "Parametric CAD",
        components: ["920 mm Blended Airframe", "Leading-Edge Geometry"],
      },
      {
        layer: "Aerodynamic CFD",
        components: ["SimScale (Mach 0.653)", "Pressure & Streamlines"],
      },
    ],
    media: {
      primaryImage: "/images/linkedin/uav_800kmh_cad.jpg",
      primaryVideo: "/videos/high-speed-uav-cfd.mp4",
      videos: [
        {
          url: "/videos/high-speed-uav-cfd.mp4",
          label: "SIMSCALE CFD ANIMATION // VELOCITY MAGNITUDE",
          caption:
            "SimScale 3D CFD velocity-magnitude flow animation (0–278.3 m/s) over the 920 mm high-speed UAV airframe.",
        },
      ],
      gallery: [
        {
          url: "/images/linkedin/uav_800kmh_cad.jpg",
          caption: "High-Speed UAV (800 km/h) — 920 mm airframe CAD & CFD overview",
          category: "CAD & Mechanical",
        },
        {
          url: "/images/linkedin/uav_800kmh_cfd_pressure.jpg",
          caption: "SimScale 3D surface & midplane pressure at Mach 0.653 (142 kPa stagnation)",
          category: "Testing & Results",
        },
        {
          url: "/images/linkedin/uav_800kmh_streamlines.jpg",
          caption: "SimScale high-subsonic flow streamlines (Mach 0.74–0.85)",
          category: "Testing & Results",
        },
      ],
    },
  },
  {
    slug: "quadcopter-airframe-cfd-fea",
    title: "Quadcopter Airframe: Parametric CAD, Structural FEA & Rotor Downwash CFD",
    subtitle: "Fusion 360 Guarded Frame, 186k-Element Tetrahedral FEA & SimScale Ground-Effect CFD",
    featured: false,
    categories: ["UAV Engineering", "Mechanical Design", "Manufacturing"],
    status: "Simulation & CAD Tested",
    statusTone: "testing",
    repoUrl: "",
    summary:
      "Dedicated multirotor airframe engineering study combining a Fusion 360 parametric quadcopter frame with integrated propeller guards, 186,000-element 3D structural FEA under flight and crash loads, and SimScale rotor downwash & ground-effect CFD.",
    problemStatement:
      "Compact guarded quadcopter airframes must survive flight thrust bending and hard crash impacts at arm-root fillets while avoiding severe ground-effect recirculation losses.",
    systemOverview:
      "Couples parametric Fusion 360 frame geometry and clip-on propeller guards with a 186,000-element Gmsh + scikit-fem structural FEA evaluation and SimScale rotor downwash velocity-vector CFD.",
    roleAndContribution: {
      ownershipType: "Individual",
      individualContribution:
        "Modeled the guarded quadcopter airframe in Fusion 360, generated the 186,000-element Gmsh + scikit-fem structural FEA mesh, and ran SimScale rotor downwash and ground-effect CFD simulations.",
    },
    hardwareAndElectronics: [],
    mechanicalAndCad: [
      "Fusion 360 parametric quadcopter airframe with integrated propeller guards",
      "186,000-element tetrahedral structural mesh (Gmsh + scikit-fem)",
    ],
    softwareAndAi: [
      "Autodesk Fusion 360 parametric CAD assembly",
      "Gmsh + scikit-fem 3D structural FEA solver pipeline",
      "SimScale quadcopter rotor downwash & ground-effect velocity vector CFD",
    ],
    implementedFeatures: [
      "Parametric quadcopter X-frame CAD with clip-on propeller guards",
      "186,000-element 3D structural FEA across flight and crash load cases",
      "SimScale rotor downwash & ground-effect velocity vector CFD visualization",
    ],
    plannedOrConceptual: [
      "Physical composite plate CNC milling and drop-test strain correlation",
    ],
    testingAndValidation: {
      observedResults: [
        "Gmsh + scikit-fem 186,000-element tetrahedral FEA mapped stress concentrations across quadcopter arm roots under flight and crash load cases.",
        "SimScale rotor downwash CFD resolved ground-effect velocity vector impingement beneath all four rotors.",
      ],
      challenges: [
        "Resolving stress concentrations around arm-root fillets and thin propeller-guard struts within solver memory limits.",
      ],
      limitations: [
        "Computational CAD/FEA/CFD study only—physical strain-gauge crash testing has not yet been performed.",
      ],
    },
    specs: [
      { label: "CAD Platform", value: "Autodesk Fusion 360" },
      { label: "FEA Mesh", value: "186,000 Elements (Gmsh/scikit-fem)" },
      { label: "Aerodynamic CFD", value: "SimScale Rotor Downwash & Ground Effect" },
      { label: "Protection", value: "Integrated Propeller Guards" },
    ],
    architectureNodes: [
      {
        layer: "Parametric CAD",
        components: ["Autodesk Fusion 360", "Quadcopter Frame & Guards"],
      },
      {
        layer: "Structural FEA",
        components: ["Gmsh Tetrahedral Mesh (186k)", "scikit-fem Load Cases"],
      },
      {
        layer: "Rotor CFD",
        components: ["SimScale Downwash", "Ground-Effect Vectors"],
      },
    ],
    media: {
      primaryImage: "/images/linkedin/quadcopter_fea_study.jpg",
      gallery: [
        {
          url: "/images/linkedin/quadcopter_fusion360_cad.jpg",
          caption: "Quadcopter Airframe — Fusion 360 parametric CAD model with propeller guards",
          category: "CAD & Mechanical",
        },
        {
          url: "/images/linkedin/quadcopter_fea_study.jpg",
          caption: "Quadcopter Frame — 186,000-element 3D structural FEA under flight & crash loads",
          category: "CAD & Mechanical",
        },
        {
          url: "/images/manufacturing/simscale_quadcopter_downwash_cfd.jpeg",
          caption: "SimScale CFD — Quadcopter rotor downwash & ground-effect velocity vectors",
          category: "Testing & Results",
        },
      ],
    },
  },
  {
    slug: "topo-x5-fpv-frame",
    title: "TOPO-X5: AI-Assisted CAD & 186K-Element 3D FEA FPV Frame",
    subtitle: "Parametric Fusion 360 + MCP CAD Workflow with Gmsh & scikit-fem Structural Analysis",
    featured: false,
    categories: ["UAV Engineering", "Mechanical Design", "AI/ML"],
    status: "CAD & 3D FEA Study",
    statusTone: "testing",
    repoUrl: "",
    liveUrl:
      "https://www.linkedin.com/posts/sam-josephtimothyh007_mechanicalengineering-artificialintelligence-ugcPost-7532842067572727808-4yGI/",
    summary:
      "AI-assisted parametric CAD modeling and 186,000-element 3D tetrahedral Finite Element Analysis (FEA) of the TOPO-X5 5-inch topology-optimized FPV drone frame using Antigravity, MCP, Fusion 360, Gmsh, and scikit-fem.",
    problemStatement:
      "Designing a lightweight 5-inch FPV airframe requires balancing thrust-to-weight stiffness with crash survival across arm roots and central standoffs—and closing the loop between computational FEA results and parametric CAD revisions.",
    systemOverview:
      "Integrated Google Antigravity and Model Context Protocol (MCP) with Autodesk Fusion 360 for AI-assisted parametric modeling, coupled with a Python tetrahedral FEA pipeline using Gmsh and scikit-fem (~186,000 elements). Evaluated normal hover thrust (60 N), oblique crash impact (150 N M2), and guarded rim-impact (100 N) load cases, then mapped stress contours directly back onto the Fusion 360 CAD geometry for iterative geometry optimization.",
    roleAndContribution: {
      ownershipType: "Individual",
      individualContribution:
        "Authored the AI-assisted Fusion 360 MCP CAD workflow, configured the Gmsh + scikit-fem 3D tetrahedral FEA study (~186,000 elements), analyzed hover and crash load cases, produced 2D multi-view manufacturing drawings (TOPO-X5-001), and mapped FEA stress results back onto the CAD assembly.",
    },
    hardwareAndElectronics: [
      "Target / unbuilt 5-inch FPV powertrain reference spec: 4x T-Motor 2207 motors on 225.00 mm wheelbase",
      "4x clip-on blade/propeller guards engineered in CAD for rim-impact energy absorption",
    ],
    mechanicalAndCad: [
      "Parametric 5-inch X-frame chassis (225.00 mm wheelbase) modeled in Autodesk Fusion 360 with PA-CF Carbon-Fiber Nylon plates and Al 7075-T6 standoff sleeves",
      "Sandwich chassis architecture with top plate, angled truss braces, bottom X-frame plate, and clip-on propeller guards",
      "Full 2D multi-view technical engineering assembly drawing (TOPO-X5-001, Scale 1:1) with manufacturing tolerances and BOM callouts",
      "Iterative geometry refinement driven by mapped Fusion 360 FEA stress contours (v3_optimized)",
    ],
    softwareAndAi: [
      "AI-assisted CAD modeling and workflow orchestration via Google Antigravity + MCP + Fusion 360",
      "3D tetrahedral meshing (~186,000 elements) in Gmsh",
      "Linear elastic structural solver and Von Mises stress/strain post-processing in Python with scikit-fem and Matplotlib",
    ],
    implementedFeatures: [
      "AI-assisted parametric CAD generation and iterative modification loop",
      "~186,000-element 3D tetrahedral FEA across 60 N flight thrust, 150 N oblique crash, and 100 N guard rim-impact cases",
      "Direct stress-contour mapping back onto the Fusion 360 CAD model",
      "2D multi-view engineering drawing (TOPO-X5-001) ready for composite/CNC fabrication",
    ],
    plannedOrConceptual: [
      "Physical PA-CF / carbon-composite prototype fabrication and drop-test validation",
    ],
    testingAndValidation: {
      observedResults: [
        "Ideal Flight (60 N Thrust): Von Mises stress p99 = 4.49 MPa, max displacement = 0.85 mm, safety factor SF_XY = 12.25x, equivalent strain p99 = 735 ue (0.073%).",
        "Oblique Crash (150 N M2): Von Mises stress p99 = 16.59 MPa, max displacement = 5.53 mm, safety factor SF_XY = 3.31x, equivalent strain p99 = 2715 ue (0.272%).",
        "4x Guarded Hover (60 N + 5G Inertia): p99 = 4.22 MPa, max displacement = 1.39 mm; 100 N Guard M2 Rim Strike: Guard p99 = 39.3 MPa, Chassis p99 = 23.8 MPa.",
      ],
      challenges: [
        "Synchronizing coordinate frames and boundary conditions between Fusion 360 STEP/STL exports and Gmsh/scikit-fem tetrahedral meshes.",
      ],
      limitations: [
        "Results represent computational linear-elastic FEA simulation metrics rather than physical strain-gauge flight crash tests.",
      ],
    },
    specs: [
      { label: "Frame Class", value: "5-Inch FPV (225.00 mm Wheelbase)" },
      { label: "Mesh Resolution", value: "~186,000 3D Tetrahedral Elements" },
      { label: "CAD & Automation", value: "Fusion 360 + Antigravity MCP" },
      { label: "FEA Stack", value: "Gmsh + scikit-fem (Python)" },
      { label: "Materials", value: "PA-CF Carbon Nylon + Al 7075-T6" },
    ],
    architectureNodes: [
      {
        layer: "AI-Assisted CAD Layer",
        components: ["Google Antigravity", "MCP Server", "Autodesk Fusion 360"],
      },
      {
        layer: "Meshing & Solver Layer",
        components: ["Gmsh (186K Tet Mesh)", "scikit-fem Linear Elastic Solver"],
      },
      {
        layer: "Design Feedback Layer",
        components: ["Stress/Strain Maps", "v3_optimized CAD Revision", "TOPO-X5-001 Drawing"],
      },
    ],
    media: {
      primaryImage: "/images/projects/topo-x5-fpv-frame/01-cad-isometric.jpg",
      gallery: [
        {
          url: "/images/projects/topo-x5-fpv-frame/01-cad-isometric.jpg",
          caption: "TOPO-X5 5-inch FPV frame isometric CAD render with 4x orange clip-on blade guards",
          category: "CAD & Mechanical",
        },
        {
          url: "/images/projects/topo-x5-fpv-frame/02-cad-exploded.jpg",
          caption: "Exploded isometric CAD view showing top plate, standoffs, truss braces, and bottom X-frame",
          category: "CAD & Mechanical",
        },
        {
          url: "/images/projects/topo-x5-fpv-frame/03-fusion-fea-stress.jpg",
          caption: "Fusion 360 mapped FEA stress contours: LC3 150N Crash (M2) vs. LC1 60N Thrust",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/topo-x5-fpv-frame/04-gmsh-scikit-fem-stress-strain.png",
          caption: "Gmsh + scikit-fem 3D tetrahedral FEA (186K elements): Ideal Flight vs. 150 N Oblique Crash",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/topo-x5-fpv-frame/05-sandwich-crash-profile.jpg",
          caption: "TOPO-X5 v3_optimized sandwich side-profile Von Mises stress distribution under 150 N M2 crash impact",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/topo-x5-fpv-frame/06-blade-guard-rim-impact-fea.jpg",
          caption: "4x clip-on blade guards structural hover (60 N + 5G) vs. 100 N M2 rim-strike FEA comparison",
          category: "Testing & Results",
        },
        {
          url: "/images/projects/topo-x5-fpv-frame/07-engineering-drawing.jpg",
          caption: "2D multi-view technical assembly drawing (TOPO-X5-001, Scale 1:1) with PA-CF & Al 7075-T6 BOM",
          category: "CAD & Mechanical",
        },
      ],
    },
  },
];

export const archiveRepos: ArchiveRepoItem[] = [];
