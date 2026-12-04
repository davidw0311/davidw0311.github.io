import test from "node:test";
import assert from "node:assert/strict";
import { classicTableSeats, oneNightTableSeats, pendingDecisions } from "../lib/nightfallPresentation.ts";
import type { GameView as Classic } from "../lib/werewolfClient.ts";
import type { GameView as OneNight } from "../lib/oneNightClient.ts";

const classic = () => ({ status:"playing", day:1, phase:{kind:"voting",step:"sheriff"}, me:{seatId:"a"}, election:{voterIds:["b","c"]}, pendingVoterIds:["c"], seats:[
 {id:"a",name:"Host",connected:true,occupied:true,alive:true,canVote:true,isHost:true,isSheriff:true},
 {id:"b",name:"Bot",connected:false,occupied:true,alive:true,canVote:true,isBot:true},
 {id:"c",name:"Returning",connected:false,occupied:true,alive:true,canVote:true},
 {id:"d",name:"Eliminated",connected:true,occupied:true,alive:false,canVote:false}
 ]}) as unknown as Classic;

test("shared stage counts only eligible sheriff voters, including former candidates in a runoff", () => {
 const view=classic();
 assert.deepEqual(pendingDecisions(view),{kind:"voting",total:2,waiting:[{id:"c",number:3,name:"Returning",isBot:undefined}]});
 view.election!.voterIds=["a","b","c"];view.pendingVoterIds=["a","c"];
 assert.equal(pendingDecisions(view)?.total,3);
 assert.deepEqual(pendingDecisions(view)?.waiting.map(p=>p.number),[1,3]);
 view.phase.step="exile";assert.equal(pendingDecisions(view)?.total,3);
 view.phase.kind="night";assert.equal(pendingDecisions(view),undefined);
});
test("classic table preserves deaths, sheriff, silence, host, speaking and public roles", () => {
 const view=classic();view.seats[2].silenced=true;view.seats[3].roleId="hunter";view.speakerSeatId="a";
 const seats=classicTableSeats(view,"en",id=>id.toUpperCase());
 assert.equal(seats[0].host,true);assert.equal(seats[0].sheriff,true);assert.equal(seats[0].speaking,true);assert.equal(seats[0].mine,true);
 assert.ok(!("offline" in seats[1]));assert.equal(seats[1].isBot,true);
 assert.equal(seats[2].status,"To vote");assert.equal(seats[2].silenced,true);assert.ok(!("offline" in seats[2]));
 assert.equal(seats[3].dead,true);assert.equal(seats[3].status,"Eliminated");assert.equal(seats[3].detail,"HUNTER");
 view.status="finished";view.winner={team:"village",seatIds:["a","d"]};
 const finished=classicTableSeats(view,"zh",id=>id);assert.equal(finished[3].winner,true);assert.equal(finished[3].dead,false);assert.equal(finished[3].status,"获胜");
});
test("One Night renderer exposes only public markers and uses personal winners, not starting cards", () => {
 const view={status:"playing",phase:{kind:"night"},me:{seatId:"a"},hostSeatId:"a",seats:[
 {id:"a",name:"Photo",number:1,photo:"data:image/jpeg;base64,fixture",connected:true,occupied:true,roleId:"robber",originalRoleId:"werewolf",shielded:true,hasArtifact:true},
 {id:"b",name:"Public",number:2,connected:true,occupied:true,revealedRoleId:"seer"}
 ]} as unknown as OneNight;
 const seats=oneNightTableSeats(view,"en",id=>id.toUpperCase());
 assert.equal(seats[0].photo,view.seats[0].photo);assert.equal(seats[0].shielded,true);assert.equal(seats[0].hasArtifact,true);assert.equal(seats[0].status,"You");assert.equal(seats[0].detail,undefined);
 assert.equal(seats[1].status,"SEER");assert.ok(!("originalRoleId" in seats[0]));assert.ok(!("roleId" in seats[0]));
 view.status="finished";view.result={winners:["b"]} as OneNight["result"];
 assert.deepEqual(oneNightTableSeats(view,"zh",id=>id).map(s=>[s.winner,s.status]),[[false,"未获胜"],[true,"获胜"]]);
});
test("readiness and One Night votes retain seat numbers after insertion and include every waiting player without connection signals", () => {
 const view={status:"playing",phase:{kind:"ready"},seats:[{id:"b",number:1,name:"Bot",ready:true,occupied:true,isBot:true,connected:false},{id:"a",number:2,name:"A",ready:false,occupied:true,connected:false}]} as unknown as OneNight;
 assert.equal(pendingDecisions(view)?.total,2);assert.deepEqual(pendingDecisions(view)?.waiting.map(s=>s.number),[2]);
 view.phase.kind="voting";view.pendingVoterIds=["a"];assert.deepEqual(pendingDecisions(view)?.waiting.map(s=>s.id),["a"]);
 view.pendingVoterIds=[];assert.deepEqual(pendingDecisions(view)?.waiting,[]);
});

test("connection changes cannot alter either game's player table or waiting list",()=>{
 const c=classic();c.phase.kind="night";const original=classicTableSeats(c,"en",id=>id);c.seats.forEach(s=>s.connected=!s.connected);assert.deepEqual(classicTableSeats(c,"en",id=>id),original);
 const n={status:"playing",phase:{kind:"ready"},me:{seatId:"a"},seats:[{id:"a",number:1,name:"A",ready:false,occupied:true,connected:true},{id:"b",number:2,name:"B",ready:false,occupied:true,connected:false}]} as unknown as OneNight;
 const seats=oneNightTableSeats(n,"zh",id=>id),waiting=pendingDecisions(n);n.seats.forEach(s=>s.connected=!s.connected);assert.deepEqual(oneNightTableSeats(n,"zh",id=>id),seats);assert.deepEqual(pendingDecisions(n),waiting);assert.ok(waiting!.waiting.every(s=>!("connected" in s)));
});


test("both tables and filtered waiting lists keep full-table numbers for 8–24 players",()=>{
 for(const count of [8,12,16,24]){
  const c=classic();c.seats=Array.from({length:count},(_,i)=>({...c.seats[0],id:`seat-${count-i}`,name:`Person ${i}`,alive:i%2===0,ready:i%3===0}));c.phase.kind="ready";
  const expected=c.seats.map((s,i)=>[s.id,i+1]);
  for(const lang of ["en","zh"] as const)assert.deepEqual(classicTableSeats(c,lang,id=>id).map(s=>[s.id,s.number]),expected);
  assert.deepEqual(pendingDecisions(c)?.waiting.map(s=>[s.id,s.number]),expected.filter((_,i)=>i%3!==0));
  if(count>16)continue;
  const n={...c,seats:c.seats.map((s,i)=>({...s,number:i+1}))} as unknown as OneNight;
  for(const lang of ["en","zh"] as const)assert.deepEqual(oneNightTableSeats(n,lang,id=>id).map(s=>[s.id,s.number]),expected);
  assert.deepEqual(pendingDecisions(n)?.waiting.map(s=>[s.id,s.number]),expected.filter((_,i)=>i%3!==0));
 }
});
