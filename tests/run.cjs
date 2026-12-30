// Run from any directory. No npm dependencies are required.
const {spawnSync} = require('node:child_process')
const path = require('node:path')
const root = path.resolve(__dirname, '..')
const fs = require('node:fs')
const tracks = ['0', 'stage1', 'stage2', 'stage3', 'stage4', 'stage5', 'bonus', 'damage', 'hit', 'miss', 'pickup', 'win']
for(const track of tracks){
  if(!fs.statSync(path.join(root,'audio',track+'.mp3')).size) throw Error('Empty audio file '+track)
}
for(const name of ['edge','bedtime','stick','playtests','regress']){
  console.log('\nRunning', name)
  const stress = process.argv.includes('--stress')
  const run = spawnSync(process.execPath, ['tests/'+name+'.cjs','index.html'], {
    cwd:root, stdio:'inherit',
    env:{...process.env,MATCHES:stress?'1000':'4',DT:stress?'0.25':String(1/60)}
  })
  if(run.error) throw run.error
  if(run.status!==0) process.exit(run.status||1)
}
