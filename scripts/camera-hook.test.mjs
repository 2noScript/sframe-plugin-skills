import test from 'node:test'
import assert from 'node:assert/strict'
import {fitFrame,sampleReveal} from '../plugins/sframe-camera-hook/references/framing.js'

const bounds={left:-3,right:5,bottom:1,top:3}
for(const aspect of [9/16,16/9,1]){
  test('Fit asymmetric staging at '+aspect,()=>{
    const {x,y,height}=fitFrame(bounds,{aspect,screenX:.66,screenY:.43})
    const width=aspect*height
    assert.ok(Math.abs((1-x)/width+.5-.66)<1e-9)
    assert.ok(Math.abs((2-y)/height+.5-.43)<1e-9)
    for(const dx of [-3,5])assert.ok(Math.abs(dx-x)/width<=.44+1e-9)
    for(const dy of [1,3])assert.ok(Math.abs(dy-y)/height<=.44+1e-9)
  })
}
test('Reveal settles, holds and seeks identically',()=>{
  const a={x:0,y:1,height:.5},b={x:2,y:3,height:2}
  const at=tick=>sampleReveal(a,b,tick,20,80)
  assert.deepEqual(at(0),a)
  assert.deepEqual(at(50),{x:1,y:2,height:1})
  assert.deepEqual(at(90),b)
  assert.deepEqual(at(50),{x:1,y:2,height:1})
  assert.throws(()=>sampleReveal(a,b,0,2,2),RangeError)
  assert.throws(()=>fitFrame(bounds,{aspect:1,screenX:0}),RangeError)
})
