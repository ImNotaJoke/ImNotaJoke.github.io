import { useEffect, useMemo, useState } from "react";
import { PROFILE } from "../data/portfolio";

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  updated_at: string;
  fork: boolean;
  stargazers_count: number;
}

interface CachePayload {
  repos: GitHubRepo[];
  timestamp: number;
}

const CACHE_KEY = "sc_github_repos_v1";
const CACHE_TTL_MS = 20 * 60 * 1000; // 20 minutes

function readCache(): GitHubRepo[] | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed: CachePayload = JSON.parse(raw);
    if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
      return parsed.repos;
    }
    localStorage.removeItem(CACHE_KEY);
    return null;
  } catch {
    return null;
  }
}

function writeCache(repos: GitHubRepo[]): void {
  try {
    const payload: CachePayload = { repos, timestamp: Date.now() };
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function useGitHubRepos(limit?: number) {
  const [allRepos, setAllRepos] = useState<GitHubRepo[] | null>(() => readCache());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (allRepos !== null) {
      return;
    }

    let cancelled = false;

    async function fetchRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=30&sort=updated`
        );
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data: GitHubRepo[] = await res.json();
        const sorted = [...data]
          .filter((repo) => !repo.fork)
          .sort(
            (a, b) =>
              new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
          );

        writeCache(sorted);

        if (!cancelled) {
          setAllRepos(sorted);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError((err as Error).message);
          setAllRepos([]);
        }
      }
    }

    void fetchRepos();

    return () => {
      cancelled = true;
    };
  }, [allRepos]);

  const repos = useMemo(() => {
    if (!allRepos) return [];
    return limit ? allRepos.slice(0, limit) : allRepos;
  }, [allRepos, limit]);

  const loading = allRepos === null && error === null;

  return { repos, loading, error };
}
