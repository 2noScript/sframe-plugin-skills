import test from 'node:test'
import assert from 'node:assert/strict'
import {Shape,Group,Vector3} from 'three'
import {createFaceInk} from '../plugins/sframe-chibi-story/references/face-ink.js'

const shape=new Shape()
shape.moveTo(0,0)
shape.quadraticCurveTo(.1,.14,.2,0)
shape.lineTo(0,0)
const spec={shape,sections:[[-1,.8,.4,0],[1,1.2,.6,0]],color:0x331144,offset:.004}
test('Vector ink follows the interpolated head surface through rotation',()=>{
  const mesh=createFaceInk(spec)
  assert.ok(mesh.material.depthTest)
  const head=new Group()
  head.add(mesh)
  head.rotation.y=Math.PI/2
  const p=mesh.geometry.attributes.position
  for(let i=0;i<p.count;i++){
    const v=new Vector3().fromBufferAttribute(p,i)
    const z=(.5+.1*v.y)*Math.sqrt(1-(v.x/(1+.2*v.y))**2)+spec.offset
    assert.ok(Math.abs(mesh.localToWorld(v).x-z)<1e-6)
  }
})
test('Invalid marks are rejected instead of being flattened',()=>{
  assert.throws(()=>createFaceInk({...spec,sections:[[0,.1,1,0],[1,.1,1,0]]}),RangeError)
  assert.throws(()=>createFaceInk({...spec,sections:[[1,1,1,0],[2,1,1,0]]}),RangeError)
})
