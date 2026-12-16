import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { getAdminConfig, isAdminAuthenticated } from "@/lib/admin-auth";
import type { PortfolioData } from "@/data/portfolio-data";

const DATA_FILE_PATH = path.join(process.cwd(), "data", "portfolio.json");
const GITHUB_FILE_PATH = "data/portfolio.json";

function isValidPortfolioData(data: unknown): data is PortfolioData {
  if (!data || typeof data !== "object") return false;
  const candidate = data as Record<string, unknown>;
  return (
    typeof candidate.profile === "object" &&
    candidate.profile !== null &&
    Array.isArray(candidate.metrics) &&
    Array.isArray(candidate.projects) &&
    typeof candidate.skills === "object" &&
    candidate.skills !== null &&
    Array.isArray(candidate.experience) &&
    Array.isArray(candidate.education) &&
    Array.isArray(candidate.leadership)
  );
}

async function readFromDisk(): Promise<PortfolioData> {
  const raw = await fs.readFile(DATA_FILE_PATH, "utf-8");
  return JSON.parse(raw) as PortfolioData;
}

async function commitToGitHub(serialized: string, commitMessage: string) {
  const token = process.env.GITHUB_TOKEN?.trim();
  const repo = process.env.GITHUB_REPO?.trim(); // e.g. "rakibutsho/my-portfolio"
  const branch = process.env.GITHUB_BRANCH?.trim() || "main";

  if (!token || !repo) {
    throw new Error("GITHUB_TOKEN and GITHUB_REPO must be configured for GitHub commits.");
  }

  const apiUrl = `https://api.github.com/repos/${repo}/contents/${GITHUB_FILE_PATH}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "User-Agent": "portfolio-admin-studio",
  };

  // Fetch current file SHA (if the file already exists on GitHub)
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
    headers,
    cache: "no-store",
  });

  let sha: string | undefined;
  if (getRes.ok) {
    const currentFile = (await getRes.json()) as { sha: string };
    sha = currentFile.sha;
  } else if (getRes.status !== 404) {
    const errText = await getRes.text();
    throw new Error(`Failed to fetch current file SHA from GitHub: ${errText}`);
  }

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: commitMessage,
      content: Buffer.from(serialized, "utf-8").toString("base64"),
      ...(sha ? { sha } : {}),
      branch,
    }),
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    if (putRes.status === 404) {
      throw new Error(
        `GitHub returned 404 for "${repo}" (branch "${branch}"). Check that GITHUB_REPO matches your exact username/repo and that your token has Contents: Read & Write permission on that repo.`
      );
    }
    throw new Error(`GitHub commit failed: ${errText}`);
  }

  const result = (await putRes.json()) as { commit?: { sha?: string; html_url?: string } };
  return {
    commitSha: result.commit?.sha,
    commitUrl: result.commit?.html_url,
  };
}

export async function GET() {
  const config = getAdminConfig();
  if (config.disabled) {
    return NextResponse.json(
      { error: "Admin studio is disabled in production." },
      { status: 403 }
    );
  }

  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await readFromDisk();
    return NextResponse.json({ data, storageMode: config.storageMode });
  } catch (err) {
    console.error("Failed to read portfolio.json:", err);
    return NextResponse.json({ error: "Failed to read portfolio data." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const config = getAdminConfig();
  if (config.disabled) {
    return NextResponse.json(
      { error: "Admin studio is disabled in production." },
      { status: 403 }
    );
  }

  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as { data?: unknown; commitMessage?: string };
    if (!isValidPortfolioData(body.data)) {
      return NextResponse.json(
        { error: "Invalid portfolio data payload." },
        { status: 400 }
      );
    }

    const serialized = `${JSON.stringify(body.data, null, 2)}\n`;

    if (config.storageMode === "github") {
      const message =
        body.commitMessage?.trim() || "chore(portfolio): update content via /admin studio";
      const ghResult = await commitToGitHub(serialized, message);
      // Also write locally when in dev so HMR reflects immediately
      if (config.isDev) {
        await fs.writeFile(DATA_FILE_PATH, serialized, "utf-8");
      }
      return NextResponse.json({
        success: true,
        storageMode: "github",
        ...ghResult,
      });
    }

    if (config.storageMode === "local") {
      await fs.writeFile(DATA_FILE_PATH, serialized, "utf-8");
      return NextResponse.json({
        success: true,
        storageMode: "local",
      });
    }

    return NextResponse.json(
      {
        error:
          "Production writes require GITHUB_TOKEN and GITHUB_REPO environment variables.",
      },
      { status: 400 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save portfolio data.";
    console.error("Admin save error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
