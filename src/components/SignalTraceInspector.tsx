"use client";

import { useState } from "react";
import { Activity, Cpu } from "lucide-react";

interface TraceNode {
  id: string;
  label: string;
  role: string;
  bus: string;
  rail: string;
  detail: string;
}

interface SignalTraceSpec {
  title: string;
  nodes: [TraceNode, TraceNode, TraceNode, TraceNode];
}

const TRACE_SPECS: Record<string, SignalTraceSpec> = {
  "intent-assistive-wheelchair": {
    title: "INTENT // Dual-ESP32 ESP-NOW & Safety Interlock Trace",
    nodes: [
      {
        id: "sensor",
        label: "MPU6050 6-Axis IMU",
        role: "Wearable Gesture Input",
        bus: "I2C (400 kHz)",
        rail: "3.3V Regulated",
        detail: "Samples head/hand tilt pitch & roll vectors into normalized drive commands.",
      },
      {
        id: "tx",
        label: "ESP32 Transmitter (TX)",
        role: "Packet Encoder",
        bus: "ESP-NOW (20 Hz)",
        rail: "3.3V / 5V USB-LiPo",
        detail: "Broadcasts peer-to-peer MAC-addressed control frames every 50 ms without router dependency.",
      },
      {
        id: "rx",
        label: "ESP32 Receiver + Ultrasonic",
        role: "Watchdog & SoftAP Host",
        bus: "500/700 ms Watchdog",
        rail: "5V Logic Rail",
        detail: "Triggers warning at 500 ms RF loss, full motor cut at 700 ms, and overrides on ultrasonic obstacle detection.",
      },
      {
        id: "drive",
        label: "L298N + HW E-Stop",
        role: "Differential Motor Stage",
        bus: "PWM + Dir + E-Stop",
        rail: "12V Traction Bus",
        detail: "Physical emergency stop switch directly interrupts motor enable/power independent of firmware.",
      },
    ],
  },
  "arator-rover": {
    title: "ARATOR // 6WD High-Current Traction & 4-DOF Arm Trace",
    nodes: [
      {
        id: "mcu",
        label: "Arduino Mega 2560",
        role: "Central Motion Controller",
        bus: "5V Digital / PWM",
        rail: "5V Isolated Logic",
        detail: "Coordinates 6WD differential steering, rotary auger engagement, and 4-DOF arm playback.",
      },
      {
        id: "drive",
        label: "2x BTS7960 (43A)",
        role: "6WD Skid-Steer H-Bridges",
        bus: "Hardware PWM (LPWM/RPWM)",
        rail: "12V High-Current Bus",
        detail: "Isolated high-current drivers handle soil-plowing traction spikes without resetting the Mega.",
      },
      {
        id: "arm",
        label: "4-DOF SG90 Planting Arm",
        role: "Sapling Placement",
        bus: "50 Hz Servo PWM",
        rail: "5V Regulated Buck",
        detail: "Executes EEPROM-recorded joint trajectories for repeatable planting depth and angle.",
      },
      {
        id: "tooling",
        label: "Plow & Rotary Auger",
        role: "Soil Preparation",
        bus: "Relay / Driver Channel",
        rail: "12V Actuator Bus",
        detail: "Opens soil furrow and bores planting holes prior to sapling drop.",
      },
    ],
  },
  "helios-motion-solar-tracker": {
    title: "HELIOS // Dual-MCU Solar Tracking & UART Telemetry Trace",
    nodes: [
      {
        id: "ldr",
        label: "4x LDR + DHT11/BMP280",
        role: "Irradiance & Ambient Array",
        bus: "Analog ADC + Digital",
        rail: "5V Sensor Bus",
        detail: "Quadrant LDR voltage dividers measure azimuth/elevation light differential with hysteresis deadband.",
      },
      {
        id: "uno",
        label: "Arduino UNO R3",
        role: "Deterministic Tracker MCU",
        bus: "50 Hz Servo PWM + UART",
        rail: "5V Logic Rail",
        detail: "Runs real-time quadrant differential tracking and state machine (Auto / Manual / Night-Return).",
      },
      {
        id: "esp",
        label: "ESP32 Wi-Fi Telemetry",
        role: "AsyncWebServer + WebSocket",
        bus: "Structured UART",
        rail: "3.3V Logic (Level-Shifted)",
        detail: "Decouples Wi-Fi dashboard serving from real-time servo control over structured UART frames.",
      },
      {
        id: "ui",
        label: "Web Control Console",
        role: "Live Telemetry & Override",
        bus: "HTTP / WebSockets",
        rail: "Client Browser",
        detail: "Displays LDR quadrant balance, panel angles, ambient temp/pressure, and manual override.",
      },
    ],
  },
};

export function SignalTraceInspector({ slug }: { slug: string }) {
  const spec = TRACE_SPECS[slug];
  const [activeId, setActiveId] = useState<string>(spec?.nodes[0]?.id ?? "");

  if (!spec) return null;

  const activeNode =
    spec.nodes.find((n) => n.id === activeId) ?? spec.nodes[0];

  return (
    <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
        <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
          <Activity className="h-4 w-4" aria-hidden="true" />
          <span>{spec.title}</span>
        </div>
        <span className="font-mono-tech text-[10px] text-[#64748B]">
          HOVER OR CLICK NODE TO TRACE BUS
        </span>
      </div>

      {/* Interactive 4-Node SVG + HTML Signal Topology */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {spec.nodes.map((node, idx) => {
          const active = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              onMouseEnter={() => setActiveId(node.id)}
              onFocus={() => setActiveId(node.id)}
              onClick={() => setActiveId(node.id)}
              aria-pressed={active}
              className={`flex flex-col justify-between rounded border p-3.5 text-left transition-colors duration-150 motion-reduce:transition-none ${
                active
                  ? "border-[#0F766E] bg-[#0B1F3A] text-[#FFFFFF]"
                  : "border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A] hover:border-[#0F766E]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`font-mono-tech text-[10px] font-semibold ${
                      active ? "text-[#5EEAD4]" : "text-[#0F766E]"
                    }`}
                  >
                    NODE 0{idx + 1}
                  </span>
                  <Cpu
                    className={`h-3.5 w-3.5 ${
                      active ? "text-[#5EEAD4]" : "text-[#64748B]"
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p
                  className={`mt-1.5 font-heading text-sm font-semibold ${
                    active ? "text-[#FFFFFF]" : "text-[#0B1F3A]"
                  }`}
                >
                  {node.label}
                </p>
                <p
                  className={`mt-0.5 text-xs ${
                    active ? "text-[#CBD5E1]" : "text-[#475569]"
                  }`}
                >
                  {node.role}
                </p>
              </div>

              <div
                className={`mt-3 border-t pt-2 font-mono-tech text-[10px] ${
                  active
                    ? "border-[#132D52] text-[#5EEAD4]"
                    : "border-[#E2E8F0] text-[#64748B]"
                }`}
              >
                {node.bus}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Node Telemetry Readout */}
      <div className="mt-4 grid gap-3 rounded border border-[#0F766E]/30 bg-[#F0FDFA] p-4 sm:grid-cols-12">
        <div className="sm:col-span-4">
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#115E59]">
            BUS PROTOCOL &amp; RAIL
          </p>
          <p className="mt-1 font-mono-tech text-xs font-semibold text-[#0B1F3A]">
            {activeNode.bus} · {activeNode.rail}
          </p>
        </div>
        <div className="sm:col-span-8">
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#115E59]">
            SIGNAL BEHAVIOR
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#0F172A]">
            {activeNode.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
