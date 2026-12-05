import { create } from 'zustand';
const RELAYS=['relay-north','relay-yard','relay-crane'];
const INITIAL={score:0,ammo:5,reserve:25,health:100,relays:RELAYS.map(id=>({id,disabled:false})),kills:0,eliminatedEnemies:[],scopeEnabled:false,locked:false,fireVersion:0,reloading:false,alert:0,completed:false,failed:false,hitMarker:0,moveX:0,moveY:0};
export const useGameStore=create((set,get)=>({
 ...INITIAL,
 setLocked:locked=>set({locked}),setMove:(moveX,moveY)=>set({moveX,moveY}),toggleScope:()=>set(s=>({scopeEnabled:!s.scopeEnabled})),requestFire:()=>set(s=>({fireVersion:s.fireVersion+1})),setAlert:alert=>set({alert:Math.max(0,Math.min(100,alert))}),
 spendRound:()=>{const s=get();if(s.ammo<=0||s.reloading||s.completed||s.failed)return false;set({ammo:s.ammo-1});return true;},
 reload:()=>{const s=get();if(s.reloading||s.ammo===5||s.reserve<=0)return;set({reloading:true});window.setTimeout(()=>{const c=get(),n=Math.min(5-c.ammo,c.reserve);set({ammo:c.ammo+n,reserve:c.reserve-n,reloading:false});},1450);},
 registerHit:()=>set(s=>({hitMarker:s.hitMarker+1})),
 disableRelay:id=>set(s=>{if(s.relays.find(r=>r.id===id)?.disabled)return s;const relays=s.relays.map(r=>r.id===id?{...r,disabled:true}:r),completed=relays.every(r=>r.disabled);return{relays,score:s.score+500,completed,alert:completed?0:s.alert};}),
 eliminateEnemy:id=>set(s=>s.eliminatedEnemies.includes(id)?s:{eliminatedEnemies:[...s.eliminatedEnemies,id],kills:s.kills+1,score:s.score+(id.startsWith('gull')?150:200),hitMarker:s.hitMarker+1}),
 damagePlayer:amount=>set(s=>{const health=Math.max(0,s.health-amount);return{health,failed:health===0,locked:health===0};}),
 resetGame:()=>set({...INITIAL,relays:INITIAL.relays.map(r=>({...r}))})
}));
