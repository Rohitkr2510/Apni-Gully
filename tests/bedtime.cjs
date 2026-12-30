const a=require('node:assert/strict'),fs=require('fs')
let seed=73; Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const c=new Proxy(function(){},{get:()=>c,apply:()=>c})
const js=fs.readFileSync('index.html','utf8').split('function bedroom(){')[1].split('const $=id')[0].replace(/^/,'function bedroom(){').replace('return {draw,update,','return {inspect:()=>({t,mode,finale,caught,saved,visitor}),draw,update,')
const setup=new Function('cfg','adapt','beep','cue','hurt', 'let colors=[],avatar=0,reduce=false,guard=false,level=0;'+js+';return {b:bedroom(),guard:()=>guard,level:i=>level=i}')
let n=0,maxGuard=0,maxSaved=0
for(let speed of [.65,.75,1,1.25,1.5,1.8])for(let warning of [.7,.85,1,1.25,1.5,2])for(let adapt of [.7,1,1.3])for(let k=0;k<12;k++){
 let losses=0,{b,guard,level}=setup({speed,warning},adapt,()=>{},()=>{},()=>{losses++})
 let sawGuard=0,saved=0,finals=[],dt=k%2?.1:1/60
 while(true){
  let {t,mode,finale,visitor}=b.inspect()
  if(t>=60)break
  level(t>=40?2:t>=20?1:0)
  if(finale&&mode==='look'&&!finals.includes(visitor))finals.push(visitor)
  if(guard()&&!sawGuard)sawGuard=t
  let use=!!sawGuard&&!saved, score=b.score
  b.update(dt,use||mode==='safe')
  if(use&&!guard()){saved=t;a(b.inspect().saved);a(b.score>=score);a.equal(losses,0)}
  if(!k&&mode==='look'&&finale)b.draw(c)
  a.ok(Number.isFinite(b.score)&&b.score>=0)
 }
 a(sawGuard);a(saved);a.equal(losses,0)
 a.deepEqual(finals,['Papa','Mummy']);a.equal(b.inspect().mode,'safe')
 maxGuard=Math.max(sawGuard,maxGuard);maxSaved=Math.max(saved,maxSaved);n++
}
console.log({n,maxGuard,maxSaved})
