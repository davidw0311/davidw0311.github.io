'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {createRoom, applyCommand, publicView} = require('../src/one-night/engine');
const {simulate} = require('./one-night-simulator');
const presets = require('../../public/assets/one-night/presets.json');
const now = 1800000000000;
const send = (r, actor, type, fields = {}) => applyCommand(r, actor, {type, expectedPhaseId:r.phase.id, ...fields}, now);
function game() {
 const r=createRoom({code:'TEST',hostId:'a0',hostName:'Host',now});
 for(let i=1;i<8;i++)send(r,`a${i}`,'requestJoin',{name:`Person ${i}`});
 send(r,'a0','reorderSeats',{seatIds:r.seats.map(s=>s.id).reverse()});
 const roles=['seer','dreamWolf','minion','robber','troublemaker','mysticWolf','villager','werewolf'];
 send(r,'a0','configure',{roleDeck:[...roles,'drunk','tanner','insomniac']});
 send(r,'a0','start');
 r.seats.forEach((s,i)=>{s.originalRoleId=s.nightRoleId=roles[i];r.cards[s.id].roleId=roles[i];});
 return r;
}
function wolves(r) {
 for(const seat of r.seats)send(r,seat.actorId,'ready');
 send(r,'a0','startNight');send(r,'a0','narrationDone');
}
for(const stale of [false,true])test(`eight-player Dream Wolf pack uses table numbers after reorder, stale cache=${stale}`,()=>{
 const r=game();
 if(stale)r.seats.forEach((s,i)=>{s.number=8-i;});
 wolves(r);
 for(const index of [5,7]){
  const v=publicView(r,r.seats[index].actorId,now);
  assert.deepEqual(v.seats.map(s=>s.number),[1,2,3,4,5,6,7,8]);
  const expected=index===5?'#2, #8':'#2, #6';
  assert.equal(v.me.knowledge.at(-1).text.en,`Original wolves: ${expected}.`);
  assert.equal(v.me.knowledge.at(-1).text.zh,`起始狼人：${expected}。`);
 }
 // Dream Wolf sleeps: it must not receive secret teammates or block the turn.
 assert.equal(publicView(r,r.seats[1].actorId,now).me.action,null);
 assert.deepEqual(publicView(r,r.seats[1].actorId,now).me.knowledge,[]);
 const old=r.seats[5].actorId,id=r.seats[5].id;
 send(r,old,'leave');send(r,'new-device','requestJoin',{name:'Replacement'});
 send(r,'a0','approveJoin',{requestId:r.requests[0].id,replaceSeatId:id});
 const v=publicView(r,'new-device',now);
 assert.equal(v.seats.find(s=>s.id===v.me.seatId).number,6);
 assert.equal(v.me.knowledge.at(-1).text.en,'Original wolves: #2, #8.');
 assert.equal(publicView(r,old,now).me,null);
});
for(const preset of presets)test(`${preset.id}: every selectable target matches its table number through a complete round`,()=>{
 const baseline=simulate(preset, 977, {reorder:true});
 assert.equal(simulate(preset, 977, {reorder:true,staleNumbers:true}).fingerprint,baseline.fingerprint,'private clues, actions, results and recap must not depend on cached numbers');
});

const {catalogue}=require('../src/one-night/engine');
for(const role of catalogue)test(`${role.id}: eight-player interactions ignore stale seat-number metadata`,()=>{
 const deck=[role.id,...(role.id==='mason'?['mason']:[])];
 for(const id of ['werewolf','dreamWolf','minion','seer','robber','troublemaker','insomniac','drunk','tanner','sentinel','villager'])if(!deck.includes(id)&&deck.length<11)deck.push(id);
 const preset={id:`number-audit-${role.id}`,players:8,roles:deck};
 for(const seed of [977,978])assert.equal(simulate(preset,seed,{staleNumbers:true}).fingerprint,simulate(preset,seed).fingerprint);
});
