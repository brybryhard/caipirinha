// Run after changing anything in docs/:  node tools/stamp.mjs
// It checks that no file is missing, then updates the marks that tell phones something has changed:
//   docs/data/lessons.json   "bytes" and "v" of each lesson (MP3 size, and a mark for the MP3 + its word timings)
//   docs/data/songs.json     "wb" and "wv" of each song's extra words
//   docs/sw.js               the ID of the app itself
// Running it twice does nothing the second time. Netlify runs it by itself on every deploy.
import {readFileSync as read,writeFileSync as write,existsSync as has} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const D=fileURLToPath(new URL('../docs/',import.meta.url)),sha=(...b)=>{const h=createHash('sha1');b.forEach(x=>h.update(x));return h.digest('hex')};
const missing=[],changed=[];

let text=read(D+'data/lessons.json','utf8');const lessons=JSON.parse(text);
const rows=text.split('\n');
for(const l of lessons){
  const f=`track-${String(l.n).padStart(2,'0')}`,mp3=`${D}audio/${f}.mp3`,js=`${D}data/${f}.json`;
  if(!has(mp3)||!has(js)){missing.push(f+(has(mp3)?'.json':'.mp3'));continue}
  const a=read(mp3),b=read(js);JSON.parse(b);
  const v=sha(a,b).slice(0,8);
  if(l.bytes===a.length&&l.v===v)continue;
  const i=rows.findIndex(r=>JSON.stringify(l.n)===(/^\{"n": ?(\d+),/.exec(r)||[])[1]);
  if(i<0)throw Error(`Lesson ${l.n} is not on a line of its own in lessons.json`);
  rows[i]=rows[i].replace(/"bytes": ?\d+/,`"bytes": ${a.length}`).replace(/"v": ?"[^"]*"/,`"v": "${v}"`);
  changed.push('lesson '+l.n);
}
if(missing.length){console.error('Missing files: '+missing.join(', '));process.exit(1)}
if(changed.length){text=rows.join('\n');JSON.parse(text);write(D+'data/lessons.json',text)}

// the extra words of each song: "wb" and "wv" are the size and the mark of its sound file
text=read(D+'data/songs.json','utf8');let songs=text.split('\n'),some=false;
for(const g of JSON.parse(text)){
  if(!g.words.length)continue;
  const f=`${D}audio/words-${g.id}.mp3`;if(!has(f)){console.error(`Missing file: words-${g.id}.mp3`);process.exit(1)}
  const a=read(f),v=sha(a).slice(0,8);if(g.wb===a.length&&g.wv===v)continue;
  const i=songs.findIndex(r=>r.startsWith(`{"id": "${g.id}"`));if(i<0)throw Error(`Song ${g.id} is not on a line of its own in songs.json`);
  songs[i]=songs[i].replace(/"wb": ?\d+/,`"wb": ${a.length}`).replace(/"wv": ?"[^"]*"/,`"wv": "${v}"`);changed.push('song '+g.id);some=true;
}
if(some){text=songs.join('\n');JSON.parse(text);write(D+'data/songs.json',text)}

let sw=read(D+'sw.js','utf8');
const list=JSON.parse(/FILES=(\[.*?\])/.exec(sw)[1]),id=sha(...list.map(f=>read(D+(f==='./'?'index.html':f)))).slice(0,10);
const old=/caipirinha-shell-([0-9a-f]+)'/.exec(sw)[1];
if(old!==id){write(D+'sw.js',sw.replace(old,id));changed.push('app')}
console.log(changed.length?'Updated: '+changed.join(', '):`All ${lessons.length} lessons and the app are up to date.`);
