// 本次段考單字頁共用介面（雜誌、4500 共用）。
// 只負責畫面與測驗流程；收藏、錯字與成績的儲存一律交給各頁原本的 StudyStore，不在這裡改動。
import {waitForSession} from './firebase-core.js';
import {choicesFor,filterWords,posLabel as basePosLabel,shuffle,summarizeAnswers} from './study-quiz-core.js';
import {makeGrader} from './vocab-grade.js';
export {makeGrader,phraseKey} from './vocab-grade.js';

const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KIND_LABELS={main:'主單字',reference:'參考字詞',phrase:'片語'};
// 有兩種拼法的字（如 disk/disc）在卡片上用課本寫法顯示。
const shown=item=>item.display||item.word;
const posLabel=pos=>pos==='phr.'?'片語':pos==='v.'?'動詞':pos==='prep.'?'介系詞':basePosLabel(pos);
const modeNames={choice:'選擇題','type-en':'中文 → 英文','type-cn':'英文 → 中文'};
const modeRules={choice:'四個形近或易混淆的選項；選完不會自動跳題，看完解析再按下一題。','type-en':'忽略大小寫與多餘空白，但字母要拼對。題目會給字首與長度，方便分辨同義字。','type-cn':'寫出一個正確意思即可，接受常見同義說法與標點差異；沒收錄的合理答案可以自行改判。'};
const ICONS={
  speak:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
  star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8Z"/></svg>',
  chevron:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>'
};

// 片語提示：每個字留字首，其餘字母換成不換行空格隔開的底線（一個字不會被拆成兩行）；sb、sth、one’s 等佔位字照原樣顯示。
function phraseSkeleton(word){
  const keep=/^(sb|sth|one|oneself|sb’s|sb's|one’s|one's|sb\.|sth\.|sb\.\/sth\.)$/i;
  return word.trim().split(/\s+/).map(token=>keep.test(token)?token:token.split('/').map(part=>{
    const m=part.match(/^([A-Za-z])([A-Za-z]*)(.*)$/);if(!m)return part;
    return m[1]+(m[2]?'\u202f'+Array.from(m[2],()=>'_').join('\u202f'):'')+m[3];
  }).join(' / ')).join('\u2003');
}

export function startVocabPage(config){
  Object.assign(KIND_LABELS,config.kindLabels);
  let bank=[],units=[],byId=new Map(),store,session,activeTab='words',meaningMode='show',wordLetter='',quizMode='choice';
  let wordUnits=new Set(),quizUnits=new Set(),revealed=new Set(),run=null,composing=false,imeFinishedAt=0,toastTimer,confirmAction=null;
  const grade=makeGrader(config);
  const kinds=()=>[...new Set(bank.map(item=>item.kind))];
  const kindMatch=(item,kind)=>kind==='all'||(kind==='required'?item.kind!=='reference':item.kind===kind);
  const kindFilter=(items,cfg)=>filterWords(items,cfg).filter(item=>kindMatch(item,cfg.kind));
  const source=item=>`${item.unit} · ${KIND_LABELS[item.kind]} ${item.number} · p.${item.page}`;

  function toast(message){$('toast').textContent=message;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2600);}
  function posHTML(item){return item.senses.map(s=>`<span class="pos-tag">${esc(s.pos)} <small>${esc(posLabel(s.pos))}</small></span>`).join(' ');}
  function sensesHTML(item){return item.senses.map(s=>`<div class="sense"><span class="pos-tag">${esc(s.pos)} <small>${esc(posLabel(s.pos))}</small></span><p>${esc(s.meaning)}</p></div>`).join('');}
  function badgesHTML(item){
    const parts=[];
    if(item.level)parts.push(`<span class="badge">${esc(item.level)}</span>`);
    if(item.years?.length)parts.push(`<span class="badge badge--exam" title="大考出現年度">大考 ${item.years.map(esc).join('・')}</span>`);
    return parts.join('');
  }
  function renderStats(){
    const starred=bank.filter(item=>store.state.starred[item.id]===true).length,wrong=bank.filter(item=>store.state.wrong[item.id]===true).length;
    if($('statStarred'))$('statStarred').textContent=starred;
    if($('statWrong'))$('statWrong').textContent=wrong;
  }
  function renderUnits(root,selected){
    const kind=$(root==='wordUnits'?'wordKind':'quizKind').value;
    $(root).innerHTML=units.map(u=>`<button type="button" class="chip" data-unit="${esc(u.id)}" aria-pressed="${selected.has(u.id)}">${esc(u.id)} <small>${bank.filter(item=>item.unit===u.id&&kindMatch(item,kind)).length}</small></button>`).join('');
  }
  function selectAll(selected){if(selected.size===units.length)selected.clear();else units.forEach(u=>selected.add(u.id));}
  function filterConfig(forQuiz=false){return {units:[...(forQuiz?quizUnits:wordUnits)],letter:forQuiz?$('quizLetter').value:wordLetter,scope:$(forQuiz?'quizScope':'wordScope').value,kind:$(forQuiz?'quizKind':'wordKind').value,search:forQuiz?'':$('wordSearch').value,...store.state};}
  function renderAlphabet(){
    const available=new Set(bank.filter(item=>wordUnits.has(item.unit)&&kindMatch(item,$('wordKind').value)).map(item=>item.word[0].toUpperCase()));
    $('alphabet').innerHTML='<button type="button" data-letter="" aria-pressed="'+(!wordLetter)+'">全部</button>'+Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ',letter=>`<button type="button" data-letter="${letter}" aria-pressed="${wordLetter===letter}" ${available.has(letter)?'':'disabled'}>${letter}</button>`).join('');
  }
  function wordCard(item){
    const visible=meaningMode==='show'||revealed.has(item.id),star=store.state.starred[item.id]===true,weak=store.state.wrong[item.id]===true;
    const body=visible
      ?`${sensesHTML(item)}<details class="word-note"><summary>${ICONS.chevron}<span>用法與易錯處</span></summary><p>${esc(item.note)}</p></details>${meaningMode==='tap'?'<button type="button" class="word-hide" data-action="conceal">收起中文</button>':''}`
      :`<div class="word-pos">${posHTML(item)}</div><button type="button" class="reveal-word" data-action="reveal">點一下看中文</button>`;
    return `<article class="word-card${star?' is-starred':''}${weak?' is-weak':''}" data-kind="${item.kind}" data-id="${item.id}">
      <div class="word-top"><div class="word-head"><span class="word-source">${esc(source(item))}</span><h2 class="word-title" lang="en">${esc(shown(item))}</h2></div>
      <div class="word-tools"><button type="button" class="word-tool" data-action="speak" aria-label="朗讀 ${esc(item.word)}" title="朗讀">${ICONS.speak}</button><button type="button" class="word-tool word-tool--star" data-action="star" aria-label="${star?'取消收藏':'收藏難字'} ${esc(item.word)}" aria-pressed="${star}">${ICONS.star}</button></div></div>
      ${(item.level||item.years?.length||weak)?`<div class="word-badges">${badgesHTML(item)}${weak?'<span class="badge badge--weak">待複習</span>':''}</div>`:''}
      ${body}</article>`;
  }
  function renderWords(){
    let filtered=kindFilter(bank,filterConfig());
    if($('wordOrder').value==='az')filtered.sort((a,b)=>a.word.localeCompare(b.word,'en'));
    $('wordCount').textContent=`顯示 ${filtered.length} / ${bank.length} 項`;
    $('wordList').innerHTML=filtered.length?filtered.map(wordCard).join(''):'<div class="empty-card"><b>這個範圍沒有字</b><span>試試調整回次、字首、範圍或搜尋條件。</span></div>';
    renderStats();
  }
  function speak(item){
    if(!('speechSynthesis' in window)){toast('這個瀏覽器暫不支援朗讀。');return;}
    speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(item.word.replace(/\b(sb|sth)\b\.?(’s|'s)?/gi,' ').replace(/\//g,' '));utterance.lang='en-US';utterance.rate=.82;
    const voice=speechSynthesis.getVoices().find(v=>v.lang==='en-US');if(voice)utterance.voice=voice;
    utterance.onerror=()=>toast('朗讀暫時不可用，可稍後再試。');speechSynthesis.speak(utterance);
  }
  function renderPool(){
    const pool=kindFilter(bank,filterConfig(true)),requested=$('quizCount').value;
    const count=requested==='all'?pool.length:Math.min(Number(requested),pool.length);
    $('poolCount').textContent=pool.length;$('actualCount').textContent=count?`本次隨機出 ${count} 題`:'這個範圍沒有可以出的題目';
    $('startQuiz').disabled=count===0;$('quizRule').textContent=modeRules[quizMode];
  }
  function setRunning(value){document.body.classList.toggle('is-running',value);}
  function setTab(tab){
    if(activeTab==='quiz'&&tab==='words'&&run&&!$('quizRun').hidden)pauseRun();
    activeTab=tab;
    for(const value of ['words','quiz']){$(value+'Tab').setAttribute('aria-selected',String(tab===value));$(value+'Tab').tabIndex=tab===value?0:-1;$(value+'Panel').hidden=tab!==value;}
    document.querySelector('[role="tablist"]').dataset.active=tab;
    if(tab==='words')renderWords();else{renderPool();renderResume();}
    const anchor=$('panelAnchor');if(anchor&&anchor.getBoundingClientRect().top<0)anchor.scrollIntoView({block:'start'});
  }
  function elapsedMs(){return run?run.elapsedMs+(run.activeAt?Date.now()-run.activeAt:0):0;}
  function saveDraft(){
    if(!run)return;
    store.saveDraft({version:config.bankVersion,ids:run.ids,index:run.index,answers:run.answers,config:run.config,
      mode:run.mode,elapsedMs:elapsedMs(),startedAtMs:run.startedAtMs,typed:$('typedAnswer').value,options:run.options});
  }
  function validDraft(d){
    return d&&d.version===config.bankVersion&&Array.isArray(d.ids)&&d.ids.length>0&&d.ids.every(id=>byId.has(id))
      &&new Set(d.ids).size===d.ids.length&&Number.isInteger(d.index)&&d.index>=0&&d.index<d.ids.length
      &&Array.isArray(d.answers)&&[d.index,d.index+1].includes(d.answers.length)&&d.answers.every((a,i)=>a.id===d.ids[i]&&typeof a.correct==='boolean')
      &&Object.hasOwn(modeNames,d.mode)&&d.config&&Number.isFinite(d.elapsedMs);
  }
  function renderResume(){const draft=store.getDraft();$('resumeBanner').hidden=!validDraft(draft)||!$('quizRun').hidden||!$('quizResult').hidden;if(validDraft(draft))$('resumeCopy').textContent=`${modeNames[draft.mode]} · 已答 ${draft.answers.length} / ${draft.ids.length} 題`;}
  function askDiscard(action){confirmAction=action;$('discardDialog').showModal();}
  function startRun(items,mode,cfg){
    run={ids:shuffle(items).map(item=>item.id),index:0,answers:[],mode,config:cfg,elapsedMs:0,activeAt:Date.now(),startedAtMs:Date.now(),options:[]};
    $('quizSetup').hidden=true;$('quizResult').hidden=true;$('quizRun').hidden=false;$('resumeBanner').hidden=true;setRunning(true);
    renderQuestion();saveDraft();
  }
  function startFromSetup(){
    const pool=kindFilter(bank,filterConfig(true));if(!pool.length)return;
    const count=$('quizCount').value==='all'?pool.length:Math.min(Number($('quizCount').value),pool.length);
    const cfg={units:[...quizUnits],letter:$('quizLetter').value,scope:$('quizScope').value,kind:$('quizKind').value,count};
    const action=()=>startRun(shuffle(pool).slice(0,count),quizMode,cfg);
    if(validDraft(store.getDraft()))askDiscard(action);else action();
  }
  function resumeRun(){
    const draft=store.getDraft();if(!validDraft(draft)){toast('暫存版本已變更，請重新選擇範圍。');renderResume();return;}
    run={...draft,activeAt:Date.now()};$('quizSetup').hidden=true;$('quizResult').hidden=true;$('quizRun').hidden=false;$('resumeBanner').hidden=true;setRunning(true);
    renderQuestion(draft.typed||'',draft.options);
  }
  function pauseRun(){
    if(!run)return;saveDraft();run.elapsedMs=elapsedMs();run.activeAt=null;
    $('quizRun').hidden=true;$('quizSetup').hidden=false;setRunning(false);renderResume();renderPool();toast('已暫存，可以稍後繼續。');
  }
  function renderQuestion(typed='',savedOptions){
    const item=byId.get(run.ids[run.index]),answered=run.answers.length>run.index,isChoice=run.mode==='choice',englishPrompt=run.mode==='type-cn';
    $('questionProgress').textContent=`${run.index+1} / ${run.ids.length} 題 · ${modeNames[run.mode]}`;
    const percent=Math.round(run.index/run.ids.length*100);$('progressFill').style.width=percent+'%';$('progressBar').setAttribute('aria-valuenow',String(percent));
    $('questionLabel').textContent=`${config.setName} · ${item.unit} · ${KIND_LABELS[item.kind]} ${item.number}`;
    $('questionPos').innerHTML=posHTML(item);
    $('questionPrompt').textContent=englishPrompt?shown(item):item.meaning;$('questionPrompt').classList.toggle('is-chinese',!englishPrompt);
    $('questionPrompt').setAttribute('lang',englishPrompt?'en':'zh-Hant');
    $('questionHint').textContent=englishPrompt?'寫出一個正確的中文意思即可。':item.kind==='phrase'?`提示：${phraseSkeleton(item.word)}`:`字首 ${item.word[0]} · ${item.word.replace(/\s/g,'').length} 個字母`;
    $('questionOptions').hidden=!isChoice;$('answerForm').hidden=isChoice;
    run.options=isChoice&&Array.isArray(savedOptions)&&savedOptions.length===4&&savedOptions.includes(item.word)?savedOptions:choicesFor(item);
    $('questionOptions').innerHTML=run.options.map((word,index)=>`<button type="button" class="q-option" data-choice="${esc(word)}" lang="en"><span class="q-key">${index+1}</span><span class="q-text">${esc(word)}</span></button>`).join('');
    $('typedAnswer').value=typed;$('typedAnswer').readOnly=false;$('typedAnswer').placeholder=englishPrompt?'輸入中文意思':'輸入英文拼字';$('typedAnswer').setAttribute('lang',englishPrompt?'zh-Hant':'en');
    $('typedAnswer').enterKeyHint='send';$('submitAnswer').disabled=false;
    $('answerFeedback').hidden=true;$('skipQuestion').hidden=false;$('nextQuestion').hidden=true;
    $('quizDock').dataset.state=answered?'answered':'open';
    if(answered){renderFeedback();$('nextQuestion').focus({preventScroll:true});}
    else if(!isChoice)$('typedAnswer').focus({preventScroll:true});else $('questionPrompt').focus({preventScroll:true});
    $('quizRun').scrollIntoView({block:'start'});
  }
  function submit(input,skipped=false){
    if(!run||run.answers.length>run.index)return;
    if(!skipped&&!String(input).trim()){toast('先輸入答案，或按「還不會」。');return;}
    const item=byId.get(run.ids[run.index]);
    const correct=!skipped&&(run.mode==='choice'?input===item.word:grade(item,input,run.mode==='type-cn'?'en-cn':'cn-en'));
    run.answers.push({id:item.id,input:skipped?'（還不會）':String(input).trim(),correct,skipped,manual:false});
    store.set('wrong',item.id,!correct);renderFeedback();saveDraft();renderStats();
    $('answerFeedback').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }
  function renderFeedback(){
    const item=byId.get(run.ids[run.index]),answer=run.answers[run.index];if(!answer)return;
    $('typedAnswer').readOnly=true;$('typedAnswer').enterKeyHint='next';$('submitAnswer').disabled=true;
    $('questionOptions').querySelectorAll('button').forEach(button=>{button.disabled=true;button.classList.toggle('correct',button.dataset.choice===item.word);button.classList.toggle('incorrect',!answer.correct&&button.dataset.choice===answer.input);});
    const feedback=$('answerFeedback');feedback.className='feedback '+(answer.correct?'vok':'vno');feedback.hidden=false;
    feedback.innerHTML=`<div class="feedback-head"><span class="feedback-icon" aria-hidden="true">${answer.correct?'✓':'!'}</span><h3>${answer.correct?(answer.manual?'已依你的判讀改為答對':'答對了'):'這個再記一下'}</h3></div><div class="correct-word" lang="en">${esc(shown(item))}</div>${sensesHTML(item)}<p class="explanation">${esc(item.note)}</p>${!answer.correct&&!answer.skipped?`<p class="caption">你的答案：${esc(answer.input)}</p>`:''}${!answer.correct&&run.mode==='type-cn'&&!answer.skipped?'<p class="caption">系統比對的是整理好的同義說法；如果你的寫法意思相同，可以自行改判。</p><button type="button" class="btn btn--soft" id="acceptMeaning">意思正確，改判答對</button>':''}${answer.manual?'<p class="caption">這題會保留「自行改判」標記。</p>':''}`;
    $('skipQuestion').hidden=true;$('nextQuestion').hidden=false;$('nextQuestion').textContent=run.index===run.ids.length-1?'查看結果 →':'下一題 →';
    $('quizDock').dataset.state='answered';
  }
  function acceptMeaning(){
    const answer=run?.answers[run.index];if(!answer||answer.correct||run.mode!=='type-cn')return;
    answer.correct=true;answer.manual=true;store.set('wrong',answer.id,false);renderFeedback();saveDraft();renderStats();
  }
  function nextQuestion(){
    if(!run||run.answers.length<=run.index)return;
    if(run.index+1===run.ids.length){finishRun();return;}
    run.index++;renderQuestion();saveDraft();
  }
  function finishRun(){
    const completed=run,summary=summarizeAnswers(completed.answers),durationSeconds=Math.max(1,Math.round(elapsedMs()/1000));
    completed.elapsedMs=elapsedMs();completed.activeAt=null;
    $('quizRun').hidden=true;$('quizResult').hidden=false;$('quizSetup').hidden=true;$('resumeBanner').hidden=true;setRunning(false);
    $('progressFill').style.width='100%';$('progressBar').setAttribute('aria-valuenow','100');
    $('resultScore').innerHTML=`${summary.score}<small>%</small>`;$('resultRing').style.setProperty('--score',summary.score);
    $('resultTitle').textContent=summary.correct===summary.total?'這一輪全部答對':'這一輪完成了';
    $('resultScope').textContent=`${completed.config.units.join('、')} · ${modeNames[completed.mode]}${completed.config.scope==='retry'?' · 錯題重測':''}`;
    const minutes=Math.floor(durationSeconds/60),seconds=durationSeconds%60;
    $('resultStats').innerHTML=`<div><b>${summary.correct} / ${summary.total}</b><span>本次答對</span></div><div><b>${summary.total-summary.correct}</b><span>待加強</span></div><div><b>${minutes}:${String(seconds).padStart(2,'0')}</b><span>作答時間</span></div>`;
    $('retryWrong').hidden=summary.correct===summary.total;
    $('resultAnswers').innerHTML=completed.answers.map((answer,index)=>{const item=byId.get(answer.id);return `<details class="answer-row ${answer.correct?'is-right':'is-wrong'}" ${answer.correct?'':'open'}><summary><span class="answer-mark" aria-hidden="true">${answer.correct?'✓':'✕'}</span><span class="answer-word" lang="en">${index+1}. ${esc(shown(item))}</span><span class="answer-state">${answer.correct?'答對':'待複習'}${answer.manual?'（自行改判）':''}</span></summary><div class="answer-body"><small>${esc(item.unit)} · 第 ${item.number} ${item.kind==='phrase'?'組片語':'字'}　你的答案：${esc(answer.input)}</small>${sensesHTML(item)}<p>${esc(item.note)}</p></div></details>`;}).join('');
    const completedAtMs=Date.now(),id=config.attemptPrefix+(crypto.randomUUID?crypto.randomUUID():completedAtMs+'-'+Math.random().toString(36).slice(2));
    const record={id,pageId:config.pageId,pageTitle:document.title,subject:'english',period:config.period,score:summary.score,
      correctCount:summary.correct,totalQuestions:summary.total,durationSeconds,completedAtMs,path:location.pathname,
      quizConfig:{...completed.config,mode:completed.mode},manualCorrections:completed.answers.filter(a=>a.manual).length,
      answers:completed.answers.map(a=>({...a,term:byId.get(a.id).word})),
      wrongItems:completed.answers.filter(a=>!a.correct).map(a=>{const item=byId.get(a.id);return {term:item.word,meaning:item.meaning,question:completed.mode==='type-cn'?item.word:item.meaning,correctAnswer:completed.mode==='type-cn'?item.meaning:item.word,userAnswer:a.input,lesson:config.lessonPrefix+item.unit,subject:'english'};})};
    // 先寫進待上傳清單，網路中斷也能安全重試（沿用原本的儲存流程）。
    store.enqueueAttempt(record);store.clearDraft();renderWords();$('resultTitle').tabIndex=-1;$('resultTitle').focus({preventScroll:true});
    $('quizResult').scrollIntoView({block:'start'});
  }
  function bind(){
    $('wordsTab').onclick=()=>setTab('words');$('quizTab').onclick=()=>setTab('quiz');
    document.querySelector('[role="tablist"]').addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const tab=event.key==='Home'?'words':event.key==='End'?'quiz':activeTab==='words'?'quiz':'words';setTab(tab);$(tab+'Tab').focus();});
    for(const [root,selected,render] of [['wordUnits',wordUnits,()=>{renderAlphabet();renderWords();}],['quizUnits',quizUnits,renderPool]]){
      $(root).addEventListener('click',event=>{const button=event.target.closest('[data-unit]');if(!button)return;selected.has(button.dataset.unit)?selected.delete(button.dataset.unit):selected.add(button.dataset.unit);renderUnits(root,selected);render();});
    }
    $('allWordUnits').onclick=()=>{selectAll(wordUnits);renderUnits('wordUnits',wordUnits);renderAlphabet();renderWords();};
    $('allQuizUnits').onclick=()=>{selectAll(quizUnits);renderUnits('quizUnits',quizUnits);renderPool();};
    $('wordKind').onchange=()=>{renderUnits('wordUnits',wordUnits);renderAlphabet();renderWords();};$('quizKind').onchange=()=>{renderUnits('quizUnits',quizUnits);renderPool();};
    $('wordSearch').oninput=renderWords;$('wordScope').onchange=renderWords;$('wordOrder').onchange=renderWords;
    $('alphabet').onclick=event=>{const button=event.target.closest('[data-letter]');if(!button||button.disabled)return;wordLetter=button.dataset.letter;renderAlphabet();renderWords();};
    $('meaningMode').onclick=event=>{const button=event.target.closest('[data-mode]');if(!button)return;meaningMode=button.dataset.mode;revealed.clear();$('meaningMode').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderWords();};
    $('wordList').onclick=event=>{
      const button=event.target.closest('[data-action]'),card=button?.closest('[data-id]');if(!button||!card)return;const item=byId.get(card.dataset.id);
      if(button.dataset.action==='speak'){speak(item);return;}
      if(button.dataset.action==='star')store.set('starred',item.id,!store.state.starred[item.id]);
      else if(button.dataset.action==='reveal')revealed.add(item.id);else if(button.dataset.action==='conceal')revealed.delete(item.id);
      const action=button.dataset.action;renderWords();renderPool();
      const replacement=$('wordList').querySelector(`[data-id="${item.id}"] [data-action="${action==='reveal'?'conceal':action==='conceal'?'reveal':action}"]`);replacement?.focus({preventScroll:true});
      if(action==='star')toast(store.state.starred[item.id]?`已收藏 ${item.word}`:`已取消收藏 ${item.word}`);
    };
    $('quizMethods').onclick=event=>{const button=event.target.closest('[data-mode]');if(!button)return;quizMode=button.dataset.mode;$('quizMethods').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderPool();};
    for(const id of ['quizLetter','quizScope','quizCount'])$(id).onchange=renderPool;
    $('startQuiz').onclick=startFromSetup;$('resumeQuiz').onclick=resumeRun;$('pauseQuiz').onclick=pauseRun;
    $('discardDraft').onclick=()=>askDiscard(()=>{store.clearDraft();run=null;renderResume();});
    $('cancelDiscard').onclick=()=>$('discardDialog').close();$('confirmDiscard').onclick=()=>{$('discardDialog').close();store.clearDraft();const action=confirmAction;confirmAction=null;action?.();};
    $('questionOptions').onclick=event=>{const button=event.target.closest('[data-choice]');if(button&&!button.disabled)submit(button.dataset.choice);};
    $('answerForm').onsubmit=event=>{event.preventDefault();if(composing||Date.now()-imeFinishedAt<80)return;submit($('typedAnswer').value);};
    $('typedAnswer').addEventListener('compositionstart',()=>composing=true);$('typedAnswer').addEventListener('compositionend',()=>{composing=false;imeFinishedAt=Date.now();saveDraft();});
    $('typedAnswer').addEventListener('input',()=>{if(!composing)saveDraft();});
    $('skipQuestion').onclick=()=>submit('',true);$('nextQuestion').onclick=nextQuestion;
    $('answerFeedback').onclick=event=>{if(event.target.closest('#acceptMeaning'))acceptMeaning();};
    $('retryWrong').onclick=()=>{const items=run.answers.filter(a=>!a.correct).map(a=>byId.get(a.id));if(items.length)startRun(items,run.mode,{...run.config,scope:'retry',count:items.length});};
    $('newQuiz').onclick=()=>{run=null;$('quizResult').hidden=true;$('quizSetup').hidden=false;setRunning(false);renderPool();renderResume();};
    $('retrySync').onclick=()=>store.flush();
    document.addEventListener('keydown',event=>{
      if(activeTab!=='quiz'||$('quizRun').hidden||!run||event.defaultPrevented||event.repeat||event.isComposing||composing||event.keyCode===229||Date.now()-imeFinishedAt<80||event.altKey||event.ctrlKey||event.metaKey)return;
      if(event.target.closest('dialog,select,textarea'))return;
      const answered=run.answers.length>run.index;
      if(event.key==='Enter'){
        // 明確的按鈕維持自己的功能（暫存、改判、揭曉等）。
        const button=event.target.closest('button');
        if(button&&!['submitAnswer','nextQuestion'].includes(button.id)&&!button.classList.contains('q-option'))return;
        if(answered){event.preventDefault();nextQuestion();}
        else if(run.mode!=='choice'){event.preventDefault();submit($('typedAnswer').value);}
      }else if(run.mode==='choice'&&!answered&&/^[1-4]$/.test(event.key)&&!event.target.matches('input')){
        event.preventDefault();submit(run.options[Number(event.key)-1]);
      }
    });
    function stopTimer(){if(run&&!$('quizRun').hidden){run.elapsedMs=elapsedMs();run.activeAt=null;saveDraft();}}
    window.addEventListener('pagehide',stopTimer);
    window.addEventListener('pageshow',()=>{if(run&&!$('quizRun').hidden&&!document.hidden)run.activeAt=Date.now();});
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden)stopTimer();else if(run&&!$('quizRun').hidden)run.activeAt=Date.now();
    });
    const bar=document.querySelector('.topbar');
    if(bar){const onScroll=()=>bar.classList.toggle('is-scrolled',scrollY>8);addEventListener('scroll',onScroll,{passive:true});onScroll();}
  }
  function applyKindOptions(){
    // 只有主單字的範圍不需要「字詞類型」選單。
    const available=kinds();
    if(!available.includes('phrase')){document.querySelectorAll('[data-kind-control]').forEach(el=>el.hidden=true);}
    if(units.length<2)document.querySelectorAll('[data-unit-control]').forEach(el=>el.hidden=true);
  }

  async function init(){
    try{
      session=await waitForSession();if(!config.canUse(session)){location.replace('index.html');return;}
      // 確認管理員或已開放帳號後才載入題庫。
      const data=await config.loadBank();bank=data.SECOND_VOCAB;units=data.VOCAB_UNITS;byId=new Map(bank.map(item=>[item.id,item]));
      if(bank.length!==config.expected.items||units.length!==config.expected.units)throw new Error('Unexpected word-bank size');
      store=new config.Store(session,(message,state)=>{$('syncStatus').textContent=message;$('syncLine').dataset.state=state;$('retrySync').hidden=state!=='error';});
      const params=new URLSearchParams(location.search),requested=params.get('unit'),defaults=units.some(u=>u.id===requested)?[requested]:units.map(u=>u.id);
      wordUnits=new Set(defaults);quizUnits=new Set(defaults);
      applyKindOptions();
      renderUnits('wordUnits',wordUnits);renderUnits('quizUnits',quizUnits);
      $('quizLetter').insertAdjacentHTML('beforeend',Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ',letter=>`<option value="${letter}">${letter}</option>`).join(''));
      bind();renderAlphabet();renderWords();renderPool();renderResume();
      $('pageLoading').hidden=true;$('studyContent').hidden=false;setTab(params.get('tab')==='quiz'?'quiz':'words');store.flush();
    }catch(error){console.error('Vocabulary load failed',error);$('pageLoading').hidden=true;$('studyContent').hidden=true;$('pageLoadError').hidden=false;}
  }
  $('retryPage').onclick=()=>location.reload();
  init();
}
