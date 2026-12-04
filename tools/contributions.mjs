// Activity snapshots expose status, not unreviewed names, titles or submitted media.
const TYPES={"world update":"update","world request":"world","quest request":"quest","contribution":"contribution","game registration":"game"};
export function contributionRecord(issue){
  if(!issue||issue.pull_request||!Number.isSafeInteger(issue.number)||issue.number<1)return null;
  const labels=(Array.isArray(issue.labels)?issue.labels:[]).map(l=>typeof l==="string"?l:l?.name);
  const prefix=/^\[(World update|World request|Quest request|Contribution|Game registration)\]/i.exec(String(issue.title||""));
  const labelType=labels.find(l=>["world-update","world-request","quest-request","contribution","game-registration"].includes(l));
  if(!prefix&&!labelType)return null;
  const type=prefix?TYPES[prefix[1].toLowerCase()]:({"world-update":"update","world-request":"world","quest-request":"quest","contribution":"contribution","game-registration":"game"})[labelType];
  const rejected=labels.some(l=>["world-rejected","contribution-rejected","credit-revoked"].includes(l));
  const done=issue.state==="closed"&&issue.state_reason!=="not_planned"&&labels.includes("world-implemented")&&!rejected;
  const stage=done?"done":issue.state==="closed"||rejected?"closed":labels.includes("world-review")?"review":"received";
  // A label makes a verification candidate, not a public certificate or attribution.
  return {number:issue.number,stage,type,title:"",campus:"",credit:"",verificationCandidate:done};
}
