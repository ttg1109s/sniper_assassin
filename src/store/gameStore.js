import { create } from 'zustand';
const IDS=['relay-north','relay-yard','relay-crane'];
const makeRelays=()=>IDS.map((id,i)=>({id,disabled:false,progress:0,label:['NORTH UPLINK','BERTH CONTROL','CRANE CONTROL'][i]}));
const INITIAL={phase:'title',mode:'campaign',difficulty:'standard',score:0,ammo:30,reserve:120,health:100,relays:makeRelays(),kills:0,eliminatedEnemies:[],scopeEnabled:false,aiming:false,locked:false,fireVersion:0,reloading:false,alert:0,completed:false,failed:false,hitMarker:0,moveX:0,moveY:0,nearRelay:null,cutProgress:0,cutting:false,jumpVersion:0,extracted:false,sprinting:false,crouching:false,sensitivity:1,volume:.7,fov:76};
export const useGameStore=create((set,get)=>({
 ...INITIAL,
 startMission:(mode='campaign',difficulty='standard')=>set({phase:'playing',mode,difficulty}),
 setPhase:phase=>set({phase,locked:false}),setLocked:locked=>set({locked}),
 setMove:(moveX,moveY)=>set({moveX,moveY}),setAim:aiming=>set({aiming,scopeEnabled:aiming}),
 toggleScope:()=>set(s=>({aiming:!s.aiming,scopeEnabled:!s.aiming})),
 setSprint:sprinting=>set({sprinting}),setCrouch:crouching=>set({crouching}),
 requestFire:()=>set(s=>({fireVersion:s.fireVersion+1})),
 setNearRelay:nearRelay=>{if(get().nearRelay!==nearRelay)set({nearRelay});},
 setCutProgress:cutProgress=>set({cutProgress:Math.min(1,cutProgress)}),setCutting:cutting=>set({cutting}),requestJump:()=>set(s=>({jumpVersion:s.jumpVersion+1})),
 setAlert:alert=>set({alert:Math.max(0,Math.min(100,alert))}),
 spendRound:()=>{const s=get();if(s.ammo<=0||s.reloading||s.phase!=='playing'||s.failed||s.completed)return false;set({ammo:s.ammo-1});return true;},
 reload:()=>{const s=get();if(s.reloading||s.ammo===30||s.reserve<=0||s.phase!=='playing')return;set({reloading:true});window.setTimeout(()=>{const c=get(),n=Math.min(30-c.ammo,c.reserve);set({ammo:c.ammo+n,reserve:c.reserve-n,reloading:false});},1750);},
 registerHit:()=>set(s=>({hitMarker:s.hitMarker+1})),
 disableRelay:id=>set(s=>{if(s.relays.find(r=>r.id===id)?.disabled)return s;const relays=s.relays.map(r=>r.id===id?{...r,disabled:true,progress:1}:r);return{relays,score:s.score+500,cutProgress:0,nearRelay:null,alert:Math.max(0,s.alert-12)};}),
 eliminateEnemy:id=>set(s=>s.eliminatedEnemies.includes(id)?s:{eliminatedEnemies:[...s.eliminatedEnemies,id],kills:s.kills+1,score:s.score+(id.startsWith('gull')?150:200),hitMarker:s.hitMarker+1}),
 damagePlayer:amount=>set(s=>{const health=Math.max(0,s.health-amount);return{health,failed:health===0,phase:health===0?'debrief':s.phase,locked:health===0?false:s.locked};}),
 extract:()=>set(s=>s.relays.every(r=>r.disabled)?{completed:true,extracted:true,phase:'debrief',locked:false,score:s.score+1000}:{}),
 resetGame:()=>set({...INITIAL,relays:makeRelays()}),
 updateSettings:settings=>set(s=>({...s,...settings}))
}));
