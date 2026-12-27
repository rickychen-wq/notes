// 本次段考課本單字：Lesson 7 Bodies Speak Louder Than Words（p.181–188），依課本照片核對。
// 主單字＝書上編號 1–23，加上同一格粗體的衍生字（編號標「衍生」）；補充字＝書上標「補充／同義／反義」的單字；片語＝書上的「搭配」與補充片語。
// 例句不轉錄，用法說明為自行整理。
// 主單字列：[編號, 單字, '詞性|中文^詞性|中文', 用法說明, '干擾1|2|3', '可接受的其他中文', 頁碼]
// 補充字列：[單字, 詞性與中文, 用法說明, 干擾, 其他中文, 頁碼]
// 片語列：[片語, 中文, 用法說明, 干擾, 其他中文, 頁碼, '其他可接受寫法']
const SOURCE_UNITS = [
{id:'L7', title:'Lesson 7 · Bodies Speak Louder Than Words', pages:'181–188', rows:[
['1','theory','n. [CU]|學說；理論','複數 theories；in theory 理論上；have a theory that... 認為……。','therapy|theme|theater','論點',181],
['1a','theoretical','adj.|理論上的','theory 的形容詞；on a theoretical level 就理論層面而言。','theatrical|hypothetical|rhetorical','理論的',181],
['2','psychology','n. [U]|心理學','開頭的 p 不發音；major in psychology 主修心理學；psychologist 心理學家。','physiology|psychiatry|philosophy','心理',181],
['2a','psychological','adj.|心理上的','psychology 的形容詞；psychological problems 心理問題。','physiological|philosophical|psychic','心理的|心理學的',181],
['3','demonstrate','vt.|表達^vt.|展示^vi.|示威','demonstrate how to V 示範如何做某事；當不及物動詞是「示威」。','dominate|devastate|demolish','表現|示範|表示|顯示',182],
['3a','demonstration','n. [C]|表達^n. [C]|示範','as a demonstration of 作為對……的表示；give sb. a demonstration 示範給某人看。','destination|determination|domination','表示|展示|示威|示威遊行',182],
['4','interpret','vt.|理解；詮釋^vi.|口譯','interpret A as B 把 A 理解成 B；interpreter 口譯員。別和 interrupt（打斷）搞混。','interrupt|interfere|interact','解釋|解讀|翻譯',182],
['4a','interpretation','n. [CU]|解釋；詮釋','open to interpretation 可作各種詮釋。','interruption|interaction|intervention','理解|解讀|口譯',182],
['5','stiff','adj.|僵硬的','a stiff neck 脖子僵硬；常和 sore（痠痛的）一起出現。','staff|stuff|sniff','僵直的|硬的',182],
['6','scratch','vt.|搔抓^n. [C]|刮痕；抓傷','scratch one’s head 摸不著頭緒、苦思；from scratch 從頭開始。','stretch|sketch|snatch','抓|搔|抓癢|抓痕|刮傷',183],
['7','exhibit','vt.|表現；表露^vt.|展覽','同義 display；別和 prohibit（禁止）、inhibit（抑制）搞混。','inhibit|prohibit|inhabit','展示|展出|顯露',183],
['7a','exhibition','n. [S]|表現；表露^n. [CU]|展覽','an exhibition of sth. 某事物的展現；on exhibition 展覽中。','expedition|prohibition|explosion','展現|展覽會|展示|展出',183],
['8','gesture','n. [C]|手勢；姿勢^vi.|用動作示意','make a gesture at sb. 對某人做手勢；別和 posture（身體的坐姿、站姿）搞混。','pasture|texture|lecture','示意|做手勢|比手勢|動作',184],
['9','moreover','adv.|此外','同義 additionally、furthermore、in addition。是副詞不是連接詞，不能直接用逗號連接兩個句子。','however|therefore|otherwise','而且|再者|並且|另外',184],
['10','conscious','adj.|意識到；注意到','be / become conscious of 意識到……；同義 aware（也接 of）；反義 unconscious。','conscience|cautious|conscientious','有意識的|清醒的|察覺到',184],
['10a','consciousness','n. [U]|意識','regain consciousness 恢復意識；lose consciousness 失去意識。','conscience|cautiousness|consequence','知覺|清醒',184],
['11','observe','vt.|觀察^vt.|遵守','observe 有兩個意思：觀察（名詞 observation）、遵守（名詞 observance）。','obsess|preserve|deserve','觀察到|注意到',184],
['11a','observation','n. [CU]|觀察','under observation 受到察看；make an observation 進行觀察。','reservation|preservation|obligation','察看|觀察力',185],
['12','reverse','n. [S]|相反的情況或事物^vt.|反轉^adj.|相反的','quite the reverse 正好相反；in reverse 往相反方向；別和 reserve（預訂、保留）搞混。','reserve|revenge|reveal','相反的情況|相反的事物|相反|逆轉|倒轉|顛倒',185],
['13','significant','adj.|重要的；顯著的','同義 important；significant other 是「另一半、伴侶」。','magnificent|signature|sufficient','重大的|明顯的|有意義的',185],
['13a','significance','n. [U]|重要性；意義','of great significance = very significant 意義重大。','magnificence|signature|sufficiency','重要|含意',186],
['14','circumstance','n. [C]|條件；狀況^n. [U]|形勢；命運；客觀環境','常用複數；Under no circumstances 放句首時，後面要倒裝（助動詞放主詞前面）。','circumference|substance|circulation','情況|情形|環境|境遇',186],
['15','initially','adv.|起初','同義 originally、at first；相對的是 eventually（最後）。','eventually|partially|officially','最初|一開始|開始時|原本',186],
['15a','initial','adj.|最初的','the initial stage 初期；當名詞是「姓名的首字母」。','essential|partial|official','一開始的|開始的|初期的|起初的',186],
['16','glance','vi.|匆匆一瞥^n. [C]|匆匆一瞥','glance at 瞥看（刻意快速看一眼）；glimpse 是碰巧瞥見，直接接受詞。','glare|gland|balance','瞥|一瞥|瞥一眼|看一眼|匆匆看一眼|瞥見',186],
['17','automatically','adv.|無意識地；不假思索地^adv.|自動地','同義 spontaneously（自發地）；拼字注意是 -ically。','authentically|dramatically|systematically','自然而然地',187],
['17a','automatic','adj.|自動的','automatic doors 自動門。','authentic|dramatic|systematic','自動化的',187],
['18','track','vt.|追蹤','track sb./sth. down 追查到某人／事物；當名詞是「軌道、足跡」。','truck|crack|trick','跟蹤|追查',187],
['19','adore','vt.|愛慕；熱愛','adore + N／V-ing；adorable 討人喜歡的；別和 adorn（裝飾）搞混。','adorn|ignore|adopt','崇拜|喜愛|非常喜歡|愛',187],
['20','affection','n. [U]|喜愛','也可用單數 an affection；show affection to 對……表達愛意；have an affection for 鍾愛……。','infection|reflection|perfection','愛意|感情|情感|鍾愛|喜歡|愛',187],
['21','interact','vi.|互動；交流','interact with 和……互動；形容詞 interactive。','interrupt|interpret|intact','互相影響|相互影響|相互作用',188],
['21a','interaction','n. [CU]|互動','interaction with 和……的互動。','interruption|interpretation|intersection','交流|互相影響|相互作用',188],
['22','meaningful','adj.|有意義的；重要的','a meaningful discussion 有意義的討論；反義 meaningless。','meaningless|merciful|mindful','意味深長的',188],
['23','fellow','adj.|同伴的；同事的^n. [C]|同事；同輩','當形容詞只放名詞前：fellow worker 同事、fellow student 同學。','follow|yellow|hollow','同伴|夥伴|伙伴',188],
], references:[
['psychologist','n. [C]|心理學家','psychology + -ist（人）。','physiologist|psychiatrist|biologist','',181],
['display','vt.|表露','exhibit（表露）的同義字；也有「展示、陳列」的意思。','replay|dismay|delay','展示|表現|陳列|顯示',183],
['additionally','adv.|此外','moreover 的同義字。','traditionally|conditionally|accidentally','而且|再者|另外',184],
['health-conscious','adj.|注重健康的','名詞 + -conscious 表示「注重……的」。','health-related|unhealthy|unconscious','有健康意識的|重視健康的',184],
['aware','adj.|意識到','conscious 的同義字；be aware of。','award|awake|await','察覺到|知道的|有意識的',184],
['observant','adj.|觀察力敏銳的','observe 的形容詞。','obedient|abundant|servant','善於觀察的|敏銳的',185],
['originally','adv.|原本；起初','initially 的同義字。','regionally|orally|organically','最初|本來|原來',186],
['glimpse','vt.|瞥見','碰巧瞥見，直接接受詞；catch a glimpse of 瞥見……。','glitter|gleam|clasp','看一眼|瞥一眼',186],
['spontaneously','adv.|自發地','automatically 的同義字。','simultaneously|instantaneously|miscellaneous','不由自主地|自然地',187],
['adorable','adj.|討人喜歡的','adore 的形容詞。','admirable|affordable|adaptable','可愛的',187],
['affectionate','adj.|充滿感情的','affection 的形容詞。','affected|infectious|unfortunate','深情的|充滿愛的',187],
['interactive','adj.|互動的','interact 的形容詞。','inactive|attractive|intensive','互動式的',188],
['meaningless','adj.|無意義的','meaningful 的反義字。','meaningful|merciless|mindless','沒有意義的|沒意義的',188],
], phrases:[
['theory of evolution','演化論','Darwin 的理論；evolution 是「演化」。','theory of relativity|theory of education|theory of gravity','進化論',181,''],
['literary theory','文學理論','literary 是「文學的」，別和 literal（字面的）搞混。','literacy theory|literal theory|literature theme','',181,''],
['have a theory that...','認為……','that 後面接完整句子。','have a therapy that...|have a story that...|have a theme that...','認為|有個想法|有個理論',181,'have a theory'],
['on a theoretical level','就理論層面而言','介系詞用 on，level 是「層面」。','in a theatrical level|at a theoretical lever|for a theory level','就理論層面|理論上|就理論上來說',181,'at a theoretical level'],
['major in psychology','主修心理學','major in + 科目 主修……。','major at psychology|major in physiology|major on psychology','',181,''],
['as a demonstration of','作為對……的表示','後面接名詞。','as a destination of|as a determination of|as a domination of','作為表示|作為……的表現',182,''],
['open to interpretation','可作各種詮釋','to 是介系詞，後面接名詞。','open to interruption|open for interaction|open to intervention','有各種詮釋|可以有不同解釋|可做各種詮釋',182,''],
['scratch one’s head','摸不著頭緒；苦思','字面是「抓頭」。','stretch one’s head|shake one’s head|scratch one’s hand','抓頭|百思不解|絞盡腦汁',183,''],
['exhibition of sth.','某事物的展現','an exhibition of skill and courage 之類的用法。','prohibition of sth.|expedition of sth.|inhibition of sth.','展現|……的展現|某事物的表現',183,''],
['on exhibition','受展覽中','= on display。','in exhibition|at exhibition|on expedition','展覽中|展出中|正在展覽',183,''],
['make a gesture at sb.','對某人做手勢','介系詞用 at；過去式 made a gesture at。','make a guess at sb.|do a gesture on sb.|take a gesture of sb.','對某人比手勢|做手勢|比手勢',184,'make a gesture to sb.'],
['gesture politics','政治作秀','只做表面動作、沒有實際作為的政治。','gesture policies|posture politics|gesture police','',184,''],
['be/become conscious of','意識到……','= be aware of。','be cautious of|be conscience of|be conscious to','意識到|察覺到|注意到',184,'be conscious of|become conscious of|conscious of'],
['regain consciousness','恢復意識','相反是 lose consciousness 失去意識。','regain conscience|remain conscious|retain confidence','甦醒|醒過來|恢復知覺',184,''],
['under observation','受到察看','常用在住院觀察。','under obligation|in observation|under reservation','觀察中|受到觀察|接受觀察|留院觀察',185,''],
['make an observation','進行觀察','observation 前可加形容詞：make careful observations。','make a reservation|do an observation|make an obligation','觀察|做觀察',185,'make observations'],
['in reverse','往相反方向','也有「倒著、反過來」的意思。','in reserve|in revenge|in return','相反方向|反方向|倒著|反過來',185,''],
['in reverse order','以相反的順序','order 是「順序」；介系詞用 in。','in reserve order|on reverse order|in revenge order','相反順序|倒序|顛倒順序',185,''],
['significant other','另一半；伴侶','指配偶或男女朋友。','significant another|sufficient other|magnificent other','配偶|男女朋友',185,''],
['of great significance','意義重大','of + 抽象名詞 = 形容詞，= very significant。','with great signature|of great significant|in great significance','非常重要|十分重要|很重要',186,''],
['under no circumstances','在任何情形下決不；無論如何都不','放句首要倒裝：助動詞放在主詞前面。','in no circumference|under no circulation|on no circumstance','決不|絕不|無論如何都不可以|在任何情況下都不',186,''],
['glance at','瞥看一眼……','動詞用法，介系詞用 at。','glance on|glare to|glance to','瞥看一眼|瞥一眼|看一眼|瞥',186,''],
['give a glance at','瞥看一眼……','glance 當名詞；a 後面可加形容詞：give an angry glance at。','give a glare to|make a glance on|have a glance to','瞥看一眼|瞥一眼|看一眼|瞥',186,''],
['track sb./sth. down','追查到某人／事物','受詞是代名詞時一定放中間：track him down。','trick sb./sth. down|track sb./sth. out|truck sb./sth. down','追查到|追查到某人|追查到某事物|追查到某人事物|追蹤到|找到',187,''],
['show affection to','對……表達愛意','to 是介系詞，後面接人。','show infection to|show affection at|share affection on','表達愛意|對某人表達愛意|示愛',187,'show affection toward|show affection for'],
['have an affection for','鍾愛……','affection 前可加形容詞：have a deep affection for。','have an infection for|have an affection at|have an effect on','鍾愛|喜愛|對……有感情',187,'have affection for'],
['interact with','和……互動','with 後面接人。','interact to|interrupt with|interfere to','互動|與……互動|和某人互動|與某人互動|跟……互動',188,''],
['interaction with','和……的互動','名詞用法；in their interactions with 在與……的互動中。','interaction to|interruption with|intersection to','和……互動|與……的互動|與……互動|互動|和某人的互動|與某人的互動',188,'interactions with'],
['fellow worker','同事','= colleague、co-worker。','follow worker|fellow work|yellow worker','工作夥伴|工作伙伴',188,''],
]},
];

const splitList = value => String(value||'').split('|').map(item => item.trim()).filter(Boolean);
const parseSenses = raw => raw.split('^').map(value => { const [pos, meaning] = value.split('|'); return {pos, meaning}; });
const joinMeanings = senses => [...new Set(senses.map(s => s.meaning))].join('；');

export const VOCAB_UNITS = SOURCE_UNITS.map(({id, title, pages, rows, references, phrases}) => ({
  id, title, pages, count:rows.length + references.length + phrases.length, main:rows.length, reference:references.length, phrase:phrases.length
}));

export const SECOND_VOCAB = SOURCE_UNITS.flatMap(unit => {
  const common = {unit:unit.id, level:'', years:[]};
  return [
    ...unit.rows.map(([no, word, raw, note, distractors, aliases, page]) => {
      const senses = parseSenses(raw);
      return {...common, id:`${unit.id}-${no}`, kind:'main', number:no.replace('a',' 衍生'), word, display:word, senses,
        meaning:joinMeanings(senses), note, distractors:splitList(distractors), aliases:splitList(aliases), page};
    }),
    ...unit.references.map(([word, raw, note, distractors, aliases, page], index) => {
      const senses = parseSenses(raw);
      return {...common, id:`${unit.id}-r${index+1}`, kind:'reference', number:index+1, word, display:word, senses,
        meaning:joinMeanings(senses), note, distractors:splitList(distractors), aliases:splitList(aliases), page};
    }),
    ...unit.phrases.map(([word, meaning, note, distractors, aliases, page, forms], index) => ({...common, id:`${unit.id}-p${index+1}`, kind:'phrase',
      number:index+1, word, display:word, senses:[{pos:'phr.', meaning}], meaning, note, distractors:splitList(distractors), aliases:splitList(aliases), forms:splitList(forms), page}))
  ];
});
