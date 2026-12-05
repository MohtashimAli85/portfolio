import { promises as fs } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const dataPath = path.resolve(process.cwd(), 'src/data/github-repos.json');
const owner = 'mohtashimali85';

async function githubGet(pathname, token) {
  const res = await fetch(`https://api.github.com${pathname}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) return null;
  return res.json();
}

function parseEnv(content) {
  const out = {};
  for (const line of content.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const i = t.indexOf('=');
    if (i === -1) continue;
    const k = t.slice(0, i).trim();
    const v = t.slice(i + 1).trim().replace(/^['"]|['"]$/g, '');
    out[k] = v;
  }
  return out;
}

async function main() {
  let token = process.env.GITHUB_TOKEN;
  if (!token) {
    try {
      const envRaw = await fs.readFile(path.resolve(process.cwd(), '.env'), 'utf8');
      const env = parseEnv(envRaw);
      token = env.GITHUB_TOKEN || token;
    } catch {
      // ignore
    }
  }

  if (!token) throw new Error('GITHUB_TOKEN required');

  const raw = await fs.readFile(dataPath, 'utf8');
  const data = JSON.parse(raw);
  if (!Array.isArray(data)) throw new Error('expected array');

  const updated = [];
  for (const repo of data) {
    const name = repo.name;
    const pkg = await githubGet(`/repos/${owner}/${name}/contents/package.json`, token);
    let deps = [];
    if (pkg && pkg.content) {
      try {
        const decoded = Buffer.from(pkg.content, 'base64').toString('utf8');
        const parsed = JSON.parse(decoded);
        deps = Object.keys(parsed.dependencies || {});
      } catch (e) {
        deps = [];
      }
    }

    if (deps.length === 0) {
      // fall back to languages
      const langs = await githubGet(`/repos/${owner}/${name}/languages`, token).catch(() => ({}));
      deps = Object.keys(langs || {});
    }

    const out = { name: repo.name, url: repo.url, dependency: deps };
    updated.push(out);
  }

  await fs.writeFile(dataPath, JSON.stringify(updated, null, 2), 'utf8');
  console.log('Wrote', updated.length, 'entries to', dataPath);
}

main().catch((e) => { console.error(e); process.exit(1); });
