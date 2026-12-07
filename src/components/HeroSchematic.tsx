export function HeroSchematic() {
  return (
    <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
        <span className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#0F766E]">
          SYS // HARDWARE-TO-AI ARCHITECTURE
        </span>
        <span className="font-mono-tech text-[11px] text-[#64748B]">
          REV 2.4
        </span>
      </div>

      <svg
        viewBox="0 0 560 400"
        className="h-auto w-full"
        role="img"
        aria-labelledby="hero-schematic-title hero-schematic-desc"
      >
        <title id="hero-schematic-title">
          Hardware-to-AI Systems Stack Architecture
        </title>
        <desc id="hero-schematic-desc">
          Four-layer technical schematic connecting Mechanical CAD and Physical
          Prototyping, Embedded Control and Telemetry, Edge Compute and Vision,
          and Autonomous AI Decision Systems.
        </desc>

        {/* Subtle Grid */}
        <defs>
          <pattern
            id="labGrid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#F1F5F9"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="560" height="400" fill="url(#labGrid)" rx="4" />

        {/* Vertical Bus Lines */}
        <line
          x1="140"
          y1="78"
          x2="140"
          y2="340"
          stroke="#CBD5E1"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <line
          x1="280"
          y1="78"
          x2="280"
          y2="340"
          stroke="#0F766E"
          strokeWidth="1.5"
        />
        <line
          x1="420"
          y1="78"
          x2="420"
          y2="340"
          stroke="#CBD5E1"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Layer 4: AI / Autonomy */}
        <g transform="translate(24, 22)">
          <rect
            width="512"
            height="68"
            rx="4"
            fill="#0B1F3A"
            stroke="#0B1F3A"
            strokeWidth="1.5"
          />
          <text
            x="16"
            y="24"
            fill="#5EEAD4"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="600"
          >
            L4 // AI &amp; AUTONOMOUS DECISION
          </text>
          <text
            x="16"
            y="47"
            fill="#FFFFFF"
            fontSize="13"
            fontFamily="sans-serif"
            fontWeight="600"
          >
            Computer Vision · ML Inference · Telemetry Scoring
          </text>
          <rect
            x="388"
            y="18"
            width="108"
            height="32"
            rx="3"
            fill="#132D52"
            stroke="#0F766E"
            strokeWidth="1"
          />
          <text
            x="442"
            y="38"
            textAnchor="middle"
            fill="#F0FDFA"
            fontSize="10"
            fontFamily="monospace"
          >
            PY / ONNX / LLM
          </text>
        </g>

        {/* Connector 4->3 */}
        <polygon points="280,104 275,94 285,94" fill="#0F766E" />

        {/* Layer 3: Edge Compute & Firmware */}
        <g transform="translate(24, 108)">
          <rect
            width="512"
            height="68"
            rx="4"
            fill="#F0FDFA"
            stroke="#0F766E"
            strokeWidth="1.5"
          />
          <text
            x="16"
            y="24"
            fill="#115E59"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="600"
          >
            L3 // EDGE COMPUTE &amp; REAL-TIME BUS
          </text>
          <text
            x="16"
            y="47"
            fill="#0B1F3A"
            fontSize="13"
            fontFamily="sans-serif"
            fontWeight="600"
          >
            Jetson / Raspberry Pi · MAVLink · Sensor Fusion
          </text>
          <rect
            x="388"
            y="18"
            width="108"
            height="32"
            rx="3"
            fill="#FFFFFF"
            stroke="#0F766E"
            strokeWidth="1"
          />
          <text
            x="442"
            y="38"
            textAnchor="middle"
            fill="#0F766E"
            fontSize="10"
            fontFamily="monospace"
          >
            UART / I2C / SPI
          </text>
        </g>

        {/* Connector 3->2 */}
        <polygon points="280,190 275,180 285,180" fill="#0F766E" />

        {/* Layer 2: Embedded & Actuation */}
        <g transform="translate(24, 194)">
          <rect
            width="512"
            height="68"
            rx="4"
            fill="#FFFFFF"
            stroke="#0B1F3A"
            strokeWidth="1.5"
          />
          <text
            x="16"
            y="24"
            fill="#0F766E"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="600"
          >
            L2 // EMBEDDED CONTROL &amp; AVIONICS
          </text>
          <text
            x="16"
            y="47"
            fill="#0F172A"
            fontSize="13"
            fontFamily="sans-serif"
            fontWeight="600"
          >
            ESP32 / Arduino / Flight Controllers · ESC &amp; Servo Loops
          </text>
          <rect
            x="388"
            y="18"
            width="108"
            height="32"
            rx="3"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="1"
          />
          <text
            x="442"
            y="38"
            textAnchor="middle"
            fill="#0B1F3A"
            fontSize="10"
            fontFamily="monospace"
          >
            PWM / IMU / EMG
          </text>
        </g>

        {/* Connector 2->1 */}
        <polygon points="280,276 275,266 285,266" fill="#0F766E" />

        {/* Layer 1: Mechanical & Manufacturing */}
        <g transform="translate(24, 280)">
          <rect
            width="512"
            height="72"
            rx="4"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <text
            x="16"
            y="24"
            fill="#475569"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="600"
          >
            L1 // PHYSICAL REALIZATION &amp; CAD
          </text>
          <text
            x="16"
            y="47"
            fill="#0B1F3A"
            fontSize="13"
            fontFamily="sans-serif"
            fontWeight="600"
          >
            SolidWorks / Fusion 360 · 3D Printing · CNC · Composites
          </text>
          <rect
            x="388"
            y="20"
            width="108"
            height="32"
            rx="3"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1"
          />
          <text
            x="442"
            y="40"
            textAnchor="middle"
            fill="#475569"
            fontSize="10"
            fontFamily="monospace"
          >
            FDM / SLA / CFRP
          </text>
        </g>

        {/* Footer Telemetry */}
        <text
          x="24"
          y="382"
          fill="#64748B"
          fontSize="10"
          fontFamily="monospace"
        >
          CLOSED-LOOP INTEGRATION // CONCEPT TO FABRICATED HARDWARE
        </text>
      </svg>
    </div>
  );
}
