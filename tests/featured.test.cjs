const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {items,labels,setSceneLink,imageLabel}=require("../featured-projects.js");
assert(items.length>=6);assert.equal(new Set(items.map(x=>x.id)).size,items.length);
for(const item of items){
 assert(labels[item.kind]);for(const k of ["title","caption","category"])assert(item[k].length===2&&item[k].every(Boolean));
 if(item.image){assert(fs.existsSync(path.resolve(__dirname,"..",item.image)));assert(item.credit&&["capture","archive"].includes(item.kind));}
 else {assert(!["capture","archive"].includes(item.kind));assert(item.art&&fs.existsSync(path.resolve(__dirname,"..",item.art)));}
 if(item.kind==="concept")assert(!item.image&&item.href.startsWith("https://github.com/"));
 if(item.kind==="playableArt")assert(!item.image&&item.art&&["https://yj-yu.github.io/wild-rpg/","https://yj-yu.github.io/army-rpg/"].includes(item.href));
 if(item.kind==="entryArt")assert(!item.image&&item.art&&item.href==="https://yj-yu.github.io/army-rpg/");
}
assert(items.some(x=>x.id==="city")&&items.some(x=>x.id==="campus"));
const html=fs.readFileSync(path.join(__dirname,"../index.html"),"utf8");
for(const id of ["featuredProject","featurePrev","featurePause","featureNext","featureDots","featureImage","featureCredit","featureProgress"])assert(html.includes('id="'+id+'"'));
console.log("PASS featured collections and provenance");
assert(!html.includes('id="armyDevelopment"'),"Obsolete development section");
assert(items.find(x=>x.id==="wild").kind==="playableArt");

assert.equal(items.find(x=>x.id==="army").kind,"playableArt");
assert.match(labels.playableArt[0],/배포 기록 확인/);
assert.match(labels.playableArt[1],/DEPLOY RECORD VERIFIED/);
assert.notDeepEqual(labels.entryArt,labels.playableArt);
assert.match(labels.entryArt[0],/배포 미확인/);
assert.match(labels.entryArt[1],/UNVERIFIED/);
const platform=fs.readFileSync(path.join(__dirname,"../platform.js"),"utf8");assert(platform.includes('play=entry.entryUrl'));assert(platform.includes('entry.deployment.state==="success"?"historicalDeploy":entry.deployment.state==="failed"?"deployFailed":entry.deployment.state==="pending"?"deployPending":"deployUnknown"'));assert(platform.includes('entryUrl:"https://yj-yu.github.io/army-rpg/"'));

// Render the actual curated cards, preserving entry links and disclosing historical evidence.
{
 const code=platform.slice(platform.indexOf("  const esc ="),platform.indexOf("  const primaryCategories"))+platform.slice(platform.indexOf("  const specialEntries="),platform.indexOf("  const allEntries="))+platform.split("\n").find(x=>x.includes("function specialCard("))+";return {specialEntries,specialCard};";
 const render=new Function("document","saved","failedCaptures","illustration","localizedURL","bookmarkIcon",code);
 const expected={"army-rpg":["87566200c332e0f8171914a4f9aa642d95f4e7ef","48779106517"],"wild-rpg":["42c9c7b5626df6d208ea6b5b06e8bd11248a85f4","48742782346"]};
 for(const lang of ["ko","en"]){
   const {specialEntries,specialCard}=render({documentElement:{lang}},new Set(),new Set(),()=>"<svg></svg>",v=>v,"");
   assert.equal(specialEntries.length,2);
   for(const entry of specialEntries){const [sha,run]=expected[entry.id];const card=specialCard(entry);
     assert.equal(entry.revision,sha);assert.equal(entry.deployment.evidenceUrl,entry.sourceUrl+"/actions/runs/"+run);
     assert.equal(entry.deployment.checkedAt,entry.id==="wild-rpg"?"2026-12-11T08:19:22Z":"2026-12-11T12:08:32Z");
     assert(card.includes(entry.entryUrl)&&card.includes(entry.deployment.evidenceUrl)&&card.includes(sha.slice(0,12)));
     assert(card.includes(lang==="ko"?"현재 접속 및 최신 배포는 미확인":"current access and latest deployment unverified"));
     assert(card.includes(lang==="ko"?"이전 배포 확인":"Past deploy verified"));
     assert(card.includes("2026")&&card.includes(lang==="ko"?"12월":"Dec"));
     assert(card.includes("world-bookmark")&&card.includes(entry.art));
     // The previous failed run is not the latest result after successful recovery.
     assert(!card.includes("48770489782"));
     assert(!card.includes(lang==="ko"?"최신 검사 실패 기록":"Latest failed QA run"));
     if(entry.id==="army-rpg"){assert(card.includes(lang==="ko"?"#74에서 PC·모바일 캐릭터 오류 복구와 운동복 저장을 확인했습니다.":"run #74 passed desktop and mobile avatar recovery and PT outfit persistence."));assert(card.includes(lang==="ko"?"정지 화면 6장을 검토":"review of six desktop/mobile recovery and wardrobe stills"));assert(card.includes("https://github.com/yj-yu/univ-rpg/blob/d272156c4fa403f5be27c19d6294e0d143cb5120/docs/WORK-QUEUE.md#L646"));assert(card.includes(lang==="ko"?"캡처 검토 기록":"Capture review record"));assert(!card.includes(lang==="ko"?"캡처 직접 검토,":"Direct capture review,"));}
     if(entry.id==="wild-rpg"){assert(!card.includes("https://github.com/yj-yu/univ-rpg/blob/d272156c4fa403f5be27c19d6294e0d143cb5120/docs/WORK-QUEUE.md#L646"));assert(card.includes(lang==="ko"?"모바일에서는 인력거 하차 알림이 시야를 가릴 수 있습니다.":"Rickshaw exit notices may obstruct the mobile view."));assert(card.includes(lang==="ko"?"실제 기기 성능과 현재 접속은 미확인입니다.":"Live access and device performance remain unverified."));}else{assert(!card.includes(lang==="ko"?"인력거 하차 알림":"Rickshaw exit notices"));assert(card.includes(lang==="ko"?"PC 키보드 이동과 실내 출입, 모바일 터치 이동 및 양쪽 메뉴의 자동 브라우저 검사를 통과했습니다. #73 검사 스크립트 오류 수정 후 #74에서 PC·모바일 캐릭터 오류 복구와 운동복 저장을 확인했습니다. 공용 QA 기록에서 PC·모바일 복구 및 의상 정지 화면 6장을 검토했습니다. 연속 동작, 실제 기기 성능과 현재 접속은 미확인입니다.":"Automated browser checks passed for desktop movement and interiors, mobile touch movement, and menus on both. After the run #73 script fix, run #74 passed desktop and mobile avatar recovery and PT outfit persistence. The shared QA record documents review of six desktop/mobile recovery and wardrobe stills. Continuous motion, device performance and live access remain unverified."));}
   }
 }
 console.log("PASS curated world historical deployment evidence and bilingual entry cards");
}

const events=[],scene={dataset:{},dispatchEvent(event){events.push([event.type,event.bubbles]);}};
for(const id of ["city","army","campus","wild","workshop","kaist"]){
 const item=items.find(x=>x.id===id);setSceneLink(scene,item);
 assert.equal(scene.href,item.href);
 assert.equal(scene.dataset.categoryLink,({city:"city",campus:"campus",kaist:"campus"})[id]);
 assert.equal(scene.dataset.platformLanguageLink,"true");
}
assert.deepEqual(events,Array.from({length:6},()=>["etaverse:feature-link",true]));
assert(html.includes('data-category-link="campus" href="?category=campus#worlds"'));
assert(platform.includes('document.addEventListener("etaverse:feature-link",event=>{if(event.target.id==="featureLink")updateLink(event.target);})'));
console.log("PASS showcase links switch between directory and direct entry");

for(const item of items)for(const l of [0,1]){
 assert.equal(imageLabel(item,l,false),labels[item.kind][l]);
 assert.equal(imageLabel(item,l,true),item.image?["게임 캡처 로딩 실패","GAME CAPTURE UNAVAILABLE"][l]:["일러스트 로딩 실패","ILLUSTRATION UNAVAILABLE"][l]);
}
console.log("PASS bilingual showcase image failure labels");

 
// Run the actual directory storage initialization and event handler in isolation.
{
  const vm=require("node:vm");
  const savedInit=platform.slice(platform.indexOf('  const savedKey='),platform.indexOf('  let catalog='));
  const storageHandler=platform.match(/window\.addEventListener\("storage",event=>\{[^\n]+\}\);/)[0];
  let raw='["kaist"]', listener, renders=0;
  const area={}, context={storage:{get:()=>raw},localStorage:area,window:{addEventListener(name,fn){assert.equal(name,"storage");listener=fn;}},render(){renders++;}};
  vm.createContext(context);
  vm.runInContext(savedInit+"\n"+storageHandler+"\nthis.savedIds=()=>Array.from(saved);",context);
  const ids=()=>Array.from(context.savedIds());
  assert.deepEqual(ids(),["kaist"]);
  raw=null;listener({key:null,storageArea:area});assert.deepEqual(ids(),[]);
  raw='["snu","snu",42,"../bad","'+"a".repeat(65)+'"]';listener({key:"etaverse.saved-worlds.v1",newValue:'["kaist"]',storageArea:area});assert.deepEqual(ids(),["snu"]);
  raw="broken";listener({key:"etaverse.saved-worlds.v1",storageArea:area});assert.deepEqual(ids(),[]);
  raw="{}";listener({key:"etaverse.saved-worlds.v1",storageArea:area});assert.deepEqual(ids(),[]);
  raw='["kaist"]';listener({key:"other",storageArea:area});listener({key:null,storageArea:{}});assert.deepEqual(ids(),[]);assert.equal(renders,4);
  listener({key:"etaverse.saved-worlds.v1",storageArea:area});assert.deepEqual(ids(),["kaist"]);
  raw=JSON.stringify(Array.from({length:1002},(_,i)=>"campus-"+i));listener({key:"etaverse.saved-worlds.v1",storageArea:area});assert.equal(ids().length,1000);
  console.log("PASS directory storage recovery and cross-tab synchronization");
}

// A failed bookmark write must not hide a catalog warning or outlive a successful retry.
{
  const vm=require("node:vm");
  const click=platform.match(/if\(save\)\{const id=save\.dataset\.worldSave;[^\n]*?render\(id\);return;\}/)[0];
  const notes=platform.match(/function renderNotes\(\)\{[^\n]+\}/)[0];
  const element={},context={element,Set};
  vm.createContext(context);
  vm.runInContext('let noteKey="partial",saveFailed=false,saved=new Set(),fail=true;const savedKey="x",save={dataset:{worldSave:"kaist"}},allEntries=()=>[{id:"kaist"}],storage={set(){return !fail;}},render=()=>{},$=()=>element,t=x=>x;'+notes+';this.click=()=>{'+click+'};this.notes=renderNotes;this.fail=v=>{fail=v};this.load=v=>{noteKey=v};',context);
  context.click();context.notes();assert.equal(element.textContent,"partial saveFailed");assert.equal(element.hidden,false);
  context.load("invalid");context.notes();assert.equal(element.textContent,"invalid saveFailed");
  context.fail(false);context.click();context.notes();assert.equal(element.textContent,"invalid");
  context.load("");context.notes();assert.equal(element.hidden,true);assert.equal(element.textContent,"");
  context.fail(true);context.click();context.notes();assert.equal(element.textContent,"saveFailed");
  context.load("");context.notes();assert.equal(element.textContent,"saveFailed");
  console.log("PASS independent catalog and bookmark storage warnings");
}


// Directory redraws (including asynchronous refresh and bookmark events) must not replace an IME draft.
{

function exerciseSearchRender(source){
  const render=source.split("\n").find(line=>line.includes("function render(focusId)"));
  let value="서울 대", writes=0;
  const input={get value(){return value;},set value(v){writes++;value=v;}};
  const els={worldSearch:input,worldGrid:{querySelectorAll:()=>[]},worldSaved:{setAttribute(){}},worldSort:{},worldSavedCount:{},worldResult:{},worldMore:{},worldReset:{}};
  const run=new Function("$","input","document","renderNotes","updateLinks","read","write", 'let catalog={},composition=true,query="서울",sort="issues",savedOnly=false,category="all",limit=6,saved=new Set();const entries=()=>[],categories=()=>{},allEntries=()=>[],empty=()=>"",fmt=()=>"";'+render+';render();const draft=read();composition=false;write("서울 대학교");query=input.value;render();const committed=read();query="카이스트";render();return {draft,committed,explicit:read()};');
  return run(k=>els[k],input,{activeElement:null},()=>{},()=>{},()=>({value,writes}),v=>{value=v;});
}
  const actual=exerciseSearchRender(platform);
  assert.deepEqual(actual.draft,{value:"서울 대",writes:0});
  assert.deepEqual(actual.committed,{value:"서울 대학교",writes:0});
  assert.deepEqual(actual.explicit,{value:"카이스트",writes:1});
  console.log("PASS directory redraw preserves IME draft and committed search");
}

// Preserve keyboard focus on a bookmark through asynchronous directory redraws.
{
 function exerciseBookmarkFocus(source,activeId,visible,explicit){
  const render=source.split("\n").find(line=>line.includes("function render(focusId)"));
  const doc={activeElement:null},body={},outside={matches:()=>false},make=id=>({dataset:{worldSave:id},matches:s=>s==="[data-world-save]",focus(){doc.activeElement=this;}});
  let buttons=[make("kaist"),make("snu")];
  doc.activeElement=activeId==="outside"?outside:buttons.find(b=>b.dataset.worldSave===activeId);
  const toggle={setAttribute(){},focus(){doc.activeElement=this;}};
  const grid={contains:el=>buttons.includes(el),querySelectorAll:s=>s==="[data-world-save]"?buttons:[],set innerHTML(_){if(buttons.includes(doc.activeElement))doc.activeElement=body;buttons=visible.map(make);}};
  const els={worldSearch:{value:""},worldGrid:grid,worldSaved:toggle,worldSort:{},worldSavedCount:{},worldResult:{},worldMore:{},worldReset:{}};
  const run=new Function("$","document","visible","explicit", 'let catalog={},composition=false,query="",sort="issues",savedOnly=false,category="all",limit=6,saved=new Set();const entries=()=>visible.map(id=>({id})),categories=()=>{},allEntries=entries,empty=()=>"",card=()=>"",fmt=()=>"",renderNotes=()=>{},updateLinks=()=>{};'+render+';render(explicit);');
  run(k=>els[k],doc,visible,explicit);
  return doc.activeElement===toggle?"toggle":doc.activeElement===outside?"outside":doc.activeElement?.dataset?.worldSave||"lost";
 }
 assert.equal(exerciseBookmarkFocus(platform,"kaist",["kaist","snu"]),"kaist");
 assert.equal(exerciseBookmarkFocus(platform,"kaist",["snu"]),"toggle");
 assert.equal(exerciseBookmarkFocus(platform,"outside",["kaist","snu"]),"outside");
 assert.equal(exerciseBookmarkFocus(platform,"kaist",["kaist","snu"],"snu"),"snu");
 assert.equal(exerciseBookmarkFocus(platform,"outside",["kaist"],"snu"),"toggle");
 console.log("PASS directory bookmark keyboard focus across redraws");
}


// Preserve launch/source/details keyboard focus through storage-triggered card redraws.
{
 function exerciseCardFocus(source,activeKey,visible,hasSource=true){
  const render=source.split("\n").find(line=>line.includes("function render(focusId)"));
  const doc={activeElement:null},body={},outside={matches:()=>false},result={focus(){doc.activeElement=this;}},toggle={setAttribute(){},focus(){doc.activeElement=this;}};
  const makeCard=(id,sourcePresent)=>{
   const owner={dataset:{worldId:id}};
   const make=(key,tag,href)=>({key:id+"-"+key,tagName:tag,matches:s=>s==="a[href],summary"&&(tag==="A"||tag==="SUMMARY"),getAttribute:n=>n==="href"?href:null,closest:()=>owner,focus(){doc.activeElement=this;}});
   const heading=make("heading","H3",null),summary=make("summary","SUMMARY",null),play=make("play","A","https://example.invalid/"+id),sourceLink=make("source","A","https://example.invalid/"+id+"/source");
   owner.controls=[summary,play,...(sourcePresent?[sourceLink]:[])];
   owner.querySelectorAll=s=>s==="a[href],summary"?owner.controls:[];
   owner.querySelector=s=>s==="h3"?heading:null;
   return owner;
  };
  let cards=["kaist","snu"].map(id=>makeCard(id,true));
  doc.activeElement=activeKey==="outside"?outside:cards.flatMap(c=>c.controls).find(c=>c.key===activeKey);
  const grid={contains:el=>cards.some(c=>c.controls.includes(el)),querySelectorAll:s=>s==="[data-world-id]"?cards:[],set innerHTML(_){if(this.contains(doc.activeElement))doc.activeElement=body;cards=visible.map(id=>makeCard(id,hasSource));}};
  const els={worldSearch:{value:""},worldGrid:grid,worldSaved:toggle,worldSort:{},worldSavedCount:{},worldResult:result,worldMore:{},worldReset:{}};
  const run=new Function("$","document","visible",'let catalog={},composition=false,query="",sort="issues",savedOnly=false,category="all",limit=6,saved=new Set();const entries=()=>visible.map(id=>({id})),categories=()=>{},allEntries=entries,empty=()=>"",card=()=>"",fmt=()=>"",renderNotes=()=>{},updateLinks=()=>{};'+render+';render();');
  run(k=>els[k],doc,visible);
  return doc.activeElement===result?"result":doc.activeElement===outside?"outside":doc.activeElement?.key||"lost";
 }
 assert.equal(exerciseCardFocus(platform,"kaist-summary",["kaist","snu"]),"kaist-summary");
 assert.equal(exerciseCardFocus(platform,"kaist-play",["kaist","snu"]),"kaist-play");
 assert.equal(exerciseCardFocus(platform,"kaist-source",["kaist","snu"]),"kaist-source");
 assert.equal(exerciseCardFocus(platform,"kaist-source",["kaist","snu"],false),"kaist-heading");
 assert.equal(exerciseCardFocus(platform,"kaist-play",["snu"]),"result");
 assert.equal(exerciseCardFocus(platform,"outside",["kaist","snu"]),"outside");
 console.log("PASS directory launch, source and details keyboard focus across redraws");
}

// Shared directory requests must survive a campus failure without downloading worlds twice.
(async()=>{
  const vm=require("node:vm");
  const load=platform.slice(platform.indexOf("  async function load(retry)"),platform.indexOf("  function showHashTarget()"));
  const worlds={worlds:[{id:"yongam-rpg"}]},games={games:[{id:"kaist"}]},status={repos:{}};
  async function scenario({campus=true,world=true,shared=true,retry=false,duplicate=true,stat=true}={}){
    const calls=[],els={worldRetry:{},worldResult:{}};
    const window={EtaverseHubData:campus?Promise.resolve([games,null,stat?status:null,world?worlds:null]):Promise.reject(Error("campus unavailable"))};
    window.EtaverseHubData.catch(()=>{});
    if(shared){window.EtaverseWorldData=world?Promise.resolve(worlds):Promise.reject(Error("world unavailable"));window.EtaverseWorldData.catch(()=>{});}
    const ctx={window,document:{activeElement:null},$:k=>els[k],json:async url=>{calls.push(url);if(url==="games.json")return games;if(url==="status.json")return status;if(duplicate)return worlds;throw Error("duplicate worlds unavailable");},EtaverseCatalog:{create:(g,w)=>({g,w})},emptyRegistry:{worlds:[]},labels(){},render(){},syncURL(){},t:x=>x};
    vm.createContext(ctx);
    const result=await vm.runInContext('let request=0,noteKey="",catalog,statusDocument,cachedGames=null,cachedWorlds=null;'+load+';load('+retry+').then(()=>({catalog,noteKey,worldResult:$("worldResult").textContent}));',ctx);
    return {...result,calls};
  }
  let r=await scenario({campus:false,duplicate:false});assert.equal(r.catalog.w,worlds);assert.equal(r.noteKey,"partial");assert.equal(r.calls.length,0);
  r=await scenario();assert.equal(r.catalog.g,games);assert.equal(r.catalog.w,worlds);assert.equal(r.noteKey,"");assert.equal(r.calls.length,0);
  r=await scenario({world:false});assert.equal(r.catalog.g,games);assert.equal(r.catalog.w.worlds.length,0);assert.equal(r.noteKey,"partial");assert.equal(r.calls.length,0);
  r=await scenario({campus:false,world:false});assert.equal(r.catalog,undefined);assert.equal(r.worldResult,"loadingFailed");assert.equal(r.calls.length,0);
  r=await scenario({stat:false});assert.equal(r.catalog.w,worlds);assert.equal(r.noteKey,"partial");
  r=await scenario({shared:false,campus:false});assert.equal(r.catalog.w,worlds);assert.equal(r.calls.length,1);
  r=await scenario({retry:true});assert.equal(r.catalog.w,worlds);assert.equal(r.noteKey,"");assert.equal(r.calls.length,3);
  // An unsuccessful explicit refresh must keep previously loaded cards and their warning,
  // even after a filter or language change re-renders the directory.
  {
    const els={worldRetry:{},worldResult:{},worldLoadNote:{}};
    let offline=true;
    const window={EtaverseHubData:Promise.reject(Error("campus unavailable")),EtaverseWorldData:Promise.resolve(worlds)};
    window.EtaverseHubData.catch(()=>{});
    const notes=platform.match(/function renderNotes\(\)\{[^\n]+\}/)[0];
    const ctx={window,document:{activeElement:null},$:k=>els[k],json:async u=>{if(offline)throw Error("offline");return u==="worlds.json"?worlds:u==="games.json"?games:status;},EtaverseCatalog:{create:(g,w)=>({g,w})},emptyRegistry:{worlds:[]},labels(){},syncURL(){},t:x=>x};
    vm.createContext(ctx);
    vm.runInContext('let request=0,noteKey="",catalog,statusDocument,cachedGames=null,cachedWorlds=null,saveFailed=false;'+notes+';function render(){ $("worldResult").textContent="results";renderNotes(); }'+load+';this.load=load;this.rerender=render;this.state=()=>({catalog,noteKey});',ctx);
    await ctx.load(false);assert.equal(ctx.state().catalog.w,worlds);assert.equal(els.worldLoadNote.textContent,"partial");
    await ctx.load(true);ctx.rerender();
    assert.equal(ctx.state().catalog.w,worlds);assert.equal(els.worldRetry.hidden,false);assert.equal(els.worldRetry.disabled,false);
    assert.equal(els.worldLoadNote.hidden,false);assert.equal(els.worldLoadNote.textContent,"retryFailed");
    offline=false;await ctx.load(true);assert.equal(ctx.state().catalog.g,games);assert.equal(els.worldLoadNote.hidden,true);assert.equal(els.worldRetry.hidden,true);
  }
  // Alternating endpoint failures must not erase already validated entries.
  for (const firstFailure of ["games.json","worlds.json"]) {
    const els={worldRetry:{},worldResult:{}};
    let failing=new Set([firstFailure]),currentWorlds=worlds;
    const ctx={window:{},document:{activeElement:null},$:k=>els[k],json:async u=>{if(failing.has(u))throw Error("offline");return u==="games.json"?games:u==="worlds.json"?currentWorlds:status;},EtaverseCatalog:{create:(g,w,s)=>{if(w.invalid)throw Error("invalid registry");return {g,w,s};}},emptyRegistry:{worlds:[]},labels(){},render(){},syncURL(){},t:x=>x};
    vm.createContext(ctx);
    vm.runInContext('let request=0,noteKey="",catalog,statusDocument,cachedGames=null,cachedWorlds=null;'+load+';this.load=load;this.state=()=>({catalog,noteKey});',ctx);
    await ctx.load(true);assert.equal(ctx.state().noteKey,"partial");
    failing=new Set([firstFailure==="games.json"?"worlds.json":"games.json"]);
    await ctx.load(true);
    assert.equal(ctx.state().catalog.g,games);assert.equal(ctx.state().catalog.w,worlds);assert.equal(ctx.state().noteKey,"partialCached");
    if(failing.has("games.json"))assert.equal(ctx.state().catalog.s,null);
    failing=new Set(["games.json","worlds.json"]);await ctx.load(true);
    assert.equal(ctx.state().catalog.g,games);assert.equal(ctx.state().catalog.w,worlds);assert.equal(ctx.state().noteKey,"retryFailed");
    failing.clear();await ctx.load(true);assert.equal(ctx.state().noteKey,"");assert.equal(els.worldRetry.hidden,true);
    currentWorlds={worlds:[]};await ctx.load(true);assert.equal(ctx.state().catalog.w,currentWorlds);
    failing.add("worlds.json");await ctx.load(true);assert.equal(ctx.state().catalog.w,currentWorlds);
    failing.clear();currentWorlds={invalid:true};await ctx.load(true);assert.equal(ctx.state().noteKey,"invalid");
    failing.add("worlds.json");await ctx.load(true);assert.equal(ctx.state().noteKey,"partial");assert.equal(ctx.state().catalog.w.worlds.length,0);
  }
  console.log("PASS alternating directory endpoint failures and recovery");
  console.log("PASS shared world request recovery and explicit retry");
  console.log("PASS cached directory warning across failed refresh and recovery");
})().catch(error=>{console.error(error);process.exitCode=1;});
