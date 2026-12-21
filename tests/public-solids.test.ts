import test from "node:test";
import assert from "node:assert/strict";
import {solidsDeck as deck} from "../src/lib/public-solids-deck";
import {checkLesson} from "./public-lesson-checks";
import {solidMeasures} from "../src/lib/public-solids-tools";
import {surfaceMesh} from "../src/lib/public-solid-mesh";
import {projectSolid} from "../src/lib/public-solid-view";
import {isSolidsModel} from "../src/lib/public-solids-tools";

test("7.3 two parts, worked examples, full and 60-minute routes",()=>{
  checkLesson(deck,[
    [202,180],"2(84 + 72 + 42)|2 × 84 + 38 × 6",818,10.8,486,9,[10,4],[216,648],
    [24,336],510,93,10,"Volume|Area of the three rectangular sides together",21.6,[680,588],1.2,
    [14,252],[170,300],333,287.5,8,2.5,14,1.6,262,
    "144 × 8 ÷ 3 and 12 × 10 ÷ 2",[800,1280],[13,90],432,175,[15,17],
    [144,288],9,[98,147],16,50,
    "Curved cylinder wall|Curved hemisphere|Lower disc",90,[120,162],384,376,25,
    [8,20],468,90,"19/27",
    [460,900],[60,96],165
  ],[1,9,17,26,32,37,43,47],[1,4,7,9,11,15,17,20,24,26,28,31,32,34,36,37,39,42,43,45,47,48,49],9);
});
test("Opening a box or cylinder removes only the area of the lid",()=>{
  const box=[18,10,5];
  assert.deepEqual(solidMeasures("svBox",[...box,1]),{volume:900,area:460});
  assert.deepEqual(solidMeasures("svBox",[...box,0]),{volume:900,area:640});
  for(const discs of [0,1,2]){
    const m=solidMeasures("svCylinder",[3,7,discs]);
    assert.ok(Math.abs(m.area/Math.PI-(42+9*discs))<1e-10);
    assert.ok(Math.abs(m.volume/Math.PI-63)<1e-10);
  }
});
test("Joined surfaces exclude shared faces and frustums restore the tip",()=>{
  for(const r of [2,5,12]){
    const first=solidMeasures("svJoin",[r,10,1]),both=solidMeasures("svJoin",[r,10,2]);
    assert.ok(Math.abs(both.area-first.area-Math.PI*r*r)<1e-10);
    assert.ok(Math.abs(both.volume-first.volume-2*Math.PI*r**3/3)<1e-10);
    const large=solidMeasures("svCone",[r*3,15]),small=solidMeasures("svCone",[r,5]);
    const cut=solidMeasures("svCut",[r,2*r,10]);
    assert.ok(Math.abs(cut.volume-(large.volume-small.volume))<1e-10);
    assert.ok(Math.abs(cut.area-(large.area-small.area+2*Math.PI*r**2))<1e-10);
  }
});
test("Rotatable meshes have closed geometry before hiding optional ends",()=>{
  for(const {model,seed} of deck.fullLesson){
    assert.ok(isSolidsModel(model));
    const mesh=surfaceMesh(model,seed),edges=new Map<string,number>();
    for(const face of mesh.faces)for(const [i,v] of face.entries()){
      const key=[v,face[(i+1)%face.length]].sort().join(",");
      edges.set(key,(edges.get(key)??0)+1);
    }
    assert.equal(mesh.points.length-edges.size+mesh.faces.length,2);
    assert.ok([...edges.values()].every(n=>n===2));
    for(const angle of [0,84,181,270]){
      const {visible}=projectSolid(mesh,angle,23);
      assert.ok(visible.length);
      for(const f of visible)assert.doesNotMatch(f.path,/NaN|Infinity/);
    }
  }
});
