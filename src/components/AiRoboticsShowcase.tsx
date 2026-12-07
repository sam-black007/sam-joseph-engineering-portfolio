"use client";

import type { ProjectItem } from "@/data/types";
import { TechnicalTabs, type TechnicalTabItem } from "./TechnicalTabs";
import { ProjectCard } from "./ProjectCard";

interface AiRoboticsShowcaseProps {
  projects: ProjectItem[];
}

export function AiRoboticsShowcase({ projects }: AiRoboticsShowcaseProps) {
  const roboticsProjects = projects.filter((p) =>
    p.categories.some((c) => c === "Robotics" || c === "Assistive Technology"),
  );
  const uavProjects = projects.filter((p) =>
    p.categories.includes("UAV Engineering"),
  );
  const aiEmbeddedProjects = projects.filter((p) =>
    p.categories.some((c) => c === "AI/ML" || c === "Embedded Systems"),
  );

  const tabs: TechnicalTabItem[] = [
    { id: "all", label: "All Systems", count: projects.length },
    { id: "robotics", label: "Robotics & HMI", count: roboticsProjects.length },
    { id: "uav", label: "UAV & Aerospace", count: uavProjects.length },
    {
      id: "ai-embedded",
      label: "AI / Vision & Embedded",
      count: aiEmbeddedProjects.length,
    },
  ];

  const getFiltered = (activeTabId: string): ProjectItem[] => {
    switch (activeTabId) {
      case "robotics":
        return roboticsProjects;
      case "uav":
        return uavProjects;
      case "ai-embedded":
        return aiEmbeddedProjects;
      default:
        return projects;
    }
  };

  return (
    <TechnicalTabs tabs={tabs} defaultTabId="all" ariaLabel="Filter AI and Robotics systems">
      {(activeTabId) => {
        const list = getFiltered(activeTabId);
        return (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        );
      }}
    </TechnicalTabs>
  );
}
