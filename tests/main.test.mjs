// SPDX-License-Identifier: MIT-0
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {parameterRows,pm25Band} from '../web/app.mjs';
const html=readFileSync(new URL('../AirGradient-Test-API-App.html',import.meta.url),'utf8');
const script=html.slice(html.indexOf('const DEFAULTS='),html.indexOf('const prefs=loadPrefs();'));
const context=vm.createContext({structuredClone,localStorage:{getItem:()=>null}});
vm.runInContext(script,context);
const run=code=>JSON.parse(JSON.stringify(vm.runInContext(code,context)));
const defaults=run('DEFAULTS');
test('both editions use CEA first and preserve the original device order',()=>{
  assert.deepEqual(defaults.map(d=>d.id),[218382,196780,172350,189546,189917,76611]);
  assert.deepEqual(defaults.map(d=>d.slot),[1,2,3,4,5,6]);
  assert.deepEqual(JSON.parse(readFileSync(new URL('../web/devices.json',import.meta.url))).map(d=>d.id),defaults.map(d=>d.id));
});
test('migration retains custom settings and old device order, shifting replacement slot',()=>{
  const result=run("migratePrefs({parameter:'o3',interval:540,devices:[{id:172350,slot:1},{id:99,slot:2},{id:189917,slot:3},{id:76611,slot:4}]})");
  assert.deepEqual(result.devices.map(d=>d.id),[196780,172350,99,189917,76611]);
  assert.deepEqual(result.devices.map(d=>d.slot),[1,2,3,4,5]);
  assert.equal(result.parameter,'o3');assert.equal(result.interval,540);
  assert.deepEqual(run('migratePrefs({devices:[]}).devices').map(d=>d.id),[196780]);
});
test('migration moves an already-added ESYair to the front without duplication or losing forty old devices',()=>{
  assert.deepEqual(run('migratePrefs({devices:[{id:172350,slot:1},{id:196780}]}).devices').map(d=>d.id),[196780,172350]);
  assert.equal(run('migratePrefs({devices:Array.from({length:40},(_,i)=>({id:i+1}))}).devices.length'),41);
  assert.equal(run('migratePrefs({devices:[null,{id:0},{id:99}]}).devices.length'),2);
});
test('current saved preferences take priority so removed devices are not reinserted on every reload',()=>{
  context.localStorage.getItem=key=>key.endsWith('six-devices')?JSON.stringify({devices:[{id:99}],zone:'UTC'}):'{}';
  assert.deepEqual(run('loadPrefs()'),{devices:[{id:99}],zone:'UTC'});
});
test('concentration units remain distinct from raw electrodes and indices',()=>{
  assert.equal(run('FIELDS.no2[1]'),'ppb');assert.equal(run('FIELDS.o3[1]'),'ppb');
  assert.equal(run('FIELDS.no2WorkingElectrode[1]'),'mV');
  assert.equal(run('FIELDS.o3AuxiliaryElectrode[1]'),'mV');
  assert.equal(run('FIELDS.noxIndex[1]'),'');assert.equal(run('FIELDS.afeTemp[1]'),'');
});

test('main and supplementary lists have identical fields, units and absence rules',()=>{
 for(const model of ['O-M-1PPSTON-CE','O-M-1PPST-CE','O-1PST','O-1PS','unknown']){
  for(const record of [null,{}, {pm02:0,pm10:null,pm003Count:450,rco2:510,no2:null,o3:-6.8,atmp:20,rhum:60,pres:1013,newField:'<img src=x onerror=alert(1)>',timestamp:'2026-09-17'}]){
   assert.deepEqual(run(`parameterRows(${JSON.stringify(record)},${JSON.stringify(model)})`),parameterRows(record,model));
  }
 }
});

test('CEA migration preserves five devices and display settings without duplicating an existing CEA',()=>{
 const before={devices:defaults.slice(1).map((d,i)=>({...d,slot:i+1})),zone:'UTC',interval:540};
 const result=run(`migrateCeaPrefs(${JSON.stringify(before)})`);
 assert.deepEqual(result.devices.map(d=>d.id),[218382,196780,172350,189546,189917,76611]);
 assert.deepEqual(result.devices.map(d=>d.slot),[1,2,3,4,5,6]);
 assert.equal(result.devices[0].displayName,'CEA - Test Device');assert.equal(result.zone,'UTC');assert.equal(result.interval,540);
 assert.deepEqual(run('migrateCeaPrefs({devices:[{id:99,slot:1},{id:218382,name:"AQ10 CEA"}]}).devices').map(d=>d.id),[218382,99]);
 assert.equal(run('migrateCeaPrefs({devices:Array.from({length:41},(_,i)=>({id:i+1}))}).devices.length'),42);
});
test('loadPrefs chains legacy and v2.3 migrations but leaves saved current preferences alone',()=>{
 context.localStorage.getItem=key=>key==='airgradient-test-api-app-v2.3.0'?JSON.stringify({devices:[{id:196780,slot:1},{id:99,slot:2}]}):null;
 assert.deepEqual(run('loadPrefs().devices').map(d=>d.id),[218382,196780,99]);
 context.localStorage.getItem=key=>key==='airgradient-test-api-app-v2.1.0'?JSON.stringify({devices:[{id:172350,slot:1},{id:99,slot:2}]}):null;
 assert.deepEqual(run('loadPrefs().devices').map(d=>d.id),[218382,196780,172350,99]);
 context.localStorage.getItem=key=>key.endsWith('six-devices')?JSON.stringify({devices:[{id:99}],zone:'UTC'}):null;
 assert.deepEqual(run('loadPrefs()'),{devices:[{id:99}],zone:'UTC'});
});
test('both pages expose all six full public URLs outside collapsed details',()=>{
 for(const file of ['../AirGradient-Test-API-App.html','../web/index.html']){
  const text=readFileSync(new URL(file,import.meta.url),'utf8');
  const section=text.match(/<section[^>]*id="api-links"[\s\S]*?<\/section>/)[0];
  assert.ok(!section.includes('<details'));
  const urls=[...section.matchAll(/href="(https:\/\/api\.airgradient\.com[^" ]+)"/g)].map(m=>m[1]);
  assert.deepEqual(urls,defaults.map(d=>`https://api.airgradient.com/public/api/v1/world/locations/${d.id}/measures/current`));
  assert.ok(text.includes('href="#api-links"'));assert.equal((section.match(/<li>/g)||[]).length,6);
 }
});


test('main PM2.5 circle bands match the supplementary map at all boundaries and invalid values',()=>{
 for(const value of [0,25.2,25.3,50.2,50.3,75.7,75.8,150.4,150.5,250.3,250.4,400.3,400.4,25.24,25.25,400.35,-1,null]){
  const actual=run(`pm25Band(${JSON.stringify(value)})`),expected=JSON.parse(JSON.stringify(pm25Band(value)));
  assert.deepEqual(actual,expected);
 }
});
