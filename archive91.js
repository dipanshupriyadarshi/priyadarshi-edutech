// Edutech device archive v1. Raw binary attachments follow a checksummed UTF-8 manifest.
// Never infer ownership from a broad "pe" or "bpsc" prefix.
export const groups = {
  progress:'PYQs, missions, planner, OMR and settings',
  notes:'Study notes, highlights and annotations',
  daily:'Daily targets, sessions and Endgame',
  history:'History and Culture',
  economy:'Economy',
  library:'Personal Library PDFs and book notes',
  audio:'Attached recordings'
};
export const databases={
  library:{name:'pe.library9.BPSC',stores:['books','files']},
  audio:{name:'peStudyRecordings',stores:['tracks']}
};
export function owner(k){
  if(typeof k!=='string'||/\brrb\b/i.test(k))return;
  if(k==='pe-premium-demo-v1')return 'progress';
  if(k==='priyaHistoryV2'||k==='pe.historyDark'||k.startsWith('priya:reader:')||k.startsWith('priya.notebook.v1.'))return 'history';
  if(/^economy(?:Theme|BlueOn|BlueStrength|RevisionChecksV1|Language)$|^pe\.v3\.economy\./.test(k))return 'economy';
  if(/^bpscAnnotation(?:Recovery)?V1:|^edutech\.notes\.practice\.v1\.|^pe\.v2\.excerpts$/.test(k))return 'notes';
  if(/^(?:priyadarshiDaily28Progress|pe\.endgame72\.completed\.v1)$|^edutech\.daily\.ink\.v1:|^pe2:(?:quiz:|time:)/.test(k))return 'daily';
  if(/^(?:bpsc(?:Marks|History|Session|NoteLang|PrintColumns)|pe2:warm|pe\.v8\.BPSC|priyadarshiMissionBPSC\.v1)$|^pe\.(?:v2\.|v21\.|omr\.|v4\.cards\.(?:(?:mine|goal|day)\.)?BPSC(?:\.|$)|v5\.BPSC\.)/.test(k))return 'progress';
}
export function check(ok,msg='Invalid or incomplete backup. No changes made.'){
  if(!ok)throw Error(msg);
}
export const id=r=>JSON.stringify([r.store,r.key]);
const encoder=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
const magic='PEDATA01', headerSize=80, limit=32*1024*1024;
const hash=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
async function fileHash(file){
  // Bound temporary memory even when a student has large recordings.
  let parts=[];
  for(let i=0;i<file.size;i+=4194304)parts.push(await hash(await file.slice(i,i+4194304).arrayBuffer()));
  return hash(encoder.encode(parts.join('')));
}
function validate(rows){
  const seen=new Set();
  for(const r of rows){
    check(typeof r.key==='string'&&r.key.length&&Object.hasOwn(groups,r.group));
    check(!seen.has(id(r)),'Duplicate record in backup.');seen.add(id(r));
    const db=databases[r.group];
    if(!db){
      check(['local','session'].includes(r.store)&&owner(r.key)===r.group&&typeof r.value==='string');
    }else{
      check(db.stores.includes(r.store));
      if(r.store==='books')check(r.value?.id===r.key&&typeof r.value.title==='string'&&Array.isArray(r.value.marks)&&Array.isArray(r.value.clips)&&r.value.notes&&Number.isInteger(r.value.count)&&r.value.count>0);
      else check(r.value instanceof Blob&&r.value.size>0);
    }
  }
  for(const r of rows)if(r.group==='library')check(seen.has(id({store:r.store==='books'?'files':'books',key:r.key})),'Incomplete PDF and book pair. Keep the original library and review it.');
}
export async function signature(r){
  if(r.value instanceof Blob)return [r.value.size,await fileHash(r.value),r.value.name??null,r.value.type,r.value.lastModified??null].join('|');
  return hash(encoder.encode(JSON.stringify(r.value)));
}
async function index(rows){
  const m=new Map();
  for(const r of rows)m.set(id(r),await signature(r));
  return m;
}
export async function compare(current,incoming){
  validate(current);validate(incoming);
  const known=await index(current),add=[],different=[];
  for(const row of incoming){
    if(!known.has(id(row)))add.push(row);
    else if(known.get(id(row))!==await signature(row))different.push(row);
  }
  return {add,different,same:incoming.length-add.length-different.length};
}
export async function pack(rows){
  check(rows.length,'Choose a category containing saved data.');
  validate(rows);
  const items=[],payload=[];
  for(const {key,store,group,value} of rows){
    const item={key,store,group};
    if(value instanceof Blob){
      item.file={size:value.size,type:value.type,name:value.name??null,modified:value.lastModified??null,digest:await fileHash(value)};
      payload.push(value);
    }else item.value=value;
    items.push(item);
  }
  const data=encoder.encode(JSON.stringify({version:1,created:new Date().toISOString(),items}));
  check(data.length<=limit,'Metadata exceeds 32 MiB. Export fewer categories.');
  return new Blob([magic,String(data.length).padStart(8,'0'),await hash(data),data,...payload],{type:'application/octet-stream'});
}
function safeJSON(s){
  return JSON.parse(s,(k,v)=>{
    check(!['__proto__','constructor','prototype'].includes(k),'Unsupported backup field.');
    return v;
  });
}
export async function unpack(blob){
  const header=await blob.slice(0,headerSize).text();
  if(!header.startsWith(magic)){
    check(blob.size<=limit,'Unsupported file or oversized legacy backup.');
    const old=safeJSON(await blob.text());
    check(old?.format==='priyadarshi-progress-v2'&&old.data&&typeof old.data==='object'&&!Array.isArray(old.data));
    const all=Object.entries(old.data),rows=all.filter(([k])=>owner(k)).map(([key,value])=>({group:owner(key),store:'local',key,value}));
    validate(rows);
    return {rows,created:'Legacy progress JSON • no checksum',ignored:all.length-rows.length,legacy:true};
  }
  const length=Number(header.slice(8,16));
  check(Number.isSafeInteger(length)&&length>0&&length<=limit);
  let offset=headerSize+length;
  const bytes=await blob.slice(headerSize,offset).arrayBuffer();
  check(await hash(bytes)===header.slice(16),'Header or manifest damaged.');
  const data=safeJSON(decoder.decode(bytes));
  check(data.version===1&&Array.isArray(data.items)&&data.items.length&&typeof data.created==='string'&&Number.isFinite(Date.parse(data.created)));
  const rows=[];
  for(const item of data.items){
    const {key,store,group,file}=item;
    let value=item.value;
    if(file){
      check(['files','tracks'].includes(store)&&value===undefined&&Number.isSafeInteger(file.size)&&file.size>0&&file.size<=blob.size-offset&&typeof file.type==='string');
      const piece=blob.slice(offset,offset+file.size,file.type);
      offset+=file.size;
      check(await fileHash(piece)===file.digest,'Damaged attachment. Choose another backup.');
      value=file.name===null?piece:new File([piece],file.name,{type:file.type,lastModified:file.modified});
    }
    rows.push({key,store,group,value});
  }
  check(offset===blob.size);
  validate(rows);
  return {rows,created:data.created,ignored:0,legacy:false};
}

