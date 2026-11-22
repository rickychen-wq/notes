import assert from 'node:assert/strict';
import fs from 'node:fs';
import {SECOND_VOCAB as six} from '../en-book-l6-data.js';
import {SECOND_VOCAB as all} from '../en-book-4-6-data.js';
import {judgeAnswer,normalizeEnglish} from '../study-quiz-core.js';
const expected={
 main:'slope tumble bruised superior intimately skillfully crop path navigate outsider adapt cling twinkle pity awe smoothness opposition peculiar confront dilemma nevertheless gaze envision flee'.split(' '),
 reference:'bruise inferior superiority intimate intimacy skillful accomplished navigation adjust adaptation clingy smooth rough smoothly opposite oppose confrontation confrontational nonetheless imagine'.split(' '),
 phrase:['set off','come upon','care for','cling to','lay eyes on','worst of all','in return','for the sake of']
};
for(const [kind,list] of Object.entries(expected)){
 const items=six.filter(x=>x.kind===kind);
 assert.deepEqual(items.map(x=>x.word),list);
 assert.deepEqual(items.map(x=>x.number),list.map((_,i)=>i+1));
}
assert.equal(six.length,52);
assert.equal(all.length,144);
assert.equal(new Set(all.map(x=>x.id)).size,144);
for(const item of all){
 assert.equal(item.distractors.length,3,item.word);
 assert.equal(new Set([item.word,...item.distractors].map(normalizeEnglish)).size,4,item.word);
}
for(const item of six)assert.ok(item.aliases.every(a=>judgeAnswer(item,a,'en-cn')),item.word);
assert.equal(judgeAnswer(six.find(x=>x.word==='superior'),'比較差','en-cn'),false);
for(const slug of ['book-l6','book-4-6']){
 const source=fs.readFileSync(new URL('../en-'+slug+'.js',import.meta.url),'utf8');
 const grade=new Function('judgeAnswer','normalizeEnglish',source.slice(source.indexOf('function grade'),source.indexOf('const modeNames'))+'; return grade;')(judgeAnswer,normalizeEnglish);
 for(const [word,answer,ok] of [['set off',' SET   OFF ',true],['come upon','come across',true],['cling to','cling on to',true],['for the sake of',"for her sake",true],['in return','in return for',true],['skillfully','skilfully',true],['gaze','glaze',false]]){
  assert.equal(grade(six.find(x=>x.word===word),answer,'cn-en'),ok,word+answer);
 }
}
console.log('PASS: scanned inventory, 144 unique source IDs, all options, L6 aliases and phrase/spelling variants.');
