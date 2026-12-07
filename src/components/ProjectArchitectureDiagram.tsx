import { ArrowDown } from "lucide-react";

interface ArchitectureNode {
  layer: string;
  components: string[];
}

interface ProjectArchitectureDiagramProps {
  title: string;
  nodes: ArchitectureNode[];
  diagramNote?: string;
}

export function ProjectArchitectureDiagram({
  title,
  nodes,
  diagramNote,
}: ProjectArchitectureDiagramProps) {
  if (!nodes || nodes.length === 0) {
    return null;
  }

  return (
    <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
        <div>
          <p className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#0F766E]">
            ARCH // SYSTEM LAYER TOPOLOGY
          </p>
          <h3 className="mt-0.5 text-base font-semibold text-[#0B1F3A]">
            {title}
          </h3>
        </div>
        <span className="rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 font-mono-tech text-[11px] text-[#475569]">
          {nodes.length} {nodes.length === 1 ? "LAYER" : "LAYERS"}
        </span>
      </div>

      <div className="space-y-2">
        {nodes.map((node, index) => {
          const isTop = index === 0;
          const isLast = index === nodes.length - 1;
          return (
            <div key={`${node.layer}-${index}`}>
              <div
                className={`rounded border p-4 ${
                  isTop
                    ? "border-[#0B1F3A] bg-[#0B1F3A] text-[#FFFFFF]"
                    : "border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A]"
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded px-2 py-0.5 font-mono-tech text-[11px] font-semibold ${
                        isTop
                          ? "bg-[#132D52] text-[#5EEAD4]"
                          : "border border-[#0F766E]/30 bg-[#F0FDFA] text-[#115E59]"
                      }`}
                    >
                      L{String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-heading text-sm font-semibold ${
                        isTop ? "text-[#FFFFFF]" : "text-[#0B1F3A]"
                      }`}
                    >
                      {node.layer}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {node.components.map((comp) => (
                      <span
                        key={comp}
                        className={`rounded border px-2.5 py-1 font-mono-tech text-xs ${
                          isTop
                            ? "border-[#0F766E] bg-[#132D52] text-[#F0FDFA]"
                            : "border-[#CBD5E1] bg-[#FFFFFF] text-[#0F172A]"
                        }`}
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {!isLast ? (
                <div
                  className="flex items-center justify-center py-1"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-2 text-[#0F766E]">
                    <ArrowDown className="h-4 w-4" />
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {diagramNote ? (
        <p className="mt-4 border-t border-[#E2E8F0] pt-3 font-mono-tech text-xs text-[#64748B]">
          NOTE // {diagramNote}
        </p>
      ) : null}
    </div>
  );
}
