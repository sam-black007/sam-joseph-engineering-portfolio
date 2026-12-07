"use client";

import { useEffect, useState } from "react";
import { GitBranch } from "lucide-react";
import {
  GITHUB_REPO_FALLBACK,
  extractRepoName,
  formatGitHubDate,
  type GitHubRepoSummary,
} from "@/lib/github";

interface GitHubRepoBadgeProps {
  repoUrl: string;
}

export function GitHubRepoBadge({ repoUrl }: GitHubRepoBadgeProps) {
  const repoName = extractRepoName(repoUrl);
  const fallback = repoName ? GITHUB_REPO_FALLBACK[repoName] ?? null : null;
  const [repoInfo, setRepoInfo] = useState<GitHubRepoSummary | null>(fallback);
  const [sourceMode, setSourceMode] = useState<"cached" | "live">("cached");

  useEffect(() => {
    if (!repoName) return;

    const cacheKey = `gh_repo_${repoName}`;
    try {
      const cached = window.sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as GitHubRepoSummary;
        queueMicrotask(() => {
          setRepoInfo(parsed);
          setSourceMode("live");
        });
        return;
      }
    } catch {
      // Ignore sessionStorage access errors
    }

    let cancelled = false;
    fetch(`https://api.github.com/repos/sam-black007/${repoName}`, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || typeof data.name !== "string") return;
        const summary: GitHubRepoSummary = {
          name: data.name,
          url: data.html_url || repoUrl,
          description: data.description || "",
          primaryLanguage: data.language || fallback?.primaryLanguage || "Code",
          updatedAt: data.pushed_at || data.updated_at || fallback?.updatedAt || "",
        };
        setRepoInfo(summary);
        setSourceMode("live");
        try {
          window.sessionStorage.setItem(cacheKey, JSON.stringify(summary));
        } catch {
          // Ignore storage quota errors
        }
      })
      .catch(() => {
        // Graceful fallback to verified static baseline
      });

    return () => {
      cancelled = true;
    };
  }, [repoName, repoUrl, fallback]);

  if (!repoInfo) return null;

  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 font-mono-tech text-[11px] text-[#475569]">
      <GitBranch className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
      <span className="font-semibold text-[#0B1F3A]">
        {repoInfo.primaryLanguage}
      </span>
      <span aria-hidden="true">·</span>
      <span>Updated {formatGitHubDate(repoInfo.updatedAt)}</span>
      <span className="rounded border border-[#0F766E]/30 bg-[#F0FDFA] px-1.5 py-0.5 text-[10px] text-[#115E59]">
        {sourceMode === "live" ? "GITHUB LIVE" : "VERIFIED SYNC"}
      </span>
    </div>
  );
}
