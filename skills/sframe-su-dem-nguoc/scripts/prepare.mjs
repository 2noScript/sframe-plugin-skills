import {readFileSync,writeFileSync,cpSync,existsSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {fileURLToPath} from 'node:url'
const [target,plan,voice]=process.argv.slice(2)
if(!voice) throw Error('Usage: node prepare.mjs <comp> <blocking.json> <mono-s16le-48000.pcm>')
const dir=resolve(target)
const track=readFileSync(voice)
const schedule=JSON.parse(readFileSync(plan,'utf8'))
const hz=25, step=48000/hz
let end=0
for(const cue of schedule){
 if(!['inspect','point','address'].includes(cue.action)||![cue.x,cue.y,cue.scale,cue.start,cue.end].every(Number.isFinite)||cue.scale<=0||cue.start<end||cue.end<=cue.start||cue.end*96000>track.length)throw Error('Invalid cue '+JSON.stringify(cue))
 end=cue.end
 let levels=''
 for(let i=Math.round(cue.start*48000);i<cue.end*48000;i+=step){
  let power=0
  for(let j=i;j<i+step&&j<cue.end*48000&&2*j+1<track.length;j++)power+=track.readInt16LE(j*2)**2
  const level=Math.max(0,Math.sqrt(power/step)-115)
  levels+=Math.min(15,Math.round(15*Math.sqrt(level/4600))).toString(16)
 }
 cue.sound={start:cue.start,hz,levels}
}
const dest=join(dir,'characters/ky')
if(!existsSync(join(dir,'index.html')))throw Error('Missing Comp index.html')
if((existsSync(dest)||existsSync(join(dir,'ky-cues.js')))&&!process.argv.includes('--replace-ky'))throw Error('Review local edits before supplying --replace-ky')
cpSync(fileURLToPath(new URL('../assets/characters/ky/',import.meta.url)),dest,{recursive:true})
writeFileSync(join(dir,'ky-cues.js'),'export const cues='+JSON.stringify(schedule,null,2)+'\n')
