const fs=require("fs"),assert=require('assert/strict')
const src=fs.readFileSync(process.argv[2]||'index.html','utf8')
const js=src.includes('<script>')?src.slice(src.indexOf('const hazardDeck'),src.indexOf('function drawHazards')):src
const script=()=>{
let mode,t,events,me,targets,ammo,dodgeBonus,pts,immune,shield,level,adapt,cfg,impacts,points,storm
const protectedNow=()=>shield,danger=()=>{impacts++;return true},reward=()=>points++,cue=()=>{},say=()=>storm++
let cases=0
for(mode=0;mode<=4;mode++){
 for(let rank=0;rank<=3;rank++){
 cfg={warning:[2,1.5,1,.7][rank],interval:[10,7,5,3][rank],speed:[.75,1,1.25,1.5][rank],cap:[2,3,4,5][rank]};level=0;adapt=1
 if(mode===3){resetHazards();t=55;runHazards(.02);assert.equal(events.length,0);cases++;continue}
 for(let variant=0;variant<3;variant++)for(let sign of [-1,1])for(let test of ['damage','immune','shield','near','far']){
   resetHazards();hazardIndex=variant;me={x:480,y:283};targets=['food'];ammo=1;immune=test==='immune'?1:0;shield=test==='shield';impacts=dodgeBonus=pts=points=0
   let rng=Math.random;Math.random=()=>.85;t=3;runHazards(1/60);Math.random=rng
   let e=events[0];assert(e.age<0);assert.equal(e.name,hazardDeck[mode][variant][0]);e.from=sign;hazardNext=Infinity
   if(test==='near')me.y+=e.h+4
   if(test==='far')me.y+=e.h+45
   while(events.length){if(test==='near')me.y=e.lane+e.h+4+(e.name==='Kite'?Math.sin((e.age+1/60)*4)*12:e.name==='Waiter'?Math.sin((e.age+1/60)*7)*7:0);t+=1/60;runHazards(1/60);if(e.age<0)assert.equal(impacts,0);assert(t<20)}
   assert.equal(impacts,+(test==='damage'));assert.equal(targets.length,+(mode!==4||test!=='damage'));assert.equal(ammo,+(mode!==2||test!=='damage'))
   assert.equal(dodgeBonus,test==='near'?10:0);assert.equal(pts,mode?dodgeBonus:0);assert.equal(points,dodgeBonus/10);cases++
 }
 if(mode===2){storm=0;t=50;resetHazards();runHazards(.01);assert.equal(storm,1);assert(events.every(e=>e.storm&&e.age<0));assert.equal(events.length,2);cases++}
 }}
console.log(cases,'hazard scenarios passed')
}
new Function('assert',js+'\n'+script.toString().split('=>{').slice(1).join('=>{').trim().slice(0,-1))(assert)
