// Fast offline release checks, with no submitted code, network, or dependency execution.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {fileURLToPath} from "node:url";
import {execFileSync} from "node:child_process";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
let scripts=0,pages=0;
for(const file of fs.readdirSync(root)){
  if(file.endsWith(".js")){new vm.Script(fs.readFileSync(path.join(root,file),"utf8"),{filename:file});scripts++;}
  if(file.endsWith(".json"))JSON.parse(fs.readFileSync(path.join(root,file),"utf8"));
  if(file.endsWith(".html")){
    pages++;const html=fs.readFileSync(path.join(root,file),"utf8"),ids=new Set();
    for(const match of html.matchAll(/\bid="([^"]+)"/g)){if(ids.has(match[1]))throw Error(file+": duplicate id "+match[1]);ids.add(match[1]);}
    for(const match of html.matchAll(/<(?:script|link|a|img)\b[^>]*\b(?:src|href)="([^"]+)"/g)){
      const url=match[1];if(/^(?:https?:|data:|#)/.test(url))continue;
      const asset=url.split(/[?#]/)[0];if(asset&&!fs.existsSync(path.resolve(root,asset)))throw Error(file+": missing local asset "+asset);
    }
  }
}
for(const test of ["studio.test.cjs","certificate.test.js","registration.test.cjs","contributions.test.mjs","catalog.test.cjs","activity.test.cjs","status.test.mjs","featured.test.cjs","player-photos.test.cjs","map-recovery.test.cjs","passport.test.cjs"]){
  const target=path.join(root,"tests",test);if(!fs.existsSync(target))throw Error("Missing regression suite: "+test);
  execFileSync(process.execPath,[target],{cwd:root,stdio:"inherit"});
}
console.log("PASS syntax, JSON and local asset references: "+scripts+" scripts / "+pages+" pages");
