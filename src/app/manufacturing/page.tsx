import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, Eye, Layers, UserCheck, Wrench } from "lucide-react";
import { manufacturingOverview, manufacturingStages } from "@/data/manufacturing";
import { DomainBadge } from "@/components/DomainBadge";
import {
  MediaLightboxViewer,
  type MediaLightboxItem,
} from "@/components/MediaLightboxViewer";
import { withBasePath } from "@/lib/assetPath";

export const metadata: Metadata = {
  title: "Engineering, Manufacturing & Prototyping",
  description:
    "Structured manufacturing and prototyping capabilities spanning CAD, FDM additive manufacturing, assisted CNC/VMC machining exposure, mechatronic assembly, and hardware validation.",
};

const HARDWARE_GALLERY_ITEMS: MediaLightboxItem[] = [
  {
    url: "/images/manufacturing/vmc_cnc_machining_operation.jpg",
    caption:
      "VMC / CNC Machining Operation — Handheld controller setup and ArtCAM toolpath machining on plate stock with safety PPE",
    category: "Prototype",
  },
  {
    url: "/images/manufacturing/fdm_post_processing_3d_printing.jpg",
    caption:
      "3D Printing Post-Processing — Hands-on part finishing, cleaning, and surface preparation with safety PPE",
    category: "Prototype",
  },
  {
    url: "/images/projects/arator-rover/complete-project.jpg",
    caption:
      "ARATOR 6WD Rover — Complete fabricated chassis, plow, and rotary auger assembly",
    category: "Prototype",
  },
  {
    url: "/images/projects/arator-rover/3motor.png",
    caption: "ARATOR — High-current motor driver and drivetrain wiring layout",
    category: "Circuit & Wiring",
  },
  {
    url: "/images/projects/intent-assistive-wheelchair/hardware-1.jpeg",
    caption:
      "INTENT — Physical wheelchair prototype with ultrasonic & ESP32 sensor rig",
    category: "Prototype",
  },
  {
    url: "/images/projects/intent-assistive-wheelchair/hardware-2.jpeg",
    caption:
      "INTENT — Motor driver, E-stop, and embedded power distribution harness",
    category: "Circuit & Wiring",
  },
  {
    url: "/images/projects/intent-assistive-wheelchair/wiring.svg",
    caption:
      "INTENT — Dual-MCU UART and hardware safety E-stop wiring schematic",
    category: "Circuit & Wiring",
  },
  {
    url: "/images/projects/synterra-precision-ag/esp32_hardware_setup.jpg",
    caption:
      "SYNTERRA — ESP32 field telemetry node, relay, and moisture sensor bench setup",
    category: "Prototype",
  },
  {
    url: "/images/projects/synterra-precision-ag/hardware_schematic_2d.png",
    caption:
      "SYNTERRA — 2D hardware schematic for sensor and irrigation relay integration",
    category: "Circuit & Wiring",
  },
  {
    url: "/images/projects/helios-motion-solar-tracker/hardware.jpg",
    caption:
      "HELIOS MOTION — Dual-axis solar tracker mechanical frame and LDR sensor mount",
    category: "Prototype",
  },
  {
    url: "/images/projects/helios-motion-solar-tracker/circuit_schematic.png",
    caption:
      "HELIOS MOTION — Dual-MCU UART, L298N, and servo actuation schematic",
    category: "Circuit & Wiring",
  },
  {
    url: "/images/projects/prometheus-arm/robot_model_preview.png",
    caption:
      "PROMETHEUS — 6-DOF manipulator URDF/Xacro kinematic model preview",
    category: "CAD & Mechanical",
  },
  {
    url: "/images/projects/prometheus-arm/kinematic_chain.png",
    caption: "PROMETHEUS — Articulated link & joint kinematic chain diagram",
    category: "CAD & Mechanical",
  },
  {
    url: "/images/projects/rex-quadruped-robot/walking.gif",
    caption:
      "REX — 12-DOF 3D-printed STL v2.2 quadruped walking gait test",
    category: "Prototype",
  },
  {
    url: "/images/projects/rex-quadruped-robot/walking-2.gif",
    caption:
      "REX — Servo articulation and leg linkage locomotion verification",
    category: "Testing & Results",
  },
  {
    url: "/images/linkedin/uav_800kmh_cad.jpg",
    caption:
      "High-Speed UAV (800 km/h) — 920 mm airframe CAD, CFD & structural FEA overview",
    category: "CAD & Mechanical",
  },
  {
    url: "/images/linkedin/uav_800kmh_cfd_pressure.jpg",
    caption:
      "High-Speed UAV — SimScale 3D surface & midplane pressure at Mach 0.653 (142 kPa stagnation)",
    category: "Testing & Results",
  },
  {
    url: "/images/linkedin/uav_800kmh_streamlines.jpg",
    caption:
      "High-Speed UAV — SimScale high-subsonic flow streamlines (Mach 0.74–0.85)",
    category: "Testing & Results",
  },
  {
    url: "/images/linkedin/quadcopter_fusion360_cad.jpg",
    caption:
      "Quadcopter Airframe — Fusion 360 parametric CAD model with propeller guards",
    category: "CAD & Mechanical",
  },
  {
    url: "/images/linkedin/quadcopter_fea_study.jpg",
    caption:
      "Quadcopter Frame — 186,000-element 3D structural FEA under flight & crash load cases",
    category: "CAD & Mechanical",
  },
  {
    url: "/images/linkedin/rex_threx_validation.jpg",
    caption:
      "REX Quadruped — Post-hackathon 3D-printed mechanical stress & stability testing",
    category: "Testing & Results",
  },
  {
    url: "/images/linkedin/arator_v1_side.jpg",
    caption:
      "ARATOR V1 — 6-wheel 3D-printed chassis, multi-DOF arm, and rotary auger drill",
    category: "Prototype",
  },
  {
    url: "/images/linkedin/smart_dustbin_sih.jpg",
    caption:
      "AI/ML Smart Dustbin (SIH) — Raspberry Pi, ESP32 & ML waste-sorting hardware prototype",
    category: "Prototype",
  },
  {
    url: "/images/linkedin/ros2_gazebo_lidar.jpg",
    caption:
      "ROS 2 Gazebo — Mobile robot keyboard teleoperation and real-time LiDAR scan simulation",
    category: "Testing & Results",
  },
  {
    url: "/images/manufacturing/simscale_quadcopter_downwash_cfd.jpeg",
    caption:
      "SimScale CFD — Quadcopter rotor downwash & ground-effect velocity vector simulation",
    category: "Testing & Results",
  },
  {
    url: "/images/manufacturing/rex_topology_optimized_leg_cad.jpeg",
    caption:
      "REX Quadruped — Topology-optimized leg linkage CAD assembly in Fusion 360",
    category: "CAD & Mechanical",
  },
  {
    url: "/images/projects/topo-x5-fpv-frame/03-fusion-fea-stress.jpg",
    caption:
      "TOPO-X5 FPV Frame — Fusion 360 mapped FEA stress contours (LC3: 150N Crash M2 vs. LC1: 60N Thrust)",
    category: "Testing & Results",
  },
];

const MANUFACTURING_VIDEOS = [
  {
    url: "/videos/manufacturing/co2_laser_cutting_uav_plate.mp4",
    poster: "/images/manufacturing/posters/co2_laser_cutting_uav_plate.jpg",
    tag: "MACHINING // CO2 LASER CUTTING",
    title: "UAV Airframe Base Plate Laser Cutting",
    caption:
      "CO2 laser cutting of UAV airframe base plate profile from sheet stock (Skylume Visions shop-floor exposure).",
  },
  {
    url: "/videos/manufacturing/cnc_vmc_carbon_composite_machining.mp4",
    poster: "/images/manufacturing/posters/cnc_vmc_carbon_composite_machining.jpg",
    tag: "MACHINING // CNC & VMC SPINDLE",
    title: "CNC / VMC Carbon-Composite Pocket Machining",
    caption:
      "High-speed CNC / VMC spindle milling on carbon-composite plate stock (Skylume Visions shop-floor exposure).",
  },
  {
    url: "/videos/manufacturing/industrial_6dof_robot_arm.mp4",
    poster: "/images/manufacturing/posters/industrial_6dof_robot_arm.jpg",
    tag: "ROBOTICS // 6-DOF MANIPULATOR",
    title: "6-DOF Industrial Robotic Arm Operation",
    caption:
      "Hands-on teach-pendant jogging and multi-axis joint motion of a 6-DOF industrial robotic arm.",
  },
  {
    url: "/videos/manufacturing/uav_bench_motor_prop_test.mp4",
    poster: "/images/manufacturing/posters/uav_bench_motor_prop_test.jpg",
    tag: "UAV TESTING // PROPULSION BENCH",
    title: "Carbon-Frame Quadcopter ESC & Motor Spin Check",
    caption:
      "Brushless ESC initialization, propeller orientation check, and benchtop throttle response test.",
  },
  {
    url: "/videos/manufacturing/interceptor_drone_cv_tracker.mp4",
    poster: "/images/manufacturing/posters/interceptor_drone_cv_tracker.jpg",
    tag: "COMPUTER VISION // TARGET TRACKING",
    title: "Real-Time Aerial Target Lock & Trajectory Tracker",
    caption:
      "OpenCV real-time bounding-box lock and trajectory path estimation on dynamic aerial footage.",
  },
  {
    url: "/videos/manufacturing/drone_vs_bird_yolo_detection.mp4",
    poster: "/images/manufacturing/posters/drone_vs_bird_yolo_detection.jpg",
    tag: "COMPUTER VISION // AERIAL DETECTION",
    title: "Real-Time UAV vs. Bird Detection Pipeline",
    caption:
      "Live 13–15 FPS object detection distinguishing multirotor UAVs from birds in sky-background video.",
  },
  {
    url: "/videos/high-speed-uav-cfd.mp4",
    poster: "/images/linkedin/uav_800kmh_cad.jpg",
    tag: "AERODYNAMIC CFD // SIMSCALE VELOCITY",
    title: "920 mm High-Speed UAV Flow Simulation (0–278.3 m/s)",
    caption:
      "SimScale velocity-magnitude CFD animation validating high-subsonic flow over the 920 mm blended UAV airframe.",
  },
  {
    url: "/videos/helios-testing.mp4",
    poster: "/images/projects/helios-motion-solar-tracker/hardware.jpg",
    tag: "EMBEDDED // SOLAR TRACKING",
    title: "HELIOS MOTION Dual-Axis Solar Tracker Bench Test",
    caption:
      "Silent loop preview of dual-axis servo tracking driven by 4-quadrant LDR differential sensing.",
  },
];

const GALLERY_DOSSIER_LINKS: { label: string; scope: string; href: string }[] = [
  {
    label: "TOPO-X5 FPV Frame",
    scope: "Fusion 360 + MCP CAD & 186k-Elem FEA",
    href: "/projects/topo-x5-fpv-frame",
  },
  {
    label: "High-Speed UAV CFD/FEA",
    scope: "800 km/h SimScale CFD & 186k-Elem FEA",
    href: "/projects/high-speed-uav-cfd-fea",
  },
  {
    label: "ARATOR Rover",
    scope: "6WD Chassis, Plow, Auger & 4-DOF Arm",
    href: "/projects/arator-rover",
  },
  {
    label: "INTENT Wheelchair",
    scope: "Assistive Frame, E-Stop & Wiring",
    href: "/projects/intent-assistive-wheelchair",
  },
  {
    label: "SYNTERRA Platform",
    scope: "ESP32 Telemetry & Relay Hardware",
    href: "/projects/synterra-precision-ag",
  },
  {
    label: "HELIOS MOTION",
    scope: "Dual-Axis Tracker & Dual-MCU Rig",
    href: "/projects/helios-motion-solar-tracker",
  },
  {
    label: "PROMETHEUS Arm",
    scope: "6-DOF URDF/Xacro & Kinematic CAD",
    href: "/projects/prometheus-arm",
  },
  {
    label: "REX Quadruped",
    scope: "3D-Printed STL v2.2 & Servo Assembly",
    href: "/projects/rex-quadruped-robot",
  },
];

function isAssistedExposure(exposureLevel: string): boolean {
  return /assisted|observed/i.test(exposureLevel);
}

export default function ManufacturingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E2E8F0] pb-10">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
          REALIZATION // CAD TO FABRICATED HARDWARE
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
          Engineering, Manufacturing &amp; Prototyping
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
          {manufacturingOverview.summary}
        </p>

        {/* Explicit Exposure Distinction Legend */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded border border-[#0F766E]/30 bg-[#F0FDFA] p-4">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#115E59]">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              <span>Personally Operated</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#0F172A]">
              Direct hands-on ownership: parametric CAD (SolidWorks / Fusion
              360), FDM 3D printing, mechanical sub-assembly, wiring harnesses,
              and benchtop validation.
            </p>
          </div>
          <div className="rounded border border-[#B45309]/30 bg-[#FFFBEB] p-4">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#92400E]">
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Assisted / Observed Exposure</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#92400E]">
              Shop-floor internship exposure (Skylume Visions):
              assisted and observed CNC milling/routing, VMC, CO2 laser cutting,
              and 3D scanning—explicitly separated from solo machinist claims.
            </p>
          </div>
        </div>
      </div>

      {/* End-to-End Horizontal Flow Indicator */}
      <div className="mt-10 rounded border border-[#CBD5E1] bg-[#0B1F3A] p-5 text-[#FFFFFF]">
        <div className="flex items-center gap-2 font-mono-tech text-xs text-[#5EEAD4]">
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span>END-TO-END REALIZATION WORKFLOW</span>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {manufacturingStages.map((stage) => (
            <div
              key={stage.code}
              className="rounded border border-[#132D52] bg-[#081426] p-3"
            >
              <span className="font-mono-tech text-[10px] font-semibold text-[#5EEAD4]">
                {stage.code}
              </span>
              <p className="mt-1 font-heading text-xs font-semibold text-[#FFFFFF]">
                {stage.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Manufacturing Domains Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {manufacturingStages.map((stage) => {
          const assisted = isAssistedExposure(stage.exposureLevel);
          return (
            <article
              key={stage.code}
              className="flex flex-col justify-between rounded border border-[#CBD5E1] bg-[#FFFFFF] p-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                  <div className="flex items-center gap-2">
                    <Wrench
                      className="h-4 w-4 text-[#0F766E]"
                      aria-hidden="true"
                    />
                    <span className="font-mono-tech text-xs font-semibold text-[#0F766E]">
                      {stage.code}
                    </span>
                  </div>
                  <DomainBadge
                    label={
                      assisted
                        ? `Assisted / Observed · ${stage.exposureLevel}`
                        : `Personally Operated · ${stage.exposureLevel}`
                    }
                    tone={assisted ? "caution" : "teal"}
                  />
                </div>

                <div>
                  <h2 className="font-heading text-xl font-semibold text-[#0B1F3A]">
                    {stage.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {stage.scope}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Processes &amp; Tooling
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {stage.processesAndTools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono-tech text-xs text-[#0F172A]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Materials &amp; Tolerances
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {stage.materialsAndTolerances}
                  </p>
                </div>
              </div>

              {stage.linkedProjects.length > 0 ? (
                <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                  <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Linked Proof
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {stage.linkedProjects.map((link) => (
                      <Link
                        key={link.href + link.label}
                        href={link.href}
                        className="inline-flex items-center gap-1 rounded border border-[#0F766E]/30 bg-[#F0FDFA] px-2.5 py-1 font-mono-tech text-xs font-medium text-[#115E59] hover:bg-[#0F766E] hover:text-[#FFFFFF]"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      {/* Manufacturing, Machining & Robotics Video Showcase */}
      <section
        aria-labelledby="manufacturing-videos-heading"
        className="mt-16 border-t border-[#E2E8F0] pt-12"
      >
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              <span>VIDEO EVIDENCE // MACHINING, ROBOTICS &amp; TESTING</span>
            </div>
            <h2
              id="manufacturing-videos-heading"
              className="mt-1 font-heading text-2xl font-semibold text-[#0B1F3A]"
            >
              Machine Operation, Prototyping &amp; Validation Videos
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Recorded shop-floor machining exposure (CO₂ laser &amp; CNC/VMC),
              6-DOF industrial robot operation, UAV bench testing, and aerial
              computer-vision validation.
            </p>
          </div>
          <span className="font-mono-tech text-xs text-[#64748B]">
            {MANUFACTURING_VIDEOS.length} RECORDED CLIPS
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MANUFACTURING_VIDEOS.map((vid) => (
            <article
              key={vid.url}
              className="flex flex-col overflow-hidden rounded border border-[#CBD5E1] bg-[#FFFFFF]"
            >
              <div className="border-b border-[#132D52] bg-[#081426] px-3.5 py-2">
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#0D9488]">
                  {vid.tag}
                </span>
              </div>
              <video
                src={withBasePath(vid.url)}
                poster={withBasePath(vid.poster)}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="pointer-events-none aspect-video w-full bg-[#081426] object-contain"
              />
              <div className="flex-1 p-4">
                <h3 className="font-heading text-sm font-semibold text-[#0B1F3A]">
                  {vid.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  {vid.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Dedicated Hardware, Machining & CAD Photo Gallery */}
      <section
        aria-labelledby="hardware-gallery-heading"
        className="mt-16 border-t border-[#E2E8F0] pt-12"
      >
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
              <Camera className="h-4 w-4" aria-hidden="true" />
              <span>VERIFIED ARTIFACTS // PHYSICAL BUILDS &amp; SCHEMATICS</span>
            </div>
            <h2
              id="hardware-gallery-heading"
              className="mt-1 font-heading text-2xl font-semibold text-[#0B1F3A]"
            >
              Hardware, Machining &amp; CAD Photo Gallery
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Filter verified hardware, machining, CAD, and simulation
              photographs by build category.
            </p>
          </div>
          <span className="font-mono-tech text-xs text-[#64748B]">
            {HARDWARE_GALLERY_ITEMS.length} VERIFIED ARTIFACTS
          </span>
        </div>

        <MediaLightboxViewer items={HARDWARE_GALLERY_ITEMS} />

        {/* Project Dossier Links */}
        <div className="mt-8 rounded border border-[#CBD5E1] bg-[#F8FAFC] p-5">
          <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
            OPEN FULL PROJECT DOSSIERS
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_DOSSIER_LINKS.map((dossier) => (
              <Link
                key={dossier.href}
                href={dossier.href}
                className="group flex items-center justify-between rounded border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-3 transition-colors hover:border-[#0F766E]"
              >
                <div className="min-w-0">
                  <p className="font-heading text-sm font-semibold text-[#0B1F3A] group-hover:text-[#0F766E]">
                    {dossier.label}
                  </p>
                  <p className="truncate font-mono-tech text-[11px] text-[#64748B]">
                    {dossier.scope}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#0F766E]" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
