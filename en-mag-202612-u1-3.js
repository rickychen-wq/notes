// 雜誌 U1～U3：畫面與測驗流程在 vocab-app.js；這裡只放這一份題庫的設定。
// 成績紀錄格式（pageId、period、m3- 編號、課程名稱）與改版前完全相同。
import {startVocabPage} from './vocab-app.js';
import {StudyStore} from './mag-202612-store.js';

export const PAGE_CONFIG={
  pageId:'en-mag-202612-u1-3',setName:'雜誌 U1～U3',lessonPrefix:'雜誌 U1～U3 ',period:'2026-12',
  attemptPrefix:'m3-',bankVersion:'mag-202612-20261215',expected:{items:35,units:3},
  variants:{memorize:['memorise']},phraseForms:{'date back':['date back to','date from']},
  canUse:session=>session?.profile?.role==='admin'||session?.contentAccess?.mag202612===true,
  loadBank:()=>import('./en-mag-202612-u1-3-data.js'),Store:StudyStore
};
startVocabPage(PAGE_CONFIG);
