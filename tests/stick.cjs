const fs=require('fs');
const pre=fs.readFileSync('tests/regress.cjs','utf8').split('function test(){')[0].replace("matchMedia:()=>({matches:false})","matchMedia:q=>({matches:q.includes('coarse')})")
function mobile(){
 const stage=$('pad'),act=$('act'),go=()=>$('go').onclick()
 stage.setPointerCapture=act.setPointerCapture=()=>{}
 stage.getBoundingClientRect=()=>({width:100,height:100,left:20,top:160});stage.clientWidth=100
 const finger=(pointerId,clientX,clientY)=>({currentTarget:stage,pointerId,clientX,clientY,stopPropagation(){},target:{closest:()=>null}})
 const first=finger(1,70,210),second=finger(2,580,240)
 let tests=0
 function check(b,label){assert.ok(b,label+' game '+mode); tests++}
 for(let d=0;d<4;d++){
 unlocked=true;selectDifficulty(d)
 for(let i=0;i<5;i++){
 home();portrait.matches=true;$('cards').children[i].onclick();check($('go').textContent==='Play in portrait','rotate prompt')
 portrait.matches=false;orient();check($('go').textContent==='Start round','landscape');go()
 for(let k=0;k<130;k++)update(1/60)
 const x=me.x
 stage.onpointerdown(first);stage.onpointermove(finger(1,114,210))
 act.onpointerdown(second);check(held,'second finger')
 for(let k=0;k<8;k++)update(1/60)
 if(i!==3)check(me.x>x,'drag move')
 else check(pts>0&&!stick,'hold score')
 if(!i)check(ammo===1,'biscuit')
 if(i===2)check(ammo<12,'fire')
 act.onpointerup(second);stage.onpointerup(second);check(!held&&(i===3||stick?.id===1),'release action preserves movement')
 stage.onpointercancel(first);check(!stick,'cancel drag')
 act.onpointerdown(second);act.onpointercancel(second);check(!held&&!press,'cancel action')
 stage.onpointerdown(first);act.onpointerdown(second)
 let before=t;portrait.matches=true;orient();check(state==='menu'&&!stick&&!held&&!press,'rotate clears inputs')
 portrait.matches=false;orient();go();check(t===before&&state==='run','resume')
 stage.onpointerdown(first);stage.onlostpointercapture(first);check(!stick,'release lost drag')
 act.onpointerdown(second);act.onlostpointercapture(second);check(!held,'release lost action')
 onblur();check(state==='menu'&&!held&&!stick,'blur')
 $('back').onclick();check(state==='home','home')
 }}
 console.log('Passed',tests,'synthetic input assertions')
}
new Function('require','mobile',pre+"\nnew Function('assert',gameJS+';('+mobile.toString()+')()')(assert)")(require,mobile)
