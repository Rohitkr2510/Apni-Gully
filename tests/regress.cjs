// Deterministic simulation checks. Not a browser, performance, network or human-fun test.
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8');
const gameJS=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(g=>g[1]).join('\n');
const N=+(process.env.MATCHES||1000),dt=+(process.env.DT||.25);
let seed=8373;
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
let noop=()=>{},mock=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>1:k==='children'?[]:k==='then'?undefined:mock,apply:()=>mock,construct:()=>mock})
let els={},el=()=>({dataset:{},style:{},children:[],getContext:()=>mock,append(b){this.children.push(b)},setAttribute:noop,close:noop,addEventListener:noop,firstChild:mock,focus:noop,animate:()=>({}),classList:mock})
Object.assign(globalThis,{document:{getElementById:id=>els[id]??=el(),createElement:el,querySelectorAll:()=>[],addEventListener:noop,body:mock},Audio:mock,AudioContext:mock,fetch:()=>new Promise(()=>{}),window:globalThis,visualViewport:mock,addEventListener:noop,matchMedia:()=>({matches:false}),requestAnimationFrame:noop,localStorage:{getItem:noop,setItem:noop},scrollTo:noop})
Object.assign(globalThis,{innerWidth:960,innerHeight:540,location:{hash:"",search:""},window:globalThis})
if(!globalThis.navigator)globalThis.navigator={};
document.querySelector=()=>mock;document.documentElement=mock
const records={};localStorage.getItem=k=>records[k];localStorage.setItem=(k,v)=>records[k]=String(v)
const oldEl=el;el=()=>({...oldEl(),click(){this.onclick()},showModal:noop,querySelector:()=>mock,getBoundingClientRect:()=>({width:960,height:540})})
function test(){
 const go=()=>$('go').onclick()
 const check=(cond,msg)=>assert.ok(cond,msg+' [game='+mode+' t='+t+' score='+pts+']')
 const difficultyCount=typeof selectDifficulty==='function'?4:1
 const setDiff=i=>{if(difficultyCount>1)selectDifficulty(i%4)}
 console.log('Difficulty variants:',difficultyCount,'dt:',dt,'rounds per game:',N);
 for(let i=0;i<8;i++){pick(i);check(avatar===i,'avatar')}
 function quick(i){home();$('cards').children[i].onclick();go();check(state==='run'&&mode===i&&pts===0,'start')}
 function clickItem(q){me.x=q.x;me.y=q.y;press=true;update(1/60)}
 for(let di=0;di<difficultyCount;di++){
  setDiff(di)
  for(let i=0;i<5;i++){
   quick(i);t=.2;draw()
   if(i===3){
    for(let k=0;k<2500&&!guard;k++)update(1/60)
    check(guard,'earned save');held=true
    for(let k=0;k<1000&&guard;k++)update(1/60)
    check(!guard,'consumed save')
    continue
   }
   t=2;update(1/60);check(star,'star');clickItem(star);check(active>0&&!star,'boost')
   if(!i){
    drops=[];dogs[0].x=me.x;dogs[0].y=me.y;let hp=hearts
    update(1/60);check(hearts===hp,'shield');active=0;immune=0;update(1/60);check(hearts===hp-1,'unshielded damage')
    ammo=0;press=true;update(1/60);check(ammo>=0&&!drops.length,'empty biscuits')
   }
   if(i===1){
    for(let j=0;j<4;j++){check(ammo>=targets[0].price,'within budget');clickItem(targets[0])}
    check(pts>0&&targets.length===4&&!basket.length,'shopping reset')
   }
   if(i===2){
    held=true;let before=ammo;update(1/60);check(before===ammo,'unlimited spray');held=false
    active=0;ammo=0;needExit=false;Object.assign(me,center);update(1/60);check(ammo>0,'tap')
    ammo=0;update(1/60);check(ammo===0,'tap camping')
   }
   if(i===4){
    targets=['Naan'];clickItem(center);let doubled=pts;check(active===0&&targets.length===0,'buff consumed')
    targets=['Naan'];clickItem(center);check(doubled===2*(pts-doubled),'double points')
   }
  }
 }
 console.log('Power checks passed')
 let stats=Array.from({length:5},()=>({n:0,min:Infinity,max:0,timeouts:0}))
 for(let j=0;j<N;j++){
  home();setDiff(j);$('party').onclick()
  for(let i=0;i<5;i++){
   go();check(state==='run'&&mode===i&&pts===0&&!guard&&!active,'party start')
   if(j<4){update(1/60);let saved=t;held=press=true;pause();check(state==='menu'&&!held&&!press,'pause');go();check(state==='run'&&t===saved,'resume')}
   for(let k=0;k<Math.ceil(65/dt)&&state==='run';k++){
    if(i===0&&j%10===0)immune=100
    if(i===3)held=Math.random()<.6
    else if(i===2)held=true
    else if(k%6===0&&t>0){
     const target=i===1?targets[0]:i===4?(targets.length===3?center:items.find(it=>it.cd<=0)):star
     if(target&&j%2===0){me.x=target.x;me.y=target.y}
     press=true
    }
    if(k%5===0)stick={u:Math.random()*2-1,v:Math.random()*2-1}
    update(dt)
    if(!(Number.isFinite(pts)&&pts>=0&&ammo>=0&&hearts>=0&&me.x>=24&&me.x<=936&&me.y>=103&&me.y<=514))check(false,'invalid game state')
   }
   check(state==='menu'&&rounds.length===i+1&&rounds[i]>=0&&rounds[i]<=100,'party result')
   let s=stats[i];s.n++;s.min=Math.min(s.min,pts);s.max=Math.max(s.max,pts);if(t>=60)s.timeouts++
   go()
  }
  check(!rounds.length&&state==='menu'&&mode===0,'party replay')
  if(j===0){go();check(state==='run'&&!pts,'replay start');pause()}
 }
 console.table(stats)
 console.log('Passed',5*N,'rounds. Synthetic actions, forced pickups and occasional immunity. Scores are NOT balance measurements.')
}
new Function('assert','N','dt', gameJS+'\n;('+test.toString()+')();')(assert,N,dt)
