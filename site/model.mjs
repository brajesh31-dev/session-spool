const id=x=>typeof x==='string'&&/^[a-z0-9-]+$/.test(x);
const unique=xs=>new Set(xs).size===xs.length;
export function validate(s){if(!s||!id(s.id)||!Array.isArray(s.rooms)||!Array.isArray(s.slots)||!Array.isArray(s.sessions)||s.rooms.length<1||s.rooms.length>3||s.slots.length<1||s.slots.length>4||s.sessions.length<1||s.sessions.length>7)throw Error('Invalid scenario bounds');
 for(const xs of [s.rooms,s.slots,s.sessions])if(!xs.every(x=>id(x.id)&&typeof x.title==='string'&&x.title)||!unique(xs.map(x=>x.id)))throw Error('Invalid record identifiers');
 for(const r of s.rooms)if(!Array.isArray(r.features)||!r.features.every(id)||!unique(r.features))throw Error('Invalid room features');
 for(const t of s.slots)if(typeof t.break!=='boolean')throw Error('Invalid slot');
 const times=s.slots.filter(x=>!x.break).map(x=>x.id);for(const x of s.sessions)if(!id(x.track)||!Array.isArray(x.requires)||!x.requires.every(id)||!Array.isArray(x.allowed)||!x.allowed.length||!unique(x.allowed)||!x.allowed.every(t=>times.includes(t))||!Number.isInteger(x.priority)||x.priority<1||x.priority>4)throw Error('Invalid session');
 return s}
export function options(s,disabled,sessionId){const x=s.sessions.find(x=>x.id===sessionId);if(!x)throw Error('Unknown session');return s.slots.filter(t=>!t.break&&x.allowed.includes(t.id)).flatMap(t=>s.rooms.filter(r=>!disabled.includes(r.id)&&x.requires.every(f=>r.features.includes(f))).map(r=>({slot:t.id,room:r.id})))}
const same=(a,b)=>a.slot===b.slot&&a.room===b.room;
function compatible(s,placements,id,p){const session=s.sessions.find(x=>x.id===id);return Object.entries(placements).every(([k,q])=>q.slot!==p.slot||(q.room!==p.room&&s.sessions.find(x=>x.id===k).track!==session.track))}
export function verifyLocks(s,disabled,locks){validate(s);if(!Array.isArray(disabled)||!unique(disabled)||disabled.some(d=>!s.rooms.some(r=>r.id===d)))throw Error('Unknown or duplicate disabled room');
 const placed={};for(const [k,p] of Object.entries(locks)){if(!p||!options(s,disabled,k).some(q=>same(p,q))||!compatible(s,placed,k,p))throw Error('Locked placement conflicts or is unavailable');placed[k]=p}return placed}
export function solve(s,disabled=[],locks={},objective='count'){if(!['count','priority'].includes(objective))throw Error('Unknown objective');const start=verifyLocks(s,disabled,locks),items=[...s.sessions].sort((a,b)=>a.id<b.id?-1:1),todo=items.filter(x=>!Object.hasOwn(start,x.id));let best=null,visited=0;
 function compare(a,b){if(!b)return true;const [first,second]=objective==='count'?['count','priority']:['priority','count'];return a[first]>b[first]||(a[first]===b[first]&&(a[second]>b[second]||(a[second]===b[second]&&a.signature<b.signature)))}
 function walk(i,placed){if(i===todo.length){visited++;const ids=Object.keys(placed),candidate={placements:{...placed},count:ids.length,priority:items.reduce((n,x)=>n+(Object.hasOwn(placed,x.id)?x.priority:0),0),signature:items.map(x=>Object.hasOwn(placed,x.id)?placed[x.id].slot+'/'+placed[x.id].room:'~').join('|')};if(compare(candidate,best))best=candidate;return}const x=todo[i];for(const p of options(s,disabled,x.id)){if(!compatible(s,placed,x.id,p))continue;placed[x.id]=p;walk(i+1,placed);delete placed[x.id]}walk(i+1,placed)}
 walk(0,{...start});return {...best,visited,unplaced:items.filter(x=>!Object.hasOwn(best.placements,x.id)).map(x=>x.id)}}
export function initial(s){validate(s);return {disabled:[],locks:{},previous:null}}
function modify(s,state,next){verifyLocks(s,next.disabled,next.locks);return {...next,previous:{disabled:state.disabled,locks:state.locks}}}
export function toggleRoom(s,state,id){return modify(s,state,{disabled:state.disabled.includes(id)?state.disabled.filter(x=>x!==id):[...state.disabled,id],locks:state.locks})}
export function lock(s,state,id,p){return modify(s,state,{disabled:state.disabled,locks:{...state.locks,[id]:p}})}
export function unlock(s,state,id){if(!Object.hasOwn(state.locks,id))return state;const locks={...state.locks};delete locks[id];return modify(s,state,{disabled:state.disabled,locks})}
export function undo(state){return state.previous?{...state.previous,previous:null}:state}
