import {test} from "node:test"
import assert from "node:assert/strict"
import {Vector3,Raycaster} from "three"
import {createChibiActor,createChibiCamera} from "../plugins/sframe-chibi-story/references/chibi-actor.js"

const spec={
  id:"test",
  sections:[[-.3,.06,.04,.04],[-.2,.22,.21,.03],[.04,.36,.32,0],[.3,.12,.13,0]],
  palette:{skin:0xffaaaa,coat:0xaa1144,pants:0x004466,shoes:0x191919},
  dress({head,oval}){oval(head,"nose",[0,0,.32],[.05,.05,.04],0xf09988)}
}

test("same model supports orthographic and perspective with a real face and offstage misses",()=>{
  const actor=createChibiActor(spec)
  actor.pose(()=>{})
  for(const mode of ["2.5d","3d"]){
    const camera=createChibiCamera({mode,aspect:16/9,height:2,distance:4})
    assert.ok(mode==="3d"?camera.isPerspectiveCamera:camera.isOrthographicCamera)
    camera.updateMatrixWorld()
    const ray=new Raycaster()
    ray.setFromCamera(new Vector3(0,.26,0),camera)
    assert.equal(ray.intersectObject(actor.root)[0].object.name,"test.nose")
    ray.setFromCamera(new Vector3(.9,.9,0),camera)
    assert.equal(ray.intersectObject(actor.root).length,0)
  }
  actor.dispose()
})
test("poses reset on seek and elbows carry hands independently",()=>{
  const actor=createChibiActor(spec)
  const position=side=>actor.parts.get(side+"Hand").getWorldPosition(new Vector3())
  actor.pose(()=>{})
  const left=position("left"),right=position("right")
  actor.pose(parts=>{parts.get("leftElbow").rotation.x=-1})
  assert.ok(left.distanceTo(position("left"))>.1)
  assert.deepEqual(right,position("right"))
  actor.pose(()=>{})
  assert.deepEqual(left,position("left"))
  actor.dispose()
})
test("reject incomplete sculpts and unspecified camera modes",()=>{
  assert.throws(()=>createChibiActor({...spec,sections:[]}),/chin/)
  assert.throws(()=>createChibiCamera({mode:"2d",aspect:1,height:2,distance:3}),/2.5d/)
})
