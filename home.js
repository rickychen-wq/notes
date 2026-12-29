import {formatDuration,waitForSession} from './firebase-core.js';
import {getUserStats} from './analytics.js';

// 只讀取帳戶與統計來顯示首頁；不寫入任何資料。
function taipeiParts(){
  const now=new Date();
  const hour=Number(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Taipei',hour:'numeric',hourCycle:'h23'}).format(now));
  const day=new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',month:'numeric',day:'numeric'}).format(now);
  const weekday=new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',weekday:'short'}).format(now);
  return {hour,label:day+' '+weekday};
}
function greetingFor(hour){
  if(hour>=5&&hour<11)return '早安';
  if(hour>=11&&hour<14)return '午安';
  if(hour>=14&&hour<18)return '下午好';
  if(hour>=18&&hour<23)return '晚上好';
  return '夜深了';
}
function countTrue(map,prefix=''){return Object.entries(map&&typeof map==='object'?map:{}).filter(([key,value])=>value===true&&key.startsWith(prefix)).length;}
function showCount(id,text,count){const el=document.getElementById(id);if(!el)return;el.textContent=text+' '+count;el.hidden=!count;}

async function start(){
  const session=await waitForSession();
  const time=taipeiParts();
  document.getElementById('todayChip').textContent=time.label;
  document.getElementById('homeGreeting').textContent=greetingFor(time.hour)+'，'+session.profile.name;
  const isAdmin=session.profile.role==='admin';document.getElementById('homeRole').textContent=isAdmin?'管理員':'學習者';
  document.getElementById('manageLink').hidden=!isAdmin;
  const canMagazine=isAdmin||session.contentAccess?.mag202612===true;
  document.getElementById('currentMagazineWorkspace').hidden=!canMagazine;
  document.getElementById('preparingPanel').hidden=canMagazine;
  document.getElementById('homeLead').textContent=canMagazine?'英文已上線：課本 L7～L8、雜誌 U1～U3、4500 12\u20112～13\u20112，今天從哪一份開始？':'新的範圍與複習內容正在整理。';
  const mag=session.profile.mag202612||{},vocab=session.profile.vocab202612||{},book=session.profile.book202612||{};
  // L8 舊的搭配片語（p1–p28）已經下架，不算進數量。
  for(const map of [book.starred,book.wrong])for(const key of Object.keys(map||{}))if(/^L8-p\d{1,2}$/.test(key))delete map[key];
  for(const unit of ['L7','L8']){showCount('book'+unit+'Starred','★',countTrue(book.starred,unit+'-'));showCount('book'+unit+'Wrong','待複習',countTrue(book.wrong,unit+'-'));}
  showCount('magStarred','★',countTrue(mag.starred));showCount('magWrong','待複習',countTrue(mag.wrong));
  for(const unit of ['12-2','13-1','13-2']){const id='vocab'+unit.replace('-','');showCount(id+'Starred','★',countTrue(vocab.starred,unit+'-'));showCount(id+'Wrong','待複習',countTrue(vocab.wrong,unit+'-'));}
  if(session.preview){document.getElementById('homeSummary').textContent='最常讀英文 · 測驗平均 86%';document.getElementById('homeMetric').textContent='1 小時 18 分';return;}
  try{
    const stats=await getUserStats(session.user.uid,7);
    document.getElementById('homeSummary').textContent=stats.topSubject?'最常讀'+stats.topSubject.label+(stats.avgScore===null?'':' · 測驗平均 '+stats.avgScore+'%'):'完成第一份複習後，這裡會開始整理你的進度。';
    document.getElementById('homeMetric').textContent=formatDuration(stats.totalSeconds);
  }catch(error){console.error(error);document.getElementById('homeSummary').textContent='學習資料暫時無法同步';document.getElementById('homeMetric').textContent='—';}
}
start();
