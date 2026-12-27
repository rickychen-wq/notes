// 課本單字（L7、L8）：畫面與測驗流程在 vocab-app.js；這裡只放題庫設定。
// 開放名單沿用「本次段考」名單（mag202612AllowedUids），收藏／錯字存在 book202612，成績編號 m3b-。
import {startVocabPage} from './vocab-app.js?v=20261227';
import {StudyStore} from './book-202612-store.js?v=20261227b';

export const PAGE_CONFIG={
  pageId:'en-book-202612',setName:'課本單字',lessonPrefix:'課本 ',period:'2026-12',
  attemptPrefix:'m3b-',bankVersion:'book-202612-20261227',expected:{items:145,units:2},
  kindLabels:{reference:'補充字'},variants:{},phraseForms:{},
  canUse:session=>session?.profile?.role==='admin'||session?.contentAccess?.mag202612===true,
  loadBank:()=>import('./en-book-202612-data.js?v=20261227b'),Store:StudyStore
};
startVocabPage(PAGE_CONFIG);
