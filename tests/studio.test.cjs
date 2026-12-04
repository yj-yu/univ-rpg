const assert = require("node:assert/strict");
const C = require("../studio-core.js");
const world = {mode:"world",kind:"village",title:"우리 마을",location:"공개된 마을 중심 거리",mapUrl:"https://www.openstreetmap.org/",places:"도서관, 광장과 연결 도로",memory:"직접 걸으며 확인한 거리의 모습",style:"explore",credit:"이웃_1"};
assert.equal(C.readiness(world,19).photos,false);
assert.equal(C.readiness(world,20).photos,true);
assert.equal(C.readiness({...world,location:""},20).location,false);
assert.equal(C.readiness({...world,mode:"quest"},0).goal,false);
assert.equal(C.readiness({...world,mode:"quest",goal:"실제 길을 따라 도서관 찾기"},0).photos,true);
assert.equal(C.readiness(world,Infinity).count,0);
assert.equal(C.normalizeDraft({kind:"__proto__",style:"constructor"}).kind,"village");
assert.equal(C.normalizeDraft({credit:"x",consent:true,token:"secret"}).consent,undefined);
assert.equal(C.normalizeDraft({memory:"x".repeat(2000)}).memory.length,1200);
assert.equal(C.normalizeDraft(null).version,1);
assert.equal(C.normalizeDraft({...world,kind:"town"}).kind,"village");
assert.equal(C.normalizeDraft({version:1,title:"기존 제목",places:"기존 건물"}).location,"");

// Preserve previous text and categories in local v1 drafts, but require a real
// place before turning legacy fictional content into a new public request.
for(const oldKind of ["imaginary","fantasy","fictional"]){
  const old={...world,version:1,kind:oldKind,consent:true};
  const restored=C.normalizeDraft(old);
  assert.equal(restored.version,1);assert.equal(restored.kind,"fictional");
  assert.equal(restored.title,world.title);assert.equal(restored.memory,world.memory);
  assert.equal(restored.consent,undefined);assert.equal(old.kind,oldKind);
  assert.equal(C.readiness(restored,20).realPlace,false);
  assert.equal(C.readiness(restored,0).photos,false);
  assert.throws(()=>C.buildBrief(restored,[],"ko"));
  assert.throws(()=>C.issueURL(restored,"not a valid place"));
  assert.equal(C.entryDraft(restored,{kind:"city",mode:"quest"}).kind,"fictional","entry links must not silently rewrite old content");
}
assert.equal(Object.hasOwn(C.KINDS,"fictional"),false);
assert.equal(C.preset,undefined);
assert.equal(C.questPreview,undefined);
for(const kind of ["village","city","nature","campus","school","company","military","memory","other"]){
  assert.equal(C.isRealKind(kind),true);
  assert.equal(C.readiness({...world,kind},20).realPlace,true);
  assert.equal(C.readiness({...world,kind},19).photos,false);
}
assert.deepEqual(C.entryDraft(world,{kind:"city",mode:"quest"}),C.normalizeDraft(world));
assert.equal(C.entryDraft({}, {mode:"quest",kind:"city"}).kind,"city");
assert.equal(C.entryDraft({}, {mode:"quest",kind:"city"}).mode,"quest");
assert.equal(C.normalizeKind("unknown",null),null);

assert.equal(C.mapURL(""),"");
assert.equal(C.mapURL("https://www.openstreetmap.org/"),"https://www.openstreetmap.org/");
for(const url of ["javascript:alert(1)","http://example.com/map","https://name:pass@example.com/","https://127.0.0.1/map","https://maps.local/map","https://example.com/map?access_token=private","https://example.com:9999/map"]){
  assert.throws(()=>C.mapURL(url));
  assert.equal(C.readiness({...world,mapUrl:url},20).map,false);
}
for(const lang of ["ko","en"]){
  const brief=C.buildBrief(world,[{caption:"도서관의 공개 출입구"}],lang);
  assert(brief.includes(world.location));assert(brief.includes(world.mapUrl));
  assert(brief.includes("이웃_1"));assert(brief.includes("1. 도서관의 공개 출입구"));
  assert(brief.includes(lang==="en"?"separate place repository":"별도 저장소"));
  assert(brief.includes(lang==="en"?"not uploaded automatically":"자동 업로드하지 않습니다"));
  const link=C.issueURL(world,brief);assert.equal(new URL(link.url).hostname,"github.com");assert.equal(new URL(link.url).searchParams.get("template"),"world-request.yml");assert(link.complete);
}
const long=C.issueURL(world,"가".repeat(2000));assert.equal(long.complete,false);assert.equal(new URL(long.url).searchParams.has("suggestion"),false);assert(long.url.length<7800);
const quest={...world,mode:"quest",goal:"실제 길을 따라 도서관 찾기"};
assert.equal(new URL(C.issueURL(quest,C.buildBrief(quest,[],"ko")).url).searchParams.get("template"),"quest-request.yml");
assert(C.buildBrief(quest,[],"en").includes("existing real place"));
assert.equal(C.hasContent({}),false);assert.equal(C.hasContent({credit:"이웃"}),true);
console.log("PASS studio: real-location requests, original photo threshold, preserved v1 drafts, blocked legacy fictional publication, map URL boundaries and repository-based contribution briefs");
