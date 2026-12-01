// Envelope and identity validation only. Domain payload contracts arrive with each library.
export const kinds = Object.freeze(['species','character','ship','equipment','facility','environment','location','narrative','commodity']);
const idPattern = /^[a-z][a-z0-9-]*:[a-z][a-z0-9-]*$/;
const slug = /^[a-z][a-z0-9-]*$/;
const require = (ok, message) => { if (!ok) throw new Error(message); };
const record = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const version = x => Number.isSafeInteger(x) && x > 0;
export function validateDirectory(d) {
  require(record(d) && d.schema === 1 && Array.isArray(d.systems), 'Invalid directory');
  const map = new Map();
  for (const s of d.systems) {
    require(record(s) && typeof s.id === 'string' && slug.test(s.id) && s.id !== 'shared' && version(s.version) && Array.isArray(s.links), 'Invalid system');
    require(!map.has(s.id), 'Duplicate system');
    map.set(s.id,s);
  }
  for (const s of map.values()) {
    require(new Set(s.links).size === s.links.length, 'Duplicate route');
    for (const link of s.links) require(typeof link === 'string' && link !== s.id && map.get(link)?.links.includes(s.id), 'Invalid route');
  }
  return d;
}
export function validateDefinitions(entries, namespace, available = new Map()) {
  require(Array.isArray(entries) && typeof namespace === 'string' && slug.test(namespace), 'Invalid definitions');
  const map = new Map(available);
  for (const e of entries) {
    require(record(e) && typeof e.id === 'string' && idPattern.test(e.id) && e.id.startsWith(namespace + ':') && kinds.includes(e.kind) && version(e.version) && record(e.data) && Array.isArray(e.refs), 'Invalid definition');
    require(!map.has(e.id), 'Duplicate definition: ' + e.id);
    map.set(e.id,e);
  }
  for (const e of entries) for (const ref of e.refs) {
    require(record(ref) && typeof ref.id === 'string' && kinds.includes(ref.kind) && map.get(ref.id)?.kind === ref.kind, 'Invalid reference in ' + e.id);
  }
  return map;
}
export function validateRegion(p, directory, shared = []) {
  validateDirectory(directory);
  require(record(p) && p.schema === 1 && typeof p.id === 'string' && p.id !== 'shared' && directory.systems.some(s => s.id === p.id && s.version === p.version), 'Invalid region identity/version');
  return validateDefinitions(p.definitions,p.id,validateDefinitions(shared,'shared'));
}
