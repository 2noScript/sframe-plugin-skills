import {palette} from './portrait.js'
export function coat(g,pose,part){
 const {path:p,line:l,oval:o}=g
 const {ink,face,shadow,coat,rim,gold,cloth}=palette
 part('body',[-168,136,336,391])
 p('M-81 84L82 74L84 156L147 185L182 527H-140L-149 185L-78 162Z',coat,ink,7)
 p('M-81 89L83 77L76 177L-36 239L-81 164Z',shadow,ink,4)
 p('M-126 165L-84 103L-22 219L-5 526H-83L-155 289Z','#082332')
 p('M-53 216L71 186L45 527H-49Z','#f6d997',ink,5)
 p('M-39 256L24 249L13 489Z','#cb874a')
 p('M66 155L126 113L163 186L113 257L136 269L26 439L4 521H-28Z','#0a2634',ink,6)
 p('M65 177L125 124L141 153L90 173L35 337Z',rim)
 p('M-85 123L-150 125L-119 233L-152 241L-21 437L-35 340Z',coat,ink,5)
 l(-141,140,-102,221,gold,5)
 for(let y=340;y<525;y+=72)o(61,y,8,8,gold,ink,2)
 part('leftArm',[123,176,147,353])
 p('M136 175Q224 185 229 262L267 485L225 530H153L170 367L124 255Z',coat,ink,7)
 p('M147 181Q223 192 222 268L246 412L212 336L201 231Z',rim)
 p('M162 275L178 410L216 382L183 440L244 448L226 526H149Z','#081b27')
 p('M128 246L-71 476L-68 517L154 267Z','#854125',ink,6)
 l(133,259,-57,481,gold,4)
 p('M60 301L88 322L55 362L25 339Z','none',gold,9)
 part('scarf',[-125,93,276,211])
 p('M-89 117Q-161 189 -12 268L97 191L107 95Q-21 222 -89 117Z',cloth,ink,6)
 p('M-114 146Q-63 202 109 114Q124 192 -39 250Q-109 230 -114 146Z',cloth,ink,5)
 p('M-109 164Q-12 225 100 128Q40 223 -43 230Z','#a71920')
 p('M-91 170Q-17 201 77 146Q45 201 -91 170','#ff8042')
 p('M51 208Q125 184 105 136Q164 146 129 229L81 245Z','#be251b',ink,5)
 p('M102 221Q158 237 155 303L130 286L113 301L87 237Z',cloth,ink,4)
}
export function gesture(g,pose,action,part){
 const {path:p,line:l,oval:o,group}=g
 const {ink,face,shadow,coat,rim,gold,light}=palette
 const point=action==='point',inspect=action==='inspect'
 const x=-210-108*pose.emphasis-33*pose.lift
 const y=272-135*pose.lift-108*pose.emphasis+pose.beat*8
 part('rightArm',[-228,178,113,300])
 p('M-120 181Q-195 172 -214 283L-235 408Q-150 513 -119 380L-96 234Z',coat,ink,6)
 p('M-123 180Q-184 180 -209 267L-178 240Z',gold)
 const angle=Math.atan2(x+177,409-y)
 const len=Math.hypot(x+177,y-409)
 group(-177,409,1,angle,()=>{
  part('forearm',[-63,-len,126,len+52])
  p('M-61 0Q-5 98 60 0L43 '+(-len)+'H-45Z',coat,ink,7)
  p('M-57 -3Q-22 54 52 3L29 -52L-23 -32Z','#0a2531')
  l(-57,-3,-42,-len,gold,5)
  l(-54,-len+14,52,-len+14,ink,37)
  l(-50,-len+12,50,-len+12,'#964525',20)
  o(25,-len+12,6,6,gold)
 })
 group(x,y,1,inspect?-.29:point?.4*pose.emphasis:.07,()=>{
  if(inspect){
   part('lens',[-102,-269,204,285])
   l(0,-89,0,5,ink,34);l(0,-89,0,5,gold,21)
   o(0,-166,99,99,'#092b34eb',ink,8);o(0,-166,90,90,'#f5a13954',gold,11)
   o(0,-166,78,78,'#ffcc6222',light,3)
   p('M-66 -182Q-54 -231 3 -230Q-35 -216 -66 -182',light)
   p('M12 -196L20 -174L42 -167L20 -160L12 -138L5 -160L-16 -167L5 -174Z','#fff4ba')
  }
  part('hand',[point?-138:-48,-96,point?181:96,101])
  if(point)p('M-34 -17L-57 -50L-131 -73Q-149 -91 -121 -93L-17 -75L28 -61L34 -29L15 -1Z',face,ink,5)
  else p('M-36 -6L-44 -58L-25 -86L19 -83L39 -50L36 -12Z',face,ink,5)
  for(let i=0;i<3;i++)o(-12+i*4,-54+i*19,31-i*3,13,face,ink,3)
  p('M32 -13Q56 -49 18 -78Q-15 -79 4 -52L17 -35',face,ink,4)
 })
}
