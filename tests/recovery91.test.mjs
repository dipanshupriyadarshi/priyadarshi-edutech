// Run locally with Node 22.13+ from the repository root: node --test tests/recovery91.test.mjs
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compare,pack,unpack,owner} from '../archive91.js';
const progress={key:'pe.v21.attempts',group:'progress',store:'local',value:'{"G15-001":3}'};
const records=[progress,
  {key:'1-1',group:'audio',store:'tracks',value:new File(['sample'],'हिन्दी.wav',{type:'audio/wav'})},
  {key:'book1',group:'library',store:'books',value:{id:'book1',title:'Geography',count:3,marks:[1],notes:{1:'हिन्दी'},clips:[]}},
  {key:'book1',group:'library',store:'files',value:new File(['%PDF-1.4 sample'],'book.pdf',{type:'application/pdf'})}
];
test('owner boundaries',()=>{
  for(const k of ['other','pe.v5.RRB JE.exam','pe.v4.cards.mine.RRB JE','pe.v3.snapshot.RRB JE','priyadarshiOther','pe.resetAt','bpscExtra'])assert.equal(owner(k),undefined);
  for(const k of ['priya:reader:ancient:page','priya.notebook.v1.sticky-1-2','priyaHistoryV2','economyTheme','pe.v5.BPSC.exam','pe.v4.cards.mine.BPSC','priyadarshiMissionBPSC.v1','bpscAnnotationV1:5:2','pe.v21.attempts','pe.omr.1','pe2:quiz:1-1'])assert.ok(owner(k));
});
test('metadata, Unicode, files and binary data round trip',async()=>{
  const out=await unpack(await pack(records));
  assert.equal((await compare(records,out.rows)).same,4);
  assert.equal(out.rows[1].value.name,'हिन्दी.wav');
  assert.equal(await out.rows[3].value.text(),'%PDF-1.4 sample');
  assert.equal(out.rows[2].value.notes[1],'हिन्दी');
});
test('reject truncation, changed attachments, manifest corruption, duplicates and broken PDF pairs',async()=>{
  const file=await pack(records);
  await assert.rejects(unpack(file.slice(0,-1)));
  for(const n of [20,90,file.size-1]){
    const copy=new Uint8Array(await file.arrayBuffer());copy[n]^=1;
    await assert.rejects(unpack(new Blob([copy])));
  }
  await assert.rejects(pack([progress,progress]));
  await assert.rejects(pack([records[2]]));
  await assert.rejects(pack([{...progress,key:'unknown'}]));
});
test('different progress is a conflict and identical progress is skipped',async()=>{
  const result=await compare([{...progress,value:'{}'}],[progress]);
  assert.equal(result.different.length,1);
  assert.equal(result.add.length,0);
  assert.equal((await compare([progress],[progress])).same,1);
});
test('legacy format filters foreign keys and refuses malformed objects',async()=>{
  const old=await unpack(new Blob([JSON.stringify({format:'priyadarshi-progress-v2',data:{bpscMarks:'[]',unrelated:'x'}})]));
  assert.equal(old.rows.length,1);assert.equal(old.ignored,1);assert.ok(old.legacy);
  await assert.rejects(unpack(new Blob(['{"format":"priyadarshi-progress-v2","data":{"__proto__":{}}}'])));
  await assert.rejects(unpack(new Blob(['{bad'])));
});
test('storage reset stays scoped and recovery UI stays in app shell',()=>{
  const source=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
  for(const name of ['storage91.js','reset.html','recovery91.js'])assert.doesNotMatch(source(name),/(?:localStorage|sessionStorage)\.clear\(|deleteDatabase\(/);
  for(const name of ['reset.html','archive91.js','storage91.js','recovery91.js'])assert.ok(source('sw.js').includes("'"+name+"'"));
});
