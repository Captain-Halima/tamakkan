// Builds the Tamakkan USB stick folder: installers + scripts.
// Usage: bun day-01/usb/build-usb.ts [dest]   (default: day-01/usb/dist)
// Then copy everything inside dest to the root of the stick (exFAT or NTFS, 4 GB or more).
import { $ } from "bun";
import { existsSync, mkdirSync, copyFileSync, readdirSync, writeFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const here = import.meta.dir;
const dest = resolve(process.argv[2] ?? join(here, "dist"));
const inst = join(dest, "installers");
mkdirSync(inst, { recursive: true });

const gh = async (repo: string) =>
  (await (await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers: { "User-Agent": "tamakkan-usb" } })).json()) as {
    tag_name: string;
    assets: { name: string; browser_download_url: string }[];
  };
const asset = (r: Awaited<ReturnType<typeof gh>>, re: RegExp) => {
  const a = r.assets.find((x) => re.test(x.name));
  if (!a) throw new Error(`no asset ${re} in ${r.tag_name}`);
  return { file: a.name, url: a.browser_download_url };
};

const PG = "18.4-1"; // EnterpriseDB installer, checked 2026-11-28
const node = ((await (await fetch("https://nodejs.org/dist/index.json")).json()) as { version: string; lts: string | false }[]).find((x) => x.lts)!;
const claudeVer = (await (await fetch("https://downloads.claude.ai/claude-code-releases/latest")).text()).trim();
const claudeManifest = (await (await fetch(`https://downloads.claude.ai/claude-code-releases/${claudeVer}/manifest.json`)).json()) as any;
const [git, ghcli, cf, bun] = await Promise.all([gh("git-for-windows/git"), gh("cli/cli"), gh("cloudflare/cloudflared"), gh("oven-sh/bun")]);

const list = [
  asset(git, /^Git-.*-64-bit\.exe$/),
  { file: `node-${node.version}-x64.msi`, url: `https://nodejs.org/dist/${node.version}/node-${node.version}-x64.msi` },
  { file: "VSCodeSetup-x64-latest.exe", url: "https://update.code.visualstudio.com/latest/win32-x64/stable" },
  asset(ghcli, /^gh_.*_windows_amd64\.msi$/),
  asset(cf, /^cloudflared-windows-amd64\.msi$/),
  asset(bun, /^bun-windows-x64\.zip$/),
  { file: `postgresql-${PG}-windows-x64.exe`, url: `https://get.enterprisedb.com/postgresql/postgresql-${PG}-windows-x64.exe` },
  {
    file: `claude-${claudeVer}-win32-x64.exe`,
    url: `https://downloads.claude.ai/claude-code-releases/${claudeVer}/win32-x64/claude.exe`,
    sha256: claudeManifest.platforms["win32-x64"].checksum as string,
  },
] as { file: string; url: string; sha256?: string }[];

const manifest: Record<string, { sha256: string; bytes: number }> = {};
for (const f of list) {
  const p = join(inst, f.file);
  console.log(`\n== ${f.file}`);
  await $`curl -fL -C - --progress-bar -o ${p} ${f.url}`;
  const sha = (await $`shasum -a 256 ${p}`.text()).split(" ")[0];
  if (f.sha256 && f.sha256 !== sha) throw new Error(`checksum mismatch for ${f.file}`);
  manifest[f.file] = { sha256: sha, bytes: statSync(p).size };
}
writeFileSync(join(inst, "manifest.json"), JSON.stringify({ built: new Date().toISOString(), files: manifest }, null, 2));

for (const f of readdirSync(join(here, "src"))) copyFileSync(join(here, "src", f), join(dest, f));
console.log(`\nDone. Copy the contents of ${dest} to the stick root.`);
