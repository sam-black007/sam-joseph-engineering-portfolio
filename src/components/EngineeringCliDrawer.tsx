"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Terminal, X } from "lucide-react";

interface CliLine {
  id: number;
  type: "cmd" | "out";
  text: string;
}

const INITIAL_LINES: CliLine[] = [
  {
    id: 1,
    type: "out",
    text: "SAM-LAB CLI v2.0 — Type 'help' for commands (Ctrl+` to toggle).",
  },
];

export function EngineeringCliDrawer() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<CliLine[]>(INITIAL_LINES);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const logRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [lines, open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const nextLines: CliLine[] = [
      ...lines,
      { id: Date.now(), type: "cmd", text: `$ ${raw.trim()}` },
    ];

    if (cmd === "clear") {
      setLines(INITIAL_LINES);
      return;
    }

    let reply = "";
    if (cmd === "help") {
      reply =
        "Commands: whoami | projects | skills | cv | contact | open <route> | clear";
    } else if (cmd === "whoami") {
      reply =
        "Sam Joseph Thimothy — B.E. CSE (AI & Robotics), 2024–2028 | CGPA 7.36/10 | Open to 2026–2027 Internships.";
    } else if (cmd === "projects") {
      reply =
        "16 Systems: REX Quadruped, TOPO-X5 FPV (186K FEA), ARATOR 6WD Rover, INTENT Wheelchair, PROMETHEUS 6-DOF Arm, HELIOS Solar Tracker, SYNTERRA...";
    } else if (cmd === "skills") {
      reply =
        "17 Domains: Python, OpenCV, YOLO, ROS 2, ESP32/RPi, SolidWorks, Fusion 360, Gmsh + scikit-fem FEA, SimScale CFD, Next.js/React.";
    } else if (cmd === "cv") {
      reply = "Navigating to /cv...";
      router.push("/cv");
    } else if (cmd === "contact") {
      reply = "Email: samjosephwb@gmail.com | +91 80562 73107 — Opening /contact...";
      router.push("/contact");
    } else if (cmd.startsWith("open ")) {
      const target = cmd.replace(/^open\s+/, "").trim();
      const route = target.startsWith("/") ? target : `/${target}`;
      const validRoutes = [
        "/",
        "/about",
        "/experience",
        "/projects",
        "/ai-robotics",
        "/manufacturing",
        "/skills",
        "/achievements",
        "/cv",
        "/contact",
      ];
      if (validRoutes.includes(route) || route.startsWith("/projects/")) {
        reply = `Navigating to ${route}...`;
        router.push(route);
      } else {
        reply = `Route '${route}' not found. Try: projects, experience, manufacturing, skills, about, cv, contact.`;
      }
    } else {
      reply = `Unknown command '${cmd}'. Type 'help' to list commands.`;
    }

    setLines([...nextLines, { id: Date.now() + 1, type: "out", text: reply }]);
  };

  return (
    <div className="print:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle Engineering CLI Terminal"
        title="Engineering CLI (Ctrl+`)"
        className="fixed bottom-5 left-5 z-40 inline-flex h-11 items-center gap-1.5 rounded-md border border-[#1E3A5F] bg-[#081426] px-3 font-mono-tech text-xs font-semibold text-[#5EEAD4] shadow-lg transition-all duration-200 hover:border-[#0D9488] hover:bg-[#0B1F3A] active:scale-95"
      >
        <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
        <span>CLI</span>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label="Interactive Engineering CLI"
          className="tab-panel-enter fixed bottom-20 left-5 z-50 w-[min(92vw,460px)] overflow-hidden rounded-lg border border-[#1E3A5F] bg-[#081426] text-[#F8FAFC] shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[#1E3A5F] bg-[#0B1F3A] px-3.5 py-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
              SAM-LAB // INTERACTIVE CLI
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close CLI"
              className="rounded p-1 text-[#94A3B8] hover:bg-[#132D52] hover:text-[#FFFFFF]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div ref={logRef} className="max-h-56 space-y-1.5 overflow-y-auto p-3.5 font-mono-tech text-xs">
            {lines.map((line) => (
              <p
                key={line.id}
                className={
                  line.type === "cmd" ? "text-[#F59E0B]" : "text-[#CBD5E1]"
                }
              >
                {line.text}
              </p>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
              setInput("");
            }}
            className="flex items-center gap-2 border-t border-[#1E3A5F] bg-[#06090F] px-3.5 py-2"
          >
            <span className="font-mono-tech text-xs text-[#0D9488]">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="help, whoami, projects, skills, cv..."
              className="w-full bg-transparent font-mono-tech text-xs text-[#FFFFFF] placeholder-[#64748B] focus:outline-none"
            />
          </form>
        </div>
      ) : null}
    </div>
  );
}
