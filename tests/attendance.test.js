import test from "node:test";
import assert from "node:assert/strict";
import { pct, fmtPct, attendanceTone, skips, recovery, isAtRisk } from "../src/utils/attendance.js";
test("empty subjects are untracked, not at risk",()=>{
  const subject={present:0,total:0,target:75};
  assert.equal(pct(subject),0);
  assert.equal(attendanceTone(pct(subject),subject.target,subject.total>0),"untracked");
  assert.equal(isAtRisk(subject),false);
  assert.equal(skips(subject),0);
  assert.equal(recovery(subject),0);
});
test("attendance percentage keeps two decimal places",()=>{
  assert.equal(fmtPct(pct({present:9,total:19})),"47.37");
  assert.equal(fmtPct(NaN),"0.00");
});
test("risk detection only applies after a class is recorded",()=>{
  assert.equal(isAtRisk({present:2,total:3,target:75}),true);
  assert.equal(isAtRisk({present:3,total:4,target:75}),false);
});
test("safe skip calculation respects target boundaries",()=>{
  assert.equal(skips({present:9,total:10,target:75}),2);
  assert.equal(skips({present:8,total:10,target:80}),0);
  assert.equal(skips({present:10,total:10,target:100}),0);
});
test("recovery calculation counts future consecutive attended classes",()=>{
  assert.equal(recovery({present:2,total:3,target:75}),1);
  assert.equal(recovery({present:8,total:10,target:80}),0);
});
test("a missed class cannot be recovered at a 100 percent target",()=>{
  assert.equal(recovery({present:9,total:10,target:100}),null);
  assert.equal(recovery({present:10,total:10,target:100}),0);
});
test("invalid and inconsistent attendance counts do not produce misleading calculations",()=>{
  for(const subject of [
    {present:-1,total:10,target:75},
    {present:11,total:10,target:75},
    {present:1,total:0,target:75},
    {present:NaN,total:10,target:75}
  ]){
    assert.equal(pct(subject),0);
    assert.equal(skips(subject),0);
    assert.equal(recovery(subject),null);
    assert.equal(isAtRisk(subject),false);
  }
});
test("invalid targets disable planning without hiding valid attendance percentages",()=>{
  for(const subject of [
    {present:1,total:10,target:101},
    {present:1,total:10,target:0}
  ]){
    assert.equal(pct(subject),10);
    assert.equal(skips(subject),0);
    assert.equal(recovery(subject),null);
    assert.equal(isAtRisk(subject),false);
  }
});
