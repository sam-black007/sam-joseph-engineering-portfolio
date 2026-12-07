import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink, FileText, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { withBasePath } from "@/lib/assetPath";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "Engineering CV of Sam Joseph Thimothy — B.E. CSE (AI & Robotics) undergraduate specializing in UAV engineering, mechanical CAD, embedded systems, and applied AI.",
};

const CV_PDF_PATH = "/cv/Sam-Joseph-Engineering-CV.pdf";

export default function CvPage() {
  const pdfUrl = withBasePath(CV_PDF_PATH);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 border-b border-[#E2E8F0] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          index="CURRICULUM VITAE // ENGINEERING CV"
          title="Sam Joseph Thimothy — Engineering CV"
          subtitle="B.E. Computer Science, Artificial Intelligence & Robotics (2024–2028) · UAV engineering, mechanical CAD, manufacturing, embedded systems, and applied AI."
        />

        <div className="flex flex-wrap gap-3">
          <a
            href={pdfUrl}
            download="Sam-Joseph-Engineering-CV.pdf"
            className="inline-flex items-center gap-2 rounded border border-[#0B1F3A] bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#132D52]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded border border-[#0F766E] bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#115E59]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>Open PDF in New Tab</span>
          </a>
        </div>
      </div>

      {/* Embedded PDF Document Viewer */}
      <section aria-label="Embedded CV PDF viewer" className="mt-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-t border border-b-0 border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold text-[#0B1F3A]">
            <FileText className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            <span>Sam-Joseph-Engineering-CV.pdf</span>
          </div>
          <span className="font-mono-tech text-[11px] text-[#64748B]">
            OFFICIAL 1-PAGE ENGINEERING RESUME
          </span>
        </div>

        <div className="overflow-hidden rounded-b border border-[#CBD5E1] bg-[#FFFFFF]">
          <object
            data={pdfUrl}
            type="application/pdf"
            aria-label="Sam Joseph Engineering CV PDF"
            className="h-[760px] w-full"
          >
            <iframe
              src={pdfUrl}
              title="Sam Joseph Engineering CV PDF"
              className="h-[760px] w-full border-0"
            />
          </object>
          <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs text-[#475569] sm:hidden">
            On mobile browsers where inline PDF preview is restricted, use{" "}
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0F766E] underline"
            >
              Open PDF in New Tab
            </a>{" "}
            or read the structured CV below.
          </div>
        </div>
      </section>

      {/* Accessible Structured CV Transcript */}
      <section aria-label="Structured CV summary" className="mt-12 space-y-8">
        <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-[#E2E8F0] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B1F3A]">
                SAM JOSEPH
              </h2>
              <p className="mt-1 font-mono-tech text-xs text-[#0F766E]">
                SAM JOSEPH | ENGINEERING CV
              </p>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#475569]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                Chennai, Tamil Nadu, India
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                +91 80562 73107
              </span>
              <a
                href="mailto:samjosephwb@gmail.com"
                className="inline-flex items-center gap-1.5 text-[#0B1F3A] hover:text-[#0F766E]"
              >
                <Mail className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                samjosephwb@gmail.com
              </a>
            </div>
          </div>

          <div className="mt-6 space-y-7 text-sm text-[#475569]">
            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                Profile
              </h3>
              <p className="mt-2 leading-relaxed">
                Computer Science, Artificial Intelligence and Robotics undergraduate with
                practical experience in UAV engineering, mechanical CAD, manufacturing,
                embedded systems and prototype development. Experienced in
                design-to-fabrication workflows, component assembly, hardware integration
                and functional testing, complemented by project work in machine learning
                and computer vision.
              </p>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                Education
              </h3>
              <p className="mt-2 font-medium text-[#0B1F3A]">
                Sathyabama Institute of Science &amp; Technology, Chennai
              </p>
              <p className="text-xs text-[#475569]">
                B.E. Computer Science, Artificial Intelligence &amp; Robotics · 2024–2028 · CGPA: 7.36/10
              </p>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                Professional Experience &amp; Internship Projects
              </h3>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <p className="font-heading text-sm font-semibold text-[#0B1F3A]">
                    Edu-versity · Machine Learning Intern
                  </p>
                  <p className="font-mono-tech text-[11px] text-[#64748B]">Jan–Mar 2026</p>
                  <ul className="mt-2 space-y-1 text-xs leading-relaxed">
                    <li>• Predictive Maintenance: equipment-data preparation, preprocessing and model evaluation.</li>
                    <li>• Industrial Defect Detection: image-data preparation and computer-vision model evaluation.</li>
                  </ul>
                </div>

                <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <p className="font-heading text-sm font-semibold text-[#0B1F3A]">
                    Symbionic Pvt. Ltd. · CAD Designing &amp; R&amp;D Intern
                  </p>
                  <p className="font-mono-tech text-[11px] text-[#64748B]">May–Jul 2026</p>
                  <ul className="mt-2 space-y-1 text-xs leading-relaxed">
                    <li>• Created and refined mechanical CAD components and assemblies for fit and manufacturability.</li>
                    <li>• Supported technical research, prototype development, engineering validation and iterative testing.</li>
                  </ul>
                </div>

                <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <p className="font-heading text-sm font-semibold text-[#0B1F3A]">
                    Skylume Visions · UAV Engineering &amp; Manufacturing Intern
                  </p>
                  <p className="font-mono-tech text-[11px] text-[#64748B]">Aug–Oct 2026</p>
                  <ul className="mt-2 space-y-1 text-xs leading-relaxed">
                    <li>• Cargo-Transport Quadrotor: SolidWorks/Fusion 360 mechanical components, fabrication prep, assembly &amp; integration checks.</li>
                    <li>• LiDAR-Integrated Multirotor: UAV project activity and hardware-integration work.</li>
                    <li>• Manufacturing exposure: FDM printing, CNC milling/routing, VMC, CO₂ laser cutting and 3D scanning.</li>
                  </ul>
                </div>

                <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <p className="font-heading text-sm font-semibold text-[#0B1F3A]">
                    RoboHatch · Product Design, Additive Mfg &amp; Embedded/IoT Intern
                  </p>
                  <p className="font-mono-tech text-[11px] text-[#64748B]">Sep 2026–Present</p>
                  <ul className="mt-2 space-y-1 text-xs leading-relaxed">
                    <li>• CAD-based component preparation, additive-manufacturing workflows, mechanical assembly and fit checks.</li>
                    <li>• Seed-Dropping Dispenser (Telangana Govt. project): controller/peripheral integration and firmware debugging.</li>
                    <li>• Smart Dustbin: dry/wet waste-segregation prototype with embedded/IoT integration.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                  Technical Skills
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed">
                  <li>
                    <strong className="text-[#0B1F3A]">AI / Software:</strong> Python, OpenCV, YOLO, TensorFlow, scikit-learn, data preprocessing and model evaluation.
                  </li>
                  <li>
                    <strong className="text-[#0B1F3A]">Embedded / Hardware:</strong> ESP32, Arduino, Raspberry Pi, sensors, IMU/MPU6050, motor drivers, embedded C/C++, GPIO, PWM, ADC.
                  </li>
                  <li>
                    <strong className="text-[#0B1F3A]">Interfaces / Robotics:</strong> UART, I²C, SPI, ESP-NOW, sensor/actuator interfacing, servo/DC motor control, ROS/MoveIt exposure.
                  </li>
                  <li>
                    <strong className="text-[#0B1F3A]">CAD / Manufacturing:</strong> SolidWorks, Fusion 360, mechanical CAD, FDM 3D printing, CNC milling/routing, VMC, CO₂ laser cutting and 3D scanning.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                  Achievements, Training &amp; Languages
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed">
                  <li>
                    <strong className="text-[#0B1F3A]">Achievements:</strong> Technathon 2025 – Top 4; Smart India Hackathon 2025 – Nominated for Finals / second-round selection; AICTE IDEA Lab, Sathyabama workshop support.
                  </li>
                  <li>
                    <strong className="text-[#0B1F3A]">Training:</strong> Cloud Computing with AI (Unstop); Simulink Fundamentals &amp; Image Processing Onramp (MathWorks); Python for Data Science (Reliance Foundation); Python Basics &amp; Go Programming (HackerRank); ROBO AI industrial training; Microsoft Power BI.
                  </li>
                  <li>
                    <strong className="text-[#0B1F3A]">Languages:</strong> Tamil, English, French, and Hindi.
                  </li>
                </ul>
                <div className="mt-4">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#0F766E] hover:underline"
                  >
                    Explore full project dossiers →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
