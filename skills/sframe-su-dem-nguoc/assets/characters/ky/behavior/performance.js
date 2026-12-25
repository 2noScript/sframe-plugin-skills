const clamp=x=>Math.max(0,Math.min(1,x))
const ease=x=>clamp(x)**2*(3-2*clamp(x))
export function performanceAt(t,cue,sound){
 const u=t-cue.start, duration=cue.end-cue.start
 const phase=u/duration
 const beat=Math.sin(2*Math.PI*phase)
 const blink=Math.min(...[1.36,4.48,7.01,11.6].map(at=>Math.abs(u-at)))
 const sample=(t-sound.start)*sound.hz
 const i=Math.floor(sample)
 const value=k=>k>=0&&k<sound.levels.length?parseInt(sound.levels[k],16)/15:0
 const emphasis=cue.action==='point'?ease((u-.44)/.59)*(1-ease((phase-.74)*5)):0
 const lift=cue.action==='inspect'?ease((u-.18)/.79)*(1-ease((phase-.77)*5)):0
 const look=ease((u-.76)*3)*(1-ease((phase-.73)*6))
 return {
  entry:ease(u/.36)*ease((duration-u)/.42),
  jaw:value(i)+(value(i+1)-value(i))*(sample-i),
  tilt:.038*Math.sin(u*2.86)+.08*lift-.07*emphasis,
  breath:Math.sin(u*3.3)*4,
  gaze:-look-.08,brow:look*11+3*beat,open:ease(blink/.108),
  lift,emphasis,beat
 }
}
