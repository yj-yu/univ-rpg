// Exercise the actual atlas request and retry handlers without network access.
(async()=>{
  const vm=require("node:vm"), assert=require("node:assert/strict"), fs=require("node:fs"), path=require("node:path");
  const root=process.env.HUB_TEST_ROOT || path.join(__dirname,"..");
  const hub=fs.readFileSync(path.join(root,"hub.js"),"utf8"), html=fs.readFileSync(path.join(root,"index.html"),"utf8");
  const geometry=JSON.parse(fs.readFileSync(path.join(root,"korea.json"),"utf8"));
  assert.match(html, /id="mapHint" role="status" tabindex="-1"/);
  assert.match(html, /id="mapRetry" type="button" data-i="mapRetry" hidden/);
  const code=hub.slice(hub.indexOf("  function paintMapState("),hub.indexOf("  function ensureCampusCollection()"));
  const els=Object.fromEntries(["mapHint","mapRetry","mapLegend","mapStage","map"].map(id=>[id,{setAttribute(key,value){this[key]=value;},addEventListener(name,fn){this[name]=fn;}}]));
  let calls=0,draws=0,focused=null,resolve,reject;
  const context={ $:id=>els[id],t:key=>key,games:[{}],campusCollectionOpen:()=>true,drawMap:()=>{draws++;},restoreFocus:el=>{focused=el;},getJSON:url=>{assert.equal(url,"korea.json");calls++;return new Promise((yes,no)=>{resolve=yes;reject=no;});} };
  vm.createContext(context);
  vm.runInContext('var geo=null,geoPromise=null,geoState="idle";'+code+';this.load=loadCampusMap;this.pending=()=>geoPromise;this.state=()=>geoState;',context);
  const {mapHint,mapRetry,mapLegend,mapStage,map}=els;
  context.load();context.load();assert.equal(calls,1);assert.equal(map["aria-busy"],"true");assert.equal(mapHint.textContent,"mapLoading");
  let pending=context.pending();reject(Error("offline"));await pending;
  assert.equal(context.state(),"failed");assert.equal(mapHint.textContent,"mapFailed");assert.equal(mapRetry.hidden,false);assert.equal(mapStage.hidden,true);assert.equal(mapLegend.hidden,true);assert.equal(map["aria-busy"],"false");
  mapRetry.click();mapRetry.click();assert.equal(calls,2);assert.equal(focused,mapHint);pending=context.pending();resolve({});await pending;
  assert.equal(context.state(),"failed");assert.equal(draws,0);assert.equal(mapRetry.hidden,false);
  mapRetry.click();pending=context.pending();resolve(geometry);await pending;
  assert.equal(context.state(),"ready");assert.equal(draws,1);assert.equal(mapHint.textContent,"mapnote");assert.equal(mapRetry.hidden,true);assert.equal(mapStage.hidden,false);assert.equal(mapLegend.hidden,false);assert.equal(map["aria-busy"],"false");
  context.load();assert.equal(calls,3);
  console.log("PASS campus map offline, invalid data, duplicate request and retry recovery");
})().catch(error=>{console.error(error);process.exitCode=1;});
