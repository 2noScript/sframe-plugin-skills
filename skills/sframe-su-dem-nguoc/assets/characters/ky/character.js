import {makeRig} from './rig/parts.js'
import {portrait} from './appearance/portrait.js'
import {coat,gesture} from './appearance/costume.js'
import {performanceAt} from './behavior/performance.js'
export function drawKy(c,t,cue,sound,hit){
 if(!cue||t<cue.start||t>=cue.end)return
 const pose=performanceAt(t,cue,sound)
 if(!pose.entry)return
 const {joint,part}=makeRig(c,hit)
 function fill(color,stroke,width,shape){
  if(color&&color!=='none'){c.fillStyle=color;shape?c.fill(shape):c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;shape?c.stroke(shape):c.stroke()}
 }
 const g={c,group:joint,
  path(d,color,stroke,width){fill(color,stroke,width,new Path2D(d))},
  oval(x,y,w,h,...paint){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);fill(...paint)},
  line(x,y,u,v,color,width){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);fill(null,color,width)}
 }
 joint(cue.x+110*(1-pose.entry),cue.y+pose.breath,cue.scale,0,()=>{
  c.lineCap='round';c.lineJoin='round';c.globalAlpha=pose.entry
  part('ky',[-342,-221,612,745])
  coat(g,pose,part)
  joint(pose.gaze*9,pose.jaw*3,1,pose.tilt,()=>portrait(g,pose,part))
  gesture(g,pose,cue.action,part)
 })
}
