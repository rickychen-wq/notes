// 課本單字：題庫內容與比對規則。
import assert from 'node:assert/strict';
import {SECOND_VOCAB as words,VOCAB_UNITS as units} from '../en-book-202612-data.js';
import {judgeAnswer,acceptedChinese,normalizeEnglish} from '../study-quiz-core.js';
import {makeGrader} from '../vocab-grade.js';
const grade=makeGrader(),of=kind=>words.filter(w=>w.kind===kind),find=t=>words.find(w=>w.word===t);
const numbered=u=>of('main').filter(w=>w.unit===u&&/^\d+$/.test(w.number)).map(w=>w.word);
assert.deepEqual(numbered('L8'),['abuse','highlight','economy','demand','illegally','lure','herd','brutal','operator','mercilessly','strike','commit','obedient','tame','vulnerable','permanent','adequate','exhaustion','complex','intelligent']);
assert.deepEqual([units[1].main,units[1].reference,units[1].phrase,units[1].count],[32,9,28,69]);
assert.deepEqual(numbered('L7'),['theory','psychology','demonstrate','interpret','stiff','scratch','exhibit','gesture','moreover','conscious','observe','reverse','significant','circumstance','initially','glance','automatically','track','adore','affection','interact','meaningful','fellow']);
assert.deepEqual([units[0].main,units[0].reference,units[0].phrase,units[0].count],[34,13,29,76]);
assert.equal(new Set(words.map(w=>w.id)).size,145);
for(const w of words){
  assert.match(w.id,/^L\d-(?:\d+[ab]?|[pr]\d+)$/);assert.ok(w.note&&(w.unit==='L7'?w.page>=181&&w.page<=188:w.page>=204&&w.page<=210)&&w.senses.every(s=>s.pos&&s.meaning),w.word);
  assert.equal(w.distractors.length,3,w.word);assert.equal(new Set([w.word,...w.distractors].map(normalizeEnglish)).size,4,w.word);
  for(const c of acceptedChinese(w))assert.ok(judgeAnswer(w,c,'en-cn'),w.word+' '+c);
  assert.ok(grade(w,w.word.toUpperCase(),'cn-en'),w.word);assert.ok(!grade(w,w.word+'x','cn-en'),w.word);
  for(const d of w.distractors)assert.ok(!grade(w,d,'cn-en'),w.word+' = '+d);
}
for(const [t,i] of [['track sb./sth. down','track him down'],['be/become conscious of','become conscious of'],['scratch one’s head','scratch his head'],['make a gesture at sb.','make a gesture at her'],['have a theory that...','have a theory that'],['lure A into B','lure into'],['commit oneself to N/V-ing','commit himself to'],['be/go/come out on strike','go on strike'],['demand to V','demand to'],['herd of cattle/deer/elephants','a herd of deer'],['cannot resist the lure of sth.','can’t resist the lure of'],['commit an offence','commit an offense']])assert.ok(grade(find(t),i,'cn-en'),t);
for(const [t,i] of [['interact with','和…互動'],['reverse','相反'],['glance at','瞥看一眼'],['conscious','意識到'],['automatically','自動'],['commit','犯罪'],['strike','罷工'],['herd of cattle/deer/elephants','牛群'],['legal','法律的'],['be vulnerable to','易受…傷害的']])assert.ok(grade(find(t),i,'en-cn'),t+' '+i);
console.log('PASS: Lesson 7 (34+13+29) and Lesson 8 (32+9+28) inventory.');
