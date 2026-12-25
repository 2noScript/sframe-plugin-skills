const anatomy=[
 ['ky','Kỳ'],['body','Áo khoác'],['scarf','Khăn đỏ'],['head','Đầu'],
 ['hair','Tóc','head'],['leftEye','Mắt trái','head'],['rightEye','Mắt phải','head'],
 ['mouth','Miệng','head'],['nose','Mũi','head'],['leftArm','Tay trái'],
 ['rightArm','Tay phải'],['forearm','Cẳng tay phải','rightArm'],['hand','Bàn tay phải','forearm'],['lens','Kính lúp','hand']]
export const kyObjects=anatomy.map(([key,label,parent])=>({
 id:key==='ky'?key:'ky.'+key,label,kind:key==='ky'?'character':key==='lens'?'prop':'part',
 ...(key==='ky'?{}:{parentId:parent?'ky.'+parent:'ky'}),selectable:true,bindings:[]
}))
export function makeRig(c,hit){
 const stack=[]
 function joint(x,y,s,r,draw){
  stack.push([x,y,s,r]);c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)
  draw()
  c.restore();stack.pop()
 }
 function part(key,[x,y,w,h]){
  const pts=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]].map(([u,v])=>{
   for(let i=stack.length-1;i>=0;i--){
    const [a,b,s,r]=stack[i],co=s*Math.cos(r),si=s*Math.sin(r)
    ;[u,v]=[a+co*u-si*v,b+si*u+co*v]
   }
   return [u,v]
  })
  hit(key==='ky'?key:'ky.'+key,pts)
 }
 return {joint,part}
}
