// SPDX-License-Identifier: MIT-0
import test from 'node:test';
import assert from 'node:assert/strict';
import {numberValue, displayNumber, readingState, validSnapshot, parameterRows, pm25Band, measurementTime} from '../web/app.mjs';
const now = Date.parse('2026-09-13T12:00:00Z');
const fresh = {id: 1, fetchedAt: '2026-09-13T11:59:00Z', error: null, retained: false,
  record: {locationId: 1, pm02: 0, timestamp: '2026-09-13T11:58:00Z'}};
test('zero remains visible and null is not coerced to zero', () => {
  assert.equal(numberValue(0), 0); assert.equal(displayNumber(0), '0');
  for (const value of [null, undefined, '', false, NaN, Infinity]) assert.equal(numberValue(value), null);
  assert.equal(displayNumber(null), '—');
});
test('measurement age, collection delay, offline and retained failures are visible', () => {
  assert.equal(readingState(fresh, now).tone, '');
  assert.match(readingState({...fresh, record: {...fresh.record, timestamp: '2026-09-13T10:00:00Z'}}, now).label, /Stale/);
  assert.match(readingState({...fresh, fetchedAt: '2026-09-13T10:00:00Z'}, now).label, /45 minutes/);
  assert.match(readingState({...fresh, retained: true, error: 'failed'}, now).label, /retained/);
  assert.match(readingState({...fresh, record: {...fresh.record, offline: true}}, now).label, /offline/);
  assert.equal(readingState({...fresh, record: null}, now).label, 'Unavailable');
});
test('missing and future timestamps are not presented as fresh', () => {
  assert.equal(readingState({...fresh, record: {...fresh.record, timestamp: null}}, now).tone, 'warn');
  assert.match(readingState({...fresh, record: {...fresh.record, timestamp: '2099-01-01T00:00:00Z'}}, now).label, /future/);
});
test('rejects malformed published snapshots', () => {
  const snapshot = {schemaVersion: 1, generatedAt: '2026-09-13T12:00:00Z', devices: [1,2,3,4,5,6].map(id => ({...fresh, id, record: {...fresh.record, locationId: id}}))};
  assert.ok(validSnapshot(snapshot)); assert.ok(!validSnapshot({}));
  assert.ok(!validSnapshot({...snapshot, devices: [fresh]}));
  assert.ok(!validSnapshot({...snapshot, devices: Array(6).fill(fresh)}));
  assert.ok(!validSnapshot({...snapshot, devices: snapshot.devices.slice(0,5)}));
  assert.ok(!validSnapshot({...snapshot, generatedAt: 'bad'}));
});

test('negative gas readings stay negative, and missing readings stay unavailable', () => {
  assert.equal(displayNumber(-6.8), (-6.8).toLocaleString(undefined, {maximumFractionDigits:1}));
  assert.equal(numberValue(-6.8), -6.8);
  assert.equal(displayNumber(0), '0');
  assert.equal(displayNumber(undefined), '—');
});

test('parameter lists distinguish unsupported, no data and unknown support without changing zero or negatives',()=>{
 const rows=parameterRows({pm02:0,pm10:null,no2:17.2,o3:-0.001,pres:null,newSignal:12.3},'O-M-1PPSTON-CE');
 const get=key=>rows.find(row=>row.key===key);
 assert.equal(get('pm02').text,'0 µg/m³');assert.equal(get('pm10').text,'N/D');
 assert.equal(get('o3').status,'warning');assert.match(get('o3').text,/-0.001 ppb/);
 assert.equal(get('pres').text,'N/D');assert.equal(get('newSignal').text,'12.3 (unit unspecified)');
 assert.equal(parameterRows({},'O-1PS').find(r=>r.key==='no2').text,'N/A');
 assert.equal(parameterRows({},'O-M-1PPSTON-CE').find(r=>r.key==='no2').text,'N/D');
 assert.equal(parameterRows({},'O-1PS').find(r=>r.key==='pres').text,'—');
 assert.equal(parameterRows({},'unknown').find(r=>r.key==='pm02').text,'—');
});
test('parameter lists include every returned measurement, exclude metadata and do not invent units',()=>{
 const record={locationId:196780,timestamp:'2026-09-17T00:00:00Z',latitude:46,offline:false,pm02:1,pm01:2,pm10:3,pm003Count:100,rco2:500,no2:0,o3:2,atmp:21,rhum:65,pres:1012,batteryVoltage:'12.25',no2WorkingElectrode:306.5125,afeTemp:316.3375,custom:{value:1},customNull:null};
 const rows=parameterRows(record,'O-M-1PPSTON-CE'),keys=rows.map(r=>r.key);
 for(const key of ['locationId','timestamp','latitude','offline'])assert.ok(!keys.includes(key));
 for(const key of Object.keys(record).filter(k=>!['locationId','timestamp','latitude','offline'].includes(k)))assert.ok(keys.includes(key));
 assert.equal(rows.find(r=>r.key==='batteryVoltage').text,'12.25 V');
 assert.match(rows.find(r=>r.key==='afeTemp').text,/unit unspecified/);
 assert.equal(rows.find(r=>r.key==='custom').text,'{"value":1}');
 assert.equal(rows.find(r=>r.key==='customNull').text,'N/D');
 assert.equal(new Set(keys).size,keys.length);
});


test('AQI-SL PM2.5 rings use every Table 10 boundary and the Table 4 colours',()=>{
 const pairs=[[0,'#32CD32'],[25.2,'#32CD32'],[25.3,'#FFFF00'],[50.2,'#FFFF00'],[50.3,'#FF8C00'],[75.7,'#FF8C00'],[75.8,'#FF0000'],[150.4,'#FF0000'],[150.5,'#9400D3'],[250.3,'#9400D3'],[250.4,'#800000'],[400.3,'#800000'],[400.4,'#400000'],[1000,'#400000']];
 for(const [value,color] of pairs)assert.equal(pm25Band(value).color,color,String(value));
});
test('ring classification matches displayed rounding and never treats missing or negative PM as green',()=>{
 for(const [value,color] of [[25.24,'#32CD32'],[25.25,'#FFFF00'],[50.24,'#FFFF00'],[50.25,'#FF8C00'],[400.34,'#800000'],[400.35,'#400000']])assert.equal(pm25Band(value).color,color);
 for(const value of [null,undefined,'',false,'25.3',NaN,Infinity,-Infinity,-0.01,-5])assert.equal(pm25Band(value).color,'#9AA7AF');
 assert.equal(displayNumber(-5),'-5');
});


test('overlap priority uses measurement time, ignores re-collection and puts invalid/future timestamps last',()=>{
 const old={record:{timestamp:'2026-09-13T10:00:00Z'},fetchedAt:'2026-09-13T12:00:00Z'};
 const newer={record:{timestamp:'2026-09-13T11:58:00Z'},fetchedAt:'2026-09-13T11:59:00Z'};
 assert.ok(measurementTime(newer,now)>measurementTime(old,now));
 for(const row of [{},{record:{}},{record:{timestamp:'invalid'}},{record:{timestamp:'2099-01-01T00:00:00Z'}}])assert.equal(measurementTime(row,now),-Infinity);
 assert.equal(measurementTime({...newer,retained:true,error:'failed'},now),measurementTime(newer,now));
});
