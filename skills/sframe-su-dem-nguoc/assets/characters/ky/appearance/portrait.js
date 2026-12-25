export const palette={ink:'#130f1b',face:'#f9ac63',shadow:'#bd5536',light:'#ffdb87',coat:'#13505d',rim:'#53c4c3',cloth:'#ed3920',gold:'#ffb331'}
export function portrait(g,pose,part){
 const {ink,face,shadow,light,coat,rim,cloth,gold}=palette
 const {path:p,oval:o,line:l,group}=g
 part('head',[-142,-157,294,301])
 p('M-116 -58L-54 -138L105 -115L129 -20L110 63L38 128Q9 149 -27 135L-99 80L-121 24Z',face,ink,6)
 p('M-107 -73L-64 -105L-92 48L-32 124L-100 77L-119 24Z',light)
 p('M-108 -68L-49 -112L85 -100L126 -31L103 52L59 89L-9 137L35 126L107 63L132 -18L106 -120L-65 -141Z',shadow)
 p('M-92 78L-25 125L21 115L91 73L37 126L9 136L-23 134Z','#d87740')
 p('M104 -6Q145 -40 145 -3Q139 42 100 47',face,ink,5)
 p('M117 5Q139 -13 129 13L114 26',shadow,ink,3)
 for(const side of [-1,1]){
  const x=side<0?-67:48,y=side<0?0:-8
  const id=side<0?'rightEye':'leftEye'
  const browLift=side<0?pose.brow:2
  part(id,[x-41,y-51-browLift,82,72+browLift])
  group(x,y,1,side<0?.08:-.15,()=>{
   p('M-36 -11Q-4 -29 36 -12L4 12Z','#b45a37')
   if(pose.open>.22){
    g.c.save();g.c.scale(1,pose.open)
    p('M-35 4Q-17 -23 9 -17L35 -8Q2 27 -35 4','#fff1c9',ink,3)
    const pupil=pose.gaze*12-3
    o(pupil,-3,13,14,ink);o(pupil,3,8,5,'#783419')
    o(pupil+4,-8,4,4,'#fff7d8')
    p('M-40 6Q-14 -34 41 -8Q-5 -23 -40 6',ink)
    g.c.restore()
   }else p('M-37 1Q-3 11 37 -7Q-4 22 -37 1',ink)
   group(0,-32-browLift,side<0?.92:1,side<0?.25:-.32,()=>{
    p('M-39 4Q-20 -13 17 -9L41 0L13 -1L-33 12Z',ink)
   })
  })
 }
 part('nose',[-37,8,38,54])
 p('M-18 9L-38 48L-12 57L-4 52L-21 46Z',shadow)
 p('M-42 48L-26 43L-9 54L-25 51Z',ink)
 part('mouth',[-44,65,94,43])
 group(0,78,1,-.1,()=>{
  const a=pose.jaw*25
  p('M-42 0Q0 '+(5-a*.36)+' 41 -6Q12 '+(9+a*1.7)+' -42 0Z','#491620',ink,3)
  if(a>6)p('M-31 0Q1 '+(2-a*.28)+' 34 -4Q5 6 -31 0','#fff1ca')
  if(a>13)o(3,a*.64,12,a*.15,'#fd8367')
  l(36,-8,42,-4,ink,4)
 })
 p('M-25 107L12 105L-4 112Z',shadow)
 part('hair',[-179,-229,347,222])
 p('M-116 18L-141 -30L-153 -19L-148 -83L-184 -66Q-156 -128 -107 -145L-159 -146Q-69 -166 -81 -217Q-56 -201 -55 -174Q14 -241 94 -202L42 -186Q142 -194 173 -109L133 -130Q187 -67 149 -11Q120 -30 106 1L85 -77L55 -111Q53 -51 5 -24Q11 -79 -42 -101L-19 -63Q-64 -68 -79 -97L-109 -70Z','#101321',ink,6)
 p('M-164 -86Q-83 -164 -31 -142Q-102 -139 -164 -86M-73 -148Q5 -220 62 -205Q-3 -196 -73 -148M-86 -128Q-4 -176 24 -72Q-11 -131 -86 -128','#504039')
 p('M36 -164Q121 -176 156 -99Q113 -148 36 -164M75 -140Q146 -114 145 -45L115 -99Z','#224353')
 p('M-177 -77Q-130 -152 -83 -146L-126 -124Z M-88 -153Q-60 -189 -75 -208Q-44 -186 -88 -153M-44 -175Q22 -234 84 -204Q22 -219 -44 -175',gold)
 p('M82 -184Q151 -164 170 -110L138 -139Q125 -159 82 -184M142 -116Q177 -67 149 -20Q160 -56 142 -116',rim)
}
