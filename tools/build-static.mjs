// Shared Pages and preview packaging. Source, secrets and development scripts stay out.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const destination=process.argv[2]||"_site";
if(!["_site","dist"].includes(destination))throw new Error("Output must be _site or dist");
const output=path.join(root,destination);
fs.rmSync(output,{recursive:true,force:true});
fs.mkdirSync(output,{recursive:true});
const named=new Set(["games.json","korea.json","status.json","project-vision.json","world.schema.json","worlds.json","catalog.schema.json","favicon.svg","PROJECT_VISION.md","AI_GUIDELINES.md"]);
for(const item of fs.readdirSync(root,{withFileTypes:true})) {
  if(item.isFile()&&(/\.(html|css|js)$/.test(item.name)||named.has(item.name)))fs.copyFileSync(path.join(root,item.name),path.join(output,item.name));
}
for(const dir of ["logos","screenshots","docs","art"])if(fs.existsSync(path.join(root,dir)))fs.cpSync(path.join(root,dir),path.join(output,dir),{recursive:true});
console.log("Static site prepared in "+destination);
