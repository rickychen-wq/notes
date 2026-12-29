// 4500 本次段考範圍（12-2、13-1、13-2）：畫面與測驗流程在 vocab-app.js；這裡只放題庫設定。
// 開放名單沿用「本次段考」名單（mag202612AllowedUids），收藏／錯字存在 vocab202612，成績編號 m3w-。
import {startVocabPage} from './vocab-app.js?v=20261223';
import {StudyStore} from './vocab-202612-store.js';

export const PAGE_CONFIG={
  pageId:'en-4500-202612',setName:'4500 單字',lessonPrefix:'4500 ',period:'2026-12',
  attemptPrefix:'m3w-',bankVersion:'4500-202612-20261216',expected:{items:146,units:3},
  variants:{rumor:['rumour'],disk:['disc'],microphone:['mike','mic'],jewelry:['jewellery']},phraseForms:{},
  canUse:session=>session?.profile?.role==='admin'||session?.contentAccess?.mag202612===true,
  loadBank:()=>import('./en-4500-202612-data.js?v=20261229'),Store:StudyStore
};
startVocabPage(PAGE_CONFIG);
