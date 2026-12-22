export interface Repo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  homepage: string | null;
}

/**
 * Fetches the user's public repos at build time. Uses GITHUB_TOKEN when present
 * (CI) to avoid the anonymous rate limit. Returns [] on failure so a GitHub
 * outage never breaks the build.
 */
export async function fetchRepos(user: string): Promise<Repo[]> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const res = await fetch(
      `https://api.github.com/users/${user}/repos?per_page=100&type=owner&sort=pushed`,
      { headers },
    );
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    return (await res.json()) as Repo[];
  } catch (err) {
    console.warn(`[github] could not fetch repos: ${err}`);
    return [];
  }
}
