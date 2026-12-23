// Extends app.json with build info so the footer can show exactly which version is live.
// To release a new version, bump "version" in package.json (1.0.0 shows as v1.0).
const { execSync } = require("child_process");
const pkg = require("./package.json");

function commit() {
  // Cloudflare's build sets the commit as an environment variable; locally, ask git.
  const fromEnv = process.env.WORKERS_CI_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA;
  // A build started by hand can report the branch name ("main") here, so only accept a real hash.
  if (/^[0-9a-f]{7,40}$/i.test(fromEnv ?? "")) return fromEnv.slice(0, 7);
  try {
    return execSync("git rev-parse --short=7 HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "";
  }
}

module.exports = ({ config }) => ({
  ...config,
  extra: {
    ...config.extra,
    version: pkg.version,
    commit: commit(),
    builtAt: new Date().toISOString().slice(0, 10),
  },
});
