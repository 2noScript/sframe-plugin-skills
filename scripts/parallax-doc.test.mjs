import test from "node:test"
import assert from "node:assert/strict"
import {compileLine, sampleMove, placePlate, samplePass} from "../plugins/sframe-parallax-doc/references/parallax.js"

test("Foreground travels farther and samples are seek independent", () => {
  const move = {start:0,end:100,from:{x:0,y:0,zoom:1},to:{x:1,y:0,zoom:4}}
  const mid = sampleMove(50, move)
  assert.ok(Math.abs(mid.zoom - 2) < 1e-10)
  assert.ok(placePlate(mid,1.6).x < placePlate(mid,.25).x)
  assert.deepEqual(sampleMove(150,move), move.to)
  assert.deepEqual(sampleMove(50, move), mid)
  assert.throws(() => sampleMove(2,{...move,end:0}))
})
for (const direction of ["left","right"]) {
  test("Incoming world stays behind the " + direction + " pass", () => {
    const pass = tick => samplePass(tick,{start:10,end:110,direction,bleed:.12})
    const first = pass(0), last = pass(110)
    assert.equal(first.left,first.right)
    assert.equal(last.right-last.left,1)
    for(let i=10;i<=110;i++){
      const frame = pass(i)
      if(frame.seam>0 && frame.seam<1)
        assert.equal(direction==="left"?frame.left:frame.right,frame.seam)
    }
  })
}
test("Vietnamese combining marks, repeated words, waits and rewind",()=>{
  const word = "mực"
  const cues=[{text:word,start:10,end:30},{text:word,start:40,end:70}]
  const line = compileLine(cues,1,"vi")
  assert.equal(line(17)[0].text,word.slice(0,-1))
  assert.equal(line(39)[1].text,"")
  assert.deepEqual(line(70),[{text:word,accent:false},{text:word,accent:true}])
  assert.equal(line(0)[0].text,"")
  assert.throws(()=>compileLine(cues,2,"vi"))
  assert.throws(()=>compileLine(cues.reverse(),1,"vi"))
})
test("Precomputed graphemes work without host segmentation",()=>{
  const cue={text:"mực",graphemes:["m","ự","c"],start:0,end:30}
  const line=compileLine([cue],0,"vi")
  assert.equal(line(10)[0].text,"mự")
  assert.throws(()=>compileLine([{...cue,graphemes:["m"]}],0,"vi"))
})
