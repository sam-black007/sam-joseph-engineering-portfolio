export interface GitHubRepoSummary {
  name: string;
  url: string;
  description: string;
  primaryLanguage: string;
  updatedAt: string;
}

/**
 * Verified public repository baseline from GitHub (`sam-black007`),
 * used as an instant, zero-failure fallback when GitHub API rate-limits or is offline.
 */
export const GITHUB_REPO_FALLBACK: Record<string, GitHubRepoSummary> = {
  "rex-robo_dog": {
    name: "rex-robo_dog",
    url: "https://github.com/sam-black007/rex-robo_dog",
    description:
      "REX - a 12-DOF quadruped robot dog. ROS2 Humble in Docker on a Raspberry Pi 4/5 (upgraded from Pi 3, migrated from ROS1). Joint hardware & software project.",
    primaryLanguage: "Python",
    updatedAt: "2026-11-18T12:39:33Z",
  },
  "arator-rover": {
    name: "arator-rover",
    url: "https://github.com/sam-black007/arator-rover",
    description:
      "ARATOR ROVER — agricultural ploughing + mobile robotics. Soil plow, earth hogger auger, and 4-DOF sapling arm (Arduino Mega 2560).",
    primaryLanguage: "C++",
    updatedAt: "2026-11-07T03:35:45Z",
  },
  INTENT: {
    name: "INTENT",
    url: "https://github.com/sam-black007/INTENT",
    description:
      "Human–Machine Interface for Mobility: Turning robotics concepts into practical assistive technology.",
    primaryLanguage: "C++",
    updatedAt: "2026-11-03T14:17:31Z",
  },
  SYNTERRA: {
    name: "SYNTERRA",
    url: "https://github.com/sam-black007/SYNTERRA",
    description:
      "Agricultural Intelligence, Plant Diagnostics & Autonomous Monitoring — Engineering Intelligence for a Growing World.",
    primaryLanguage: "Python",
    updatedAt: "2026-11-05T04:57:21Z",
  },
  "helios-motion": {
    name: "helios-motion",
    url: "https://github.com/sam-black007/helios-motion",
    description:
      "HELIOS MOTION — Intelligent Dual-Axis Solar Tracking System with ESP32 web dashboard and Arduino motor controller.",
    primaryLanguage: "C++",
    updatedAt: "2026-11-03T15:10:16Z",
  },
  "prometheus-arm": {
    name: "prometheus-arm",
    url: "https://github.com/sam-black007/prometheus-arm",
    description:
      "PROMETHEUS ARM — 6-DOF Industrial Robotic Manipulator (ROS 1 Noetic Hardening Baseline). MoveIt planning, analytical IKFast, and active safety interlocks.",
    primaryLanguage: "C++",
    updatedAt: "2026-11-03T15:21:15Z",
  },
  "diabetes-prediction": {
    name: "diabetes-prediction",
    url: "https://github.com/sam-black007/diabetes-prediction",
    description:
      "Clinical Risk Intelligence — Multi-model ensemble, Platt calibration, SHAP explainability, and FHIR/CDA screening-support pipeline.",
    primaryLanguage: "Python",
    updatedAt: "2026-11-13T10:20:32Z",
  },
  studyquality_metrics: {
    name: "studyquality_metrics",
    url: "https://github.com/sam-black007/studyquality_metrics",
    description:
      "AI Study Focus & Screen Activity Analyzer — OpenCV, MediaPipe, and MobileNetV2 attention & screen-content scoring.",
    primaryLanguage: "Python",
    updatedAt: "2026-03-16T02:04:22Z",
  },
  "Jet-Engine-Failure-Predictor": {
    name: "Jet-Engine-Failure-Predictor",
    url: "https://github.com/sam-black007/Jet-Engine-Failure-Predictor",
    description:
      "AI-powered turbofan engine Remaining Useful Life prediction and predictive maintenance using NASA C-MAPSS.",
    primaryLanguage: "HTML",
    updatedAt: "2026-11-21T17:37:11Z",
  },
  "careerbridge-ai": {
    name: "careerbridge-ai",
    url: "https://github.com/sam-black007/careerbridge-ai",
    description:
      "CareerBridge AI — AI-Powered Campus Placement & Career Intelligence Platform (MERN + Gemini).",
    primaryLanguage: "JavaScript",
    updatedAt: "2026-12-03T08:53:55Z",
  },
};

export function extractRepoName(repoUrl: string): string | null {
  if (!repoUrl) return null;
  const match = repoUrl.match(/github\.com\/[^/]+\/([^/?#]+)/i);
  return match ? match[1] : null;
}

export function formatGitHubDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
