// Camera-aligned bounds in world units. Screen anchors run left to right, bottom to top.
export function fitFrame({left,right,bottom,top}, {aspect, screenX=.5, screenY=.5, margin=.06}){
  if(![left,right,bottom,top,aspect,screenX,screenY,margin].every(Number.isFinite)
    || right<=left || top<=bottom || aspect<=0 || margin<0) throw new RangeError('Invalid camera bounds or viewport')
  const roomX=Math.min(screenX,1-screenX)-margin
  const roomY=Math.min(screenY,1-screenY)-margin
  if(roomX<=0 || roomY<=0) throw new RangeError('Camera anchor outside safe area')
  const height=Math.max((right-left)/(2*aspect*roomX),(top-bottom)/(2*roomY))
  return {
    x:(left+right)/2+(.5-screenX)*height*aspect,
    y:(bottom+top)/2+(.5-screenY)*height,
    height
  }
}

export function sampleReveal(from,to,tick,start,end){
  if(![tick,start,end].every(Number.isSafeInteger) || end<=start) throw new RangeError('Invalid reveal ticks')
  if(![from.x,from.y,from.height,to.x,to.y,to.height].every(Number.isFinite)
    || from.height<=0 || to.height<=0) throw new RangeError('Invalid framing')
  if(tick<=start) return {...from}
  if(tick>=end) return {...to}
  const t=(tick-start)/(end-start)
  const u=t*t*(3-2*t)
  return {
    x:from.x+(to.x-from.x)*u,
    y:from.y+(to.y-from.y)*u,
    height:from.height*(to.height/from.height)**u
  }
}
