// 純比對函式（不連 Firebase），單字頁與測試共用。
import {judgeAnswer,normalizeEnglish} from './study-quiz-core.js';

// 片語比對：sb / sth / one’s / 代名詞這些課本佔位字可寫可不寫，其餘字母要拼對。
export function phraseKey(value){
  return String(value??'').normalize('NFKC').toLowerCase().replace(/[’‘`´]/g,"'")
    .replace(/\.(?=')/g,'')
    .replace(/\b(sb|somebody|someone|one)'s\b/g,' ')
    .replace(/\b(sb|sth|somebody|someone|something|one|ones|my|your|his|her|its|our|their|it|them|him|me|us|you|a|an|the|only|n|v|oneself|myself|yourself|himself|herself|itself|ourselves|yourselves|themselves)\b/g,' ')
    .replace(/favour/g,'favor').replace(/[^a-z]/g,'');
}
export function makeGrader({variants={},phraseForms={}}={}){
  return function grade(item,input,direction){
    if(direction==='cn-en'&&item.kind==='phrase'){
      const target=phraseKey(input);
      return [item.word,...(item.forms||[]),...(phraseForms[item.word]||[])].some(value=>phraseKey(value)===target);
    }
    if(direction==='cn-en'&&(variants[item.word]||[]).some(value=>normalizeEnglish(value)===normalizeEnglish(input)))return true;
    return judgeAnswer(item,input,direction);
  };
}
