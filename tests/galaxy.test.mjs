import test from 'node:test';
import assert from 'node:assert/strict';
import { GalaxySimulation } from '../js/galaxy-simulation.js';

function seeded(seed=12345) {
  return () => { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; };
}
function run(sim,seconds,rate=60) { for(let i=0;i<Math.round(seconds*rate);i++) sim.advance(1/rate,1); }
function tailRadius(sim) {
  const distances=[];
  for(let i=0;i<sim.count;i++) {
    const p=i*3, centre=sim.centres[Math.floor(i/sim.perGalaxy)].position;
    distances.push(Math.hypot(sim.positions[p]-centre[0],sim.positions[p+1]-centre[1],sim.positions[p+2]-centre[2]));
  }
  distances.sort((a,b)=>a-b); return distances[Math.floor(distances.length*.95)];
}
test('stars deform into tidal tails during an encounter instead of remaining rigid spiral shapes',()=>{
  const sim=new GalaxySimulation({density:.5,random:seeded()});
  const initial=tailRadius(sim); run(sim,20);
  assert.ok(tailRadius(sim)>initial*4,'stars did not escape the initial disk');
  assert.equal(sim.generation,1,'close encounter prematurely reset the whole scene');
  assert.ok(sim.positions.every(Number.isFinite));
});
test('fixed simulation steps produce the same result at 30, 60 and 120 fps',()=>{
  const simulations=[30,60,120].map(rate=>{
    const sim=new GalaxySimulation({density:.5,random:seeded()}); run(sim,4,rate); return sim;
  });
  for(const sim of simulations.slice(1)) assert.deepEqual(sim.positions,simulations[0].positions);
});
test('zero elapsed time cannot move stars or advance a paused scene',()=>{
  const sim=new GalaxySimulation({density:.5,random:seeded()});
  const before=sim.positions.slice();
  for(const dt of [0,-1,NaN,Infinity]) sim.advance(dt);
  assert.deepEqual(sim.positions,before); assert.equal(sim.age,0);
});
test('centres conserve their centre of mass through the collision',()=>{
  const sim=new GalaxySimulation({density:.5,random:seeded()}); run(sim,25);
  for(let axis=0;axis<3;axis++) {
    const massPosition=sim.centres.reduce((sum,c)=>sum+c.position[axis]*c.mass,0);
    const momentum=sim.centres.reduce((sum,c)=>sum+c.velocity[axis]*c.mass,0);
    assert.ok(Math.abs(massPosition)<1e-8); assert.ok(Math.abs(momentum)<1e-8);
  }
});
test('each round picks a galaxy count inside the configured minimum and maximum',()=>{
  const sim=new GalaxySimulation({density:.5,random:seeded(),galaxyMin:2,galaxyMax:5});
  const counts=new Set();
  for(let i=0;i<16;i++) { counts.add(sim.galaxyCount); sim.reset(); }
  assert.ok([...counts].every(count=>count>=2 && count<=5));
  assert.ok(counts.size>1,'a ranged configuration always produced the same count');
  sim.setGalaxyRange(4,4);
  assert.equal(sim.galaxyCount,4);
  sim.reset();
  assert.equal(sim.galaxyCount,4);
});
test('custom colours tint each galaxy and repeat when a round has more galaxies than colours',()=>{
  const sim=new GalaxySimulation({density:.5,random:seeded(),galaxyMin:3,galaxyMax:3});
  sim.setTints([[1,0,0],[0,0,1]]);
  const sample=galaxy=>[sim.appearance[galaxy*sim.perGalaxy*4], sim.appearance[galaxy*sim.perGalaxy*4+2]];
  const [firstRed, firstBlue]=sample(0), [secondRed, secondBlue]=sample(1), [thirdRed, thirdBlue]=sample(2);
  assert.ok(firstRed>firstBlue && thirdRed>thirdBlue);
  assert.ok(secondBlue>secondRed);
});
test('encounter lasts a full cycle and then restarts without losing stars',()=>{
  const sim=new GalaxySimulation({density:.5,random:seeded()});
  run(sim,40); assert.equal(sim.generation,1);
  run(sim,9); assert.equal(sim.generation,2); assert.equal(sim.count,2100);
  assert.ok(sim.positions.every(Number.isFinite));
});
