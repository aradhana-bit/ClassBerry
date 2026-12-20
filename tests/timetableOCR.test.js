import test from "node:test";
import assert from "node:assert/strict";
import { parseTimetableOCR } from "../src/utils/timetableOCR.js";
const subjects=[{name:"Database Systems"},{name:"Design and Analysis of Algorithms"}];
test("parses a simple OCR line containing day, time and subject",()=>{
 const result=parseTimetableOCR({text:"Monday 09:00 AM - 10:00 AM Database Systems"},subjects);
 assert.equal(result.length,1);
 assert.deepEqual({day:result[0].day,start:result[0].start,end:result[0].end,subject:result[0].subject},{day:"Monday",start:"09:00",end:"10:00",subject:"Database Systems"});
});
test("maps separate weekday headers, time rows and subject cells by position",()=>{
 const line=(text,x0,y0,x1,y1)=>({text,bbox:{x0,y0,x1,y1}});
 const data={lines:[
  line("Monday",200,10,260,30),line("Tuesday",310,10,380,30),
  line("09:00 AM - 10:00 AM",5,100,150,120),
  line("Database Systems",205,100,275,120),
  line("Design and Analysis of Algorithms",315,100,450,120)
 ]};
 const result=parseTimetableOCR(data,subjects);
 assert.equal(result.length,2);
 assert.deepEqual(result.map(item=>[item.day,item.subject,item.start,item.end]),[
  ["Monday","Database Systems","09:00","10:00"],
  ["Tuesday","Design and Analysis of Algorithms","09:00","10:00"]
 ]);
});
test("parses AM/PM ranges including noon and midnight",()=>{
 const morning=parseTimetableOCR({text:"Monday 09:30 AM - 10:30 AM Database Systems"},subjects);
 const afternoon=parseTimetableOCR({text:"Tuesday 12:00 PM - 01:00 PM Database Systems"},subjects);
 const midnight=parseTimetableOCR({text:"Wednesday 12:00 AM - 01:00 AM Database Systems"},subjects);
 assert.deepEqual([morning[0].start,morning[0].end],["09:30","10:30"]);
 assert.deepEqual([afternoon[0].start,afternoon[0].end],["12:00","13:00"]);
 assert.deepEqual([midnight[0].start,midnight[0].end],["00:00","01:00"]);
});
test("ignores unrecognized subjects, invalid times and invalid 12-hour clock values",()=>{
 for(const text of [
  "Monday 11:00 - 10:00 Unknown Subject",
  "Monday 13:00 PM - 14:00 PM Database Systems",
  "Monday 00:00 AM - 01:00 AM Database Systems"
 ]){
  assert.equal(parseTimetableOCR({text},subjects).length,0);
 }
});
test("removes duplicate subject slots",()=>{
 const result=parseTimetableOCR({text:"Monday 09:00 AM - 10:00 AM Database Systems\nMonday 09:00 AM - 10:00 AM Database Systems"},subjects);
 assert.equal(result.length,1);
});
