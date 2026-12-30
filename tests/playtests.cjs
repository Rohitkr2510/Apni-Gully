const fs=require('fs'),assert=require('assert/strict')
const mock=fs.readFileSync('tests/regress.cjs','utf8').split('function test(){')[0]
const suite=()=>{
let count=0;const check=(value,label)=>{assert.ok(value,label);count++}
function launch(i){home();$('cards').children[i].onclick();$('go').onclick();check(state==='run'&&!$('stage').inert,'playable')}
const tick=()=>update(1/60)
for(let d=0;d<4;d++){
 selectDifficulty(d);check(difficulty===d,'difficulty '+d)
 for(let i=0;i<5;i++){
 launch(i)
 for(let j=0;j<125;j++)tick()
 pause();let before=t;check($('stage').inert,'pause');$('go').onclick();check(state==='run'&&before===t&&!$('stage').inert,'resume')
 let auto=null
 while(state==='run'){
  if(i===3)held=room.isSafe
  else {
  if(i===1)auto=targets[0]
  if(i===4)auto=targets.length>=3?center:closest(me,items.filter(q=>q.cd<=0))||center
  if(i===0)auto=spots.map(at).sort((a,b)=>dist(b,closest(b,dogs))-dist(a,closest(a,dogs)))[0]
  if(i===2){held=true;auto=!ammo&&!needExit?center:at(spots[Math.floor(t/4)%8])}
  if(dist(me,auto)<38){stick=null;press=i===1||i===4}
  else{
   let q={x:me.x,y:me.y,way:me.way,until:me.until}
   seek(q,auto,1);me.way=q.way;me.until=q.until;stick={u:q.x-me.x,v:q.y-me.y}
  }
  if(i===0&&dist(me,closest(me,dogs))<60&&ammo&&!drops.length)press=true
  }
  tick();check(free(me.x,me.y),'position');check(ammo>=0&&pts>=0,'budget')
 }
 console.log(levels[d],i,pts,t.toFixed(2))
 check(pts>0,'score '+i);check(!$('result').hidden&&$('meter').value<=100,'scorecard')
 $('go').onclick();check($('result').hidden,'clear result');$('go').onclick();check(!pts&&zoom===1,'reset');pause()
 }
}
launch(2);for(let j=0;j<130;j++)tick();let initial=ammo;press=true;held=false;tick();check(ammo===initial-1,'single tap')
fit(1.65);check(zoom===1.65,'zoom');portrait.matches=true;orient();check(state==='menu'&&$('go').textContent==='Resume in portrait','portrait pause');portrait.matches=false;orient();$('resumeFit').onclick();check(zoom===1&&state==='run','fit')
localStorage.getItem=localStorage.setItem=()=>{throw Error('private')};home();launch(4);check(best(4)===0,'private')
console.log(count+' checks')
}
new Function('require','suite',mock+"\nnew Function('assert',gameJS.replace('return {draw,update,get score()', 'return {draw,update,get isSafe(){return mode===\"safe\"},get score()')+';('+suite.toString()+')()')(assert)")(require,suite)
