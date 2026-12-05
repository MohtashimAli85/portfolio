import { promises as fs } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const owner = 'mohtashimali85';
const retryDelayMs = 5 * 60 * 1000;
const outputPath = path.resolve(process.cwd(), 'src/data/github-repos.json');

function parseEnvFile(content) {
  const values = {};
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    values[key] = value.replace(/^['"]|['"]$/g, '');
  }
  return values;
}

async function loadEnv() {
  try {
    const envPath = path.resolve(process.cwd(), '.env');
    const content = await fs.readFile(envPath, 'utf8');
    return parseEnvFile(content);
  } catch {
    return {};
  }
}

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function githubRequest(pathname, token) {
  const response = await fetch(`https://api.github.com${pathname}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2026-03-10',
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`GitHub API error ${response.status}: ${text}`);
  }

  return response.json();
}

function inferTechStack(languages, topics, files) {
  const tech = new Set();
  const langEntries = Object.entries(languages || {}).sort((a, b) => b[1] - a[1]);
  for (const [name] of langEntries.slice(0, 2)) {
    tech.add(name);
  }

  const lowerFiles = (files || []).map((file) => file.toLowerCase());
  if (lowerFiles.includes('package.json')) tech.add('Node.js');
  if (lowerFiles.includes('requirements.txt') || lowerFiles.includes('pyproject.toml')) tech.add('Python');
  if (lowerFiles.includes('go.mod')) tech.add('Go');
  if (lowerFiles.includes('cargo.toml')) tech.add('Rust');
  if (lowerFiles.some((file) => file.includes('dockerfile'))) tech.add('Docker');

  for (const topic of topics || []) {
    if (typeof topic === 'string' && topic.length > 0) {
      tech.add(topic);
    }
  }

  return Array.from(tech);
}

async function fetchRepoData(token) {
  const repos = await githubRequest(`/users/${owner}/repos?per_page=100`, token);
  repos.sort((a, b) => new Date(b.updated_at).valueOf() - new Date(a.updated_at).valueOf());

  const enriched = await Promise.all(
    repos.map(async (repo) => {
      const [languages, topics, packageJson] = await Promise.all([
        githubRequest(`/repos/${owner}/${repo.name}/languages`, token).catch(() => ({})),
        githubRequest(`/repos/${owner}/${repo.name}/topics`, token).catch(() => ({ names: [] })).then((data) => data.names || []),
        githubRequest(`/repos/${owner}/${repo.name}/contents/package.json?ref=${repo.default_branch || 'main'}`, token).catch(() => null),
      ]);

      let dependencies = [];
      if (packageJson?.content) {
        try {
          const decoded = Buffer.from(packageJson.content, 'base64').toString('utf8');
          const parsed = JSON.parse(decoded);
          dependencies = Object.keys(parsed.dependencies || {});
        } catch {
          dependencies = [];
        }
      }

      return {
        name: repo.name,
        url: repo.html_url,
        language: Object.keys(languages || {}).sort((a, b) => (languages[b] || 0) - (languages[a] || 0)),
        dependency: dependencies,
        techStack: inferTechStack(languages, topics, packageJson ? ['package.json'] : []),
      };
    }),
  );

  return enriched;
}

async function saveData(data) {
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, JSON.stringify(data, null, 2));
  console.log(`Saved ${data.length} repositories to ${outputPath}`);
}

async function main() {
  const env = await loadEnv();
  const token = process.env.GITHUB_TOKEN || env.GITHUB_TOKEN;

  if (!token) {
    throw new Error('GITHUB_TOKEN is missing. Add it to .env or the environment.');
  }

  while (true) {
    try {
      const data = await fetchRepoData(token);
      await saveData(data);
      break;
    } catch (error) {
      console.error('Fetch failed. Retrying in 5 minutes...', error.message || error);
      await wait(retryDelayMs);
    }
  }
}

main().catch((error) => {
  console.error('Failed to fetch GitHub data:', error);
  process.exit(1);
});
