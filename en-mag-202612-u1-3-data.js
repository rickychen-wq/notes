// Manually checked against IMG_7148–IMG_7151, pages 7, 10–11 and 13.
// Only red numbered headwords and blue Language Spotlight headings are included.
export const VOCAB_UNITS=[{id:'U1',count:8},{id:'U2',count:18},{id:'U3',count:9}];
export const UNIT_TITLES={U1:'Lunar Rocket Crash Raises Concerns About Space Junk',U2:'Study Smarter, Not Harder',U3:'A Face in a Stone'};
const rows=[
['U1','main',1,'drift','v.','漂流；飄移','強調隨風、水流等移動；過去式 drifted。','draft|drive|drill','漂移|漂浮|飄動|飄流'],
['U1','main',2,'launch','v.','發射（火箭）；使（船）下水','launch a rocket 是發射火箭；launch a ship 是讓船下水。','lunch|latch|land','發射|下水|使船下水'],
['U1','main',3,'debris','n.','殘骸；廢棄物；碎片','不可數名詞；不能寫 a debris 或在字尾再加 s。','debrief|debt|deceit','廢物|殘片|碎屑'],
['U1','main',4,'fragment','n.','碎片；零碎部分','可數名詞，可用 a fragment 或 fragments；與不可數的 debris 區別。','fragrance|regiment|figment','片段|破片|殘片'],
['U1','main',5,'risky','adj.','危險的；有風險的','形容行為或情況帶有風險；不是表示「害怕的」。','rusty|rigid|brisk','冒險的|風險高的|有危險的'],
['U1','main',6,'observation','n.','觀測；觀察結果；觀測行為','make observations 是進行觀察；可指觀察這件事，也可指具體觀察結果。','reservation|occupation|obligation','觀察|觀察行為|觀測結果|觀察紀錄'],
['U1','phrase',1,'pose a danger to','phr.','對……造成危險','to 後接受影響的人或事物。pose no danger to 表示不構成危險。','pose a question to|pay attention to|take advantage of','造成危險|構成危險|帶來危險|危及'],
['U1','phrase',2,'result in','phr.','導致；造成','result in 後接結果；result from 後接原因，方向不同。','result from|take in|believe in','引起|產生結果|導致某結果'],

['U2','main',1,'percent','n.','百分之……','數字＋percent of＋名詞；後接的名詞會影響整體作主詞時的動詞單複數。','present|parent|perfect','百分之|百分比|百分率'],
['U2','main',2,'core','n.','核心；關鍵；果核','本文 core concepts 中，core 作名詞修飾 concepts，表示最核心的概念。','cord|cork|cone','中心|重點'],
['U2','main',3,'concept','n.','概念；觀念；想法','可數名詞；一個概念是 a concept，多個概念是 concepts。','concert|consent|conceit','構想|理念'],
['U2','main',4,'yield','n.','產出；收益；報酬','也可作動詞「產生（效益、成果）」。本文 high-yield topics 指值得優先投入的高效益主題。','shield|field|wield','產量|收成|回報|產生|帶來成果'],
['U2','main',5,'deserve','v.','值得；應得','可接名詞或 to V.；deserve attention 是值得注意，不是「保留注意力」。','preserve|reserve|observe','配得|值得獲得|應得到'],
['U2','main',6,'guarantee','v.','保證；確保','guarantee success 是保證成功；也可用 guarantee that＋子句。','guardian|gather|generate','擔保|保障'],
['U2','main',7,'recall','v.','記得；想起；回想起','著重把資訊從記憶中想起；recall＋名詞或 V-ing。','record|recoil|receive','回憶|回想|憶起|記起'],
['U2','main',8,'cram','v.','臨時死記硬背；將……塞滿；擠滿','cram for an exam 是考前臨時抱佛腳；過去式 crammed 要雙寫 m。','cramp|clamp|crawl','死記硬背|抱佛腳|臨時抱佛腳|硬塞|塞滿'],
['U2','main',9,'session','n.','（從事某項活動的）時段；課程；場次','指一段進行特定活動的時間，如 a study session；不是學校學期。','section|season|cession','一段時間|時段|一場|活動時段'],
['U2','main',10,'absorb','v.','吸收；理解、掌握（知識）','可指吸收水分，也可指理解新資訊；absorb information 是吸收資訊。','abstract|absolve|observe','理解|掌握|吸取'],
['U2','main',11,'retain','v.','保留；留住；記住','著重把已獲得的東西或資訊維持住；與 recall「把資訊想起來」不同。','retire|retrain|restrain','保持|保存|記住|留存'],
['U2','main',12,'memorize','v.','記住；熟記','著重透過學習把內容記進腦中；英式拼字 memorise 也可。','mesmerize|memorial|modernize','背誦|背熟|記憶|背起來'],
['U2','main',13,'overwhelming','adj.','難以承受的；壓倒性的；強烈到無法抵抗的','形容事物造成很強的壓力或影響；人感到不知所措通常用 overwhelmed。','overwhelmed|overweight|overdue','不堪負荷的|令人難以招架的|勢不可擋的|難以負荷的'],
['U2','phrase',1,'it pays to','phr.','做某事是值得的；做某事有正面效益','後接原形動詞；這裡 pays 指帶來益處，不是付款給某人。','it takes to|it leads to|it belongs to','值得做|做某事有好處|做某事值得|值得|有好處'],
['U2','phrase',2,'in one sitting','phr.','一口氣；一次不中斷地','sitting 在此指坐著從事活動的一段時間，強調中途沒有停下來。','in one sense|at one time|on one side','一次完成|一氣呵成|一次做完|一口氣完成'],
['U2','phrase',3,'half the battle','phr.','成功的一半；完成關鍵的一步','常搭配 only：雖然完成重要部分，仍有其他工作要做。','half the price|against the odds|behind the scenes','只是成功的一半|完成重要的一步|關鍵的一步|成功的一大步|完成一半'],
['U2','phrase',4,"in sb's favor",'phr.','對某人有利','sb’s 可換成 my、your、his、her、our、their 等；相反是 against sb.。','in spite of|in place of|in front of','有利|對自己有利|占優勢|對某人有幫助'],
['U2','phrase',5,'make sth count','phr.','充分利用……；讓……發揮最大價值','make＋受詞＋原形動詞 count；此處 count 表示重要、有價值。','make sth up|make sth out|make sth over','充分利用|善用|好好利用|讓某事有價值|發揮最大價值'],

['U3','main',1,'symbolic','adj.','符號的；使用符號的；象徵性的；代表的','symbolic thinking 指能利用符號代表事物的思考能力；symbolic of 是象徵……的。','sympathetic|symmetrical|systematic','象徵的|符號性的|具有象徵意義的|象徵性'],
['U3','main',2,'carve','v.','雕刻；刻寫','指用刀具在材料上雕出形狀或文字；carve a face in stone 是在石頭上雕人臉。','curve|crave|cave','雕出|刻|刻字'],
['U3','main',3,'impulse','n.','衝動；突然的強烈慾望','an impulse to V. 是想做某事的衝動；不可和 impression「印象」混淆。','impress|impose|impression','一時衝動|強烈慾望|突然想做某事的慾望'],
['U3','main',4,'resemble','v.','與……相像；與……相似','及物動詞，後面直接接受詞；不能寫 resemble to。','assemble|resent|resume','像|相像|相似|類似|長得像'],
['U3','main',5,'uncover','v.','發掘；挖出；揭露；發現','可指挖出被埋藏的東西，也可指揭露未知的事實。','recover|cover|undergo','挖掘|掘出|揭發|發現秘密|揭開'],
['U3','main',6,'witness','v.','見證；目擊','也可作名詞「目擊者」。動詞 witness an event；名詞 a witness to an event。','whiten|withstand|wistful','親眼看見|親眼目睹|看到|目睹|目擊者|證人'],
['U3','main',7,'humanity','n.','（總稱）人；人類；人性','all of humanity 指全人類；此處是集體概念，不是指單一個人。','humidity|humility|humanitarian','全人類|人道|人類整體'],
['U3','phrase',1,'take pleasure in','phr.','從……中獲得快樂；樂於做……','in 是介系詞，後接名詞或 V-ing，不接原形動詞。','take part in|take pride in|take charge of','樂於|享受|以某事為樂|從中得到樂趣|感到快樂'],
['U3','phrase',2,'date back','phr.','追溯到（過去某個時間）；始於','date back＋時間長度；date back to＋時間點或年代。通常用主動語態。','date with|back down|look ahead','追溯|可追溯至|起源於|始自'],
];
const extraSenses={yield:[{pos:'v.',meaning:'產生（效益、成果）'}],witness:[{pos:'n.',meaning:'目擊者'}]};
export const SECOND_VOCAB=rows.map(([unit,kind,number,word,pos,meaning,note,distractors,aliases])=>{
  const senses=[{pos,meaning},...(extraSenses[word]||[])];
  return {id:`dec26-${unit.toLowerCase()}-${kind}-${number}`,unit,kind,number,word,senses,meaning:senses.map(s=>s.meaning).join('；'),note,distractors:distractors.split('|'),aliases:aliases.split('|'),page:unit==='U1'?7:unit==='U2'?(kind==='phrase'&&number>1?11:10):13};
});
