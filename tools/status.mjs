// Collect the public campus, registered-world and hub repositories during existing Pages builds.
import fs from "node:fs";
import {contributionRecord} from "./contributions.mjs";
import {repositoryTargets, repositoryIdentity, createGitHubReader, collectRepository, mapLimited, statusDocument, weekStartKST, safeError} from "./status-core.mjs";

const cfg = JSON.parse(fs.readFileSync(new URL("../games.json", import.meta.url)));
const worlds = JSON.parse(fs.readFileSync(new URL("../worlds.json", import.meta.url)));
const targets = repositoryTargets(cfg, worlds);
const generated = new Date().toISOString(), weekStart = weekStartKST(Date.parse(generated));
const gh = createGitHubReader({token: process.env.GITHUB_TOKEN || process.env.GH_TOKEN});
const rows = await mapLimited(targets, 3, async target => {
  const row = await collectRepository(target, gh, weekStart);
  console.log(target.key, row.collectionState);
  return row;
});
const out = statusDocument(targets, rows, {generated, weekStart});

// Preserve the reviewed proposal aggregate without persisting public bodies, photos or authors.
const hub = repositoryIdentity(cfg.owner, cfg.hub || "univ-rpg");
const items = []; let partial = false, workshopRead = false;
try {
  for (let page = 1; page <= 3; page++) {
    const response = await gh("repos/" + hub.key + "/issues?state=all&sort=updated&direction=desc&per_page=100&page=" + page);
    if (!Array.isArray(response.body)) throw new Error("Invalid list response");
    workshopRead = true;
    for (const issue of response.body) { const record = contributionRecord(issue); if (record) items.push(record); }
    if (!response.link.includes('rel="next"')) break;
    if (page === 3) partial = true;
  }
  out.workshop = {items, partial};
} catch (error) {
  if (workshopRead) out.workshop = {items, partial: true, error: safeError(error)};
  out.workshopError = safeError(error);
  console.log("world contribution status unavailable");
}
fs.writeFileSync(new URL("../status.json", import.meta.url), JSON.stringify(out, null, 1) + "\n");
