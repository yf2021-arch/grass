import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {syncAudio} from '../js/audio-drive.js';
import {createCardAudio} from '../js/cardaudio.js';

const clips = new Map();
let index, failCommit = false;
globalThis.window = globalThis;
globalThis.location = {href:'https://example.org/grass/index.html#/settings'};
globalThis.caches = {open:async()=>({
  keys:async()=>Array.from(clips.keys(),url=>({url})),
  put:async(url,res)=>clips.set(url,Buffer.from(await res.arrayBuffer())),
  delete:async url=>clips.delete(url)
})};
const audio = createCardAudio({store:{put:async (_,value)=>{
  if(failCommit) throw Error('storage full');
  index=value;
}}});
function pack(name) {
  const len = 5*1024*1024;
  const header = Buffer.from(JSON.stringify({files:{
    'JP-1:ex':{name:'shared.mp3',off:0,len},
    'ES-atlas:例文':{name:'shared.mp3',off:0,len},
    'KT-包む:group':{name,off:len,len:3}
  }}));
  const prefix=Buffer.alloc(12);
  prefix.write('GRASSPK1');
  prefix.writeUInt32LE(header.length,8);
  return Buffer.concat([prefix,header,Buffer.alloc(len,7),Buffer.from('end')]);
}
let data=pack('one.mp3'), version=1, cut=false, ranges=[];
const file={getSize:()=>data.length,getLastUpdated:()=>new Date(version),getId:()=>'pack'};
const folder={
  getFoldersByName:()=>({hasNext:()=>true,next:()=>folder}),
  getFilesByName:()=>{let found=true;return {hasNext:()=>found,next:()=>{found=false;return file}}}
};
const gas={
  DriveApp:{getRootFolder:()=>folder,getFileById:()=>file},
  ScriptApp:{getOAuthToken:()=>'test'},json_:x=>x,
  Utilities:{base64Encode:b=>b.toString('base64')},
  UrlFetchApp:{fetch:(url,opts)=>{
    assert.equal(url,'https://www.googleapis.com/drive/v3/files/pack?alt=media');
    const [a,b]=opts.headers.Range.slice(6).split('-').map(Number);
    ranges.push(a);
    return {getResponseCode:()=>206,getContent:()=>data.subarray(a,b+(cut?0:1))};
  }}
};
vm.runInNewContext(readFileSync(new URL('../gas/AudioUpload.gs',import.meta.url),'utf8'),gas);
async function send(_,payload){
  const result=gas.audioUploadApi_(payload.action,payload);
  if(!result.ok) throw Error(result.error);
  return result;
}
const run=()=>syncAudio({},audio,()=>{},send);
assert.equal(await run(),3);
assert.deepEqual(ranges,[0,2097152,4194304]);
assert.equal(clips.size,2);
assert.equal(clips.get('https://example.org/grass/local-audio/one.mp3').toString(),'end');
ranges=[];
assert.equal(await run(),null);
assert.equal(ranges.length,0);
const old=index;
data=pack('two.mp3'); version++;
await assert.rejects(send({},{action:'audioUploadRead',offset:0,version:old.driveVersion}));
cut=true;
await assert.rejects(run());
cut=false;
failCommit=true;
await assert.rejects(run(),/storage full/);
assert.equal(index,old);
assert.equal(audio.info(),old);
assert.ok([...clips.keys()].some(k=>k.endsWith('one.mp3')));
failCommit=false;
ranges=[];
await run();
assert.deepEqual(ranges,[0]);
assert.equal(clips.size,2);
clips.delete('https://example.org/grass/local-audio/two.mp3');
ranges=[];
await run();
assert.deepEqual(ranges,[0,data.length-3]);
assert.equal(clips.size,2);
const current=index;
version++;
await assert.rejects(syncAudio({},audio,()=>{},async(s,p)=>{
  if(p.offset===0) version++;
  return send(s,p);
}));
assert.equal(index,current);
await audio.importPack(new Blob([pack('manual.mp3')]));
assert.equal(index.driveVersion,null);
assert.equal(clips.size,2);
console.log('PASS Drive ranges, duplicates, unchanged pack, interrupted transfer, commit failure, recovery, manual import');
