// Storage envelope only. Domain validation must be supplied before creating a campaign.
export const assert = (ok,message) => { if (!ok) throw Error(message); };
const object = x => x !== null && typeof x === 'object' && !Array.isArray(x);
export function canonical(x) {
  if (x === null || typeof x === 'string' || typeof x === 'boolean' || (typeof x === 'number' && Number.isFinite(x))) return JSON.stringify(x);
  if (Array.isArray(x)) return '[' + Array.from(x,canonical).join(',') + ']';
  assert(object(x) && [Object.prototype,null].includes(Object.getPrototypeOf(x)), 'Non-JSON value');
  return '{' + Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',') + '}';
}
export function validate(s, domain) {
  assert(typeof domain === 'function','Domain validator required');
  assert(object(s) && s.schema===1 && typeof s.id==='string' && s.id.length>0 && Number.isSafeInteger(s.revision) && s.revision>=0 && object(s.data) && Array.isArray(s.receipts) && s.receipts.length===s.revision,'Invalid campaign envelope');
  canonical(s);
  const ids=new Set();
  for (const [i,a] of s.receipts.entries()) {
    validateAction(a);
    assert(a.revision===i && !ids.has(a.id),'Invalid receipt history');
    ids.add(a.id);
  }
  domain(s.data);
  return s;
}
function validateAction(a) {
  assert(object(a) && typeof a.id==='string' && a.id.length>0 && typeof a.type==='string' && a.type.length>0 && Number.isSafeInteger(a.revision) && a.revision>=0,'Invalid action');
  canonical(a);
}
export function prepare(s,a,reduce,domain) {
  validate(s,domain); validateAction(a);
  const prior=s.receipts.find(r=>r.id===a.id);
  if(prior){assert(canonical(prior)===canonical(a),'Receipt conflict');return {status:'duplicate',state:structuredClone(s)};}
  assert(a.revision===s.revision,'Stale action');
  const data=reduce(structuredClone(s.data),structuredClone(a));
  if(canonical(data)===canonical(s.data)) return {status:'unchanged',state:structuredClone(s)};
  const n={...structuredClone(s),revision:s.revision+1,data,receipts:[...structuredClone(s.receipts),structuredClone(a)]};
  return {status:'committed',state:validate(n,domain)};
}
