// 本次段考課本單字：Lesson 7 Bodies Speak Louder Than Words（p.181–188）、Lesson 8 Elephant Abuse（p.204–213），依課本照片核對。
// 主單字＝書上編號的字，加上同一格粗體的衍生字（編號標「衍生」）；補充字＝書上標「補充／同義／反義」的單字；片語＝書上的「搭配」與補充片語；L8 只收 PART C 的六組（編號從 p101 起，不和舊的搭配片語混用）。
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
{id:'L8', title:'Lesson 8 · Elephant Abuse: The Thai Tourism Industry’s Dark Secret', pages:'204–213', phraseIdBase:100, rows:[
['1','abuse','n. [U]|虐待^n. [U]|濫用^vt.|虐待','名詞字尾唸 [s]、動詞字尾唸 [z]；drug abuse 藥物濫用。','accuse|amuse|excuse','凌虐|施虐',204],
['2','highlight','n. [C]|最精彩的部分^vt.|強調','動詞同義 emphasize；highlighter 是「螢光筆」。','flashlight|spotlight|headlight','亮點|最精彩的地方|精彩部分|凸顯|突顯',204],
['3','economy','n. [C]|經濟','the economy recovers 經濟復甦；economics 是「經濟學」。','economics|ecology|autonomy','經濟體',204],
['3a','economic','adj.|經濟上的；經濟學的','economic growth 經濟成長；別和 economical（節約的）搞混。','economical|ecological|academic','經濟的',205],
['3b','economical','adj.|節約的；經濟實惠的','比 economic 多 -al，意思是「省錢、省資源」：economical on fuel 省油。','economic|ecological|identical','節省的|省錢的|划算的|節儉的',205],
['4','demand','n. [U]|需求；要求^vt.|要求','demand to V 要求做……；demand that S (should) + 原形動詞。','command|remand|depend','需要|強烈要求',205],
['5','illegally','adv.|非法地','illegal + -ly；il- 是否定字首。','legally|illogically|illegibly','違法地|不合法地',205],
['5a','illegal','adj.|非法的','It is illegal to V. 做……是違法的；反義 legal。','legal|illegible|illogical','違法的|不合法的',205],
['5b','legal','adj.|合法的^adj.|法律的','兩個意思：合法的（反義 illegal）、法律的（legal advice 法律建議）。','illegal|loyal|regal','法律上的',205],
['6','lure','vt.|引誘^n. [S]|誘惑；吸引力','lure A into B 引誘 A 進入 B；動詞同義 tempt。','lurk|cure|pure','誘惑|吸引|誘騙',206],
['7','herd','n. [C]|獸群','a herd of cattle 一群牛；和 heard（聽到）同音，別拼錯。','heard|hard|herb','牛群|牧群|一群',206],
['8','brutal','adj.|殘暴的','a brutal attack 殘暴的攻擊；brute 是「殘暴者」。','brittle|neutral|mutual','殘忍的|殘酷的|野蠻的',206],
['9','operator','n. [C]|經營者^n. [C]|總機；接線生','a tour operator 旅行社業者；動詞 operate。','opera|operation|orator','業者|操作員|操作者|接線員',207],
['9a','operate','vi.|經營；營運','operate on sb. 是「替某人動手術」。','cooperate|opera|overrate','運作|操作|運轉',207],
['9b','operation','n. [C]|營運；業務^n. [C]|手術','have an operation 動手術。','cooperation|operator|oppression','運作|操作|經營',207],
['10','mercilessly','adv.|冷酷無情地；殘忍地','mercy（仁慈）+ -less（沒有）+ -ly。','mercifully|meaninglessly|carelessly','無情地|毫不留情地',207],
['10a','merciless','adj.|冷酷無情的；殘忍的','反義 merciful（仁慈的）。','merciful|meaningless|mercenary','無情的|殘酷的',207],
['10b','mercy','n. [U]|仁慈；慈悲','show no mercy 毫無仁慈；at the mercy of 任由……擺布。','merry|mercury|merit','憐憫|寬恕',207],
['11','strike','vt.|打；擊^vt.|（強力）擊；撞^n. [U]|罷工','三態 strike–struck–struck，現在分詞 striking；be on strike 罷工中。','stroke|stride|strife','打擊|擊中|撞擊|撞上|強力擊',208],
['12','commit','vt.|做出（錯事）；犯（罪）^vt.|承諾；保證','committed、committing 雙寫 t；commit a crime 犯罪；commit oneself to + N／V-ing 承諾……。','submit|commute|comment','犯罪|犯|犯下|做錯事|做出',208],
['12a','commitment','n. [C]|承諾；保證','make a commitment to V 承諾做……；只有一個 t 接 -ment。','committee|commandment|compliment','許諾|投入',208],
['13','obedient','adj.|服從的；順從的','be obedient to sb. 服從某人；動詞 obey；反義 disobedient。','obvious|observant|ingredient','聽話的|乖巧的|順服的',209],
['13a','obedience','n. [U]|服從','in obedience to 順服……；反義 disobedience。','audience|experience|existence','順從|聽話|順服',209],
['14','tame','vt.|馴服^adj.|馴服的','tame a wolf 馴服一匹狼；形容詞反義 wild。','lame|fame|tamper','馴養|馴化|溫馴的|溫順的',209],
['15','vulnerable','adj.|脆弱的；容易受傷害的','be vulnerable to 易受……傷害的（to 後接名詞）。','valuable|venerable|variable','易受傷的|容易受傷的|易受傷害的|易受攻擊的',209],
['16','permanent','adj.|永久的','a permanent tattoo 永久刺青；反義 temporary（暫時的）。','prominent|temporary|persistent','永遠的|永恆的|固定的',209],
['17','adequate','adj.|充足的；足夠的','be adequate for 對……而言足夠；同義 sufficient；反義 inadequate。','accurate|delicate|advocate','充分的|適當的|夠的',210],
['18','exhaustion','n. [U]|筋疲力盡','with exhaustion 因為筋疲力盡；同義 fatigue。','exhibition|explosion|extension','精疲力盡|精疲力竭|疲憊|疲倦',210],
['18a','exhaust','vt.|使筋疲力盡','人用 exhausted（感到累的）、事用 exhausting（令人累的）。','exhibit|exalt|exist','使精疲力盡|使疲憊|筋疲力盡|耗盡|用盡',210],
['19','complex','adj.|複雜的^n. [C]|情結','形容詞同義 complicated；an inferiority complex 自卑情結。','complete|compact|complexion','錯綜複雜的',210],
['20','intelligent','adj.|聰明的；有才智的^adj.|有見地的','同義 bright、clever；別和 intelligible（可理解的）搞混。','intelligible|diligent|negligent','有見地|有智慧的|智能的',210],
['20a','intelligence','n. [U]|智力；才智','artificial intelligence（AI）人工智慧。','diligence|negligence|intellectual','智慧|智能|聰明才智|情報',210],
], references:[
['highlighter','n. [C]|螢光筆','highlight + -er。','lighter|headlight|highland','',204],
['tempt','vt.|引誘','lure（引誘）的同義字；名詞 temptation。','temper|attempt|contempt','誘惑|吸引',206],
['brute','n. [C]|殘暴者','brutal 的名詞。','flute|brush|route','殘暴的人|野獸|禽獸',206],
['obey','vt.|服從；順從','obedient、obedience 的動詞；反義 disobey。','oboe|abbey|okay','遵守|聽從',209],
['tamer','n. [C]|馴獸師','tame + -er。','timer|tuner|teamer','馴服者',209],
['temporary','adj.|暫時的','permanent 的反義字。','contemporary|temperate|primary','臨時的|短暫的',209],
['sufficient','adj.|足夠的','adequate 的同義字。','efficient|significant|proficient','充足的|充分的',210],
['fatigue','n. [U]|疲憊','exhaustion 的同義字；字尾 -gue 唸 [g]。','intrigue|fantasy|fragile','疲勞|疲倦|勞累',210],
['bright','adj.|聰明的','intelligent 的同義字；也有「明亮的」的意思。','fright|blight|brief','明亮的',210],
], phrases:[
['lead to','導致；造成','主詞是原因、受詞是結果；to 是介系詞，後接 N／V-ing；過去式 led to。同義 cause、bring about、result in、give rise to、contribute to。','lead in|lend to|leave to','引起|招致',212,''],
['what’s more','此外','轉折詞，說完一件事再補一件；同義 in addition、furthermore、moreover、on top of that。','what’s worse|what’s up|once more','而且|再者|另外|並且',212,''],
['worse still','更糟的是','說完一件壞事，再說更糟的；同義 what’s worse；反義 better still、what’s better（更棒的是）。','better still|worth still|worse than','更慘的是|更糟糕的是',212,''],
['deal with','解決；處理','三態 deal–dealt–dealt；deal with a problem 處理問題。','deal in|deal out|meal with','應付|對付|處理某事|解決問題',212,''],
['take pleasure in','以……為樂；喜歡做……','後接 N／V-ing；pleasure 前可加形容詞：take great pleasure in。同義 be crazy about。','take pressure in|make pleasure of|take pleasure on','喜歡|喜歡做某事|樂於|享受|以做某事為樂|以某事為樂',213,''],
['go about','做……；忙碌於……','後接 N／V-ing，表示開始做某事、忙著處理某事；go about one’s work 做自己的工作。','go above|go around|go without','開始做|開始做某事|著手做|忙於|忙著|忙著處理|四處活動',213,''],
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
      return {...common, id:`${unit.id}-${no}`, kind:'main', number:no.replace(/[a-z]$/,' 衍生'), word, display:word, senses,
        meaning:joinMeanings(senses), note, distractors:splitList(distractors), aliases:splitList(aliases), page};
    }),
    ...unit.references.map(([word, raw, note, distractors, aliases, page], index) => {
      const senses = parseSenses(raw);
      return {...common, id:`${unit.id}-r${index+1}`, kind:'reference', number:index+1, word, display:word, senses,
        meaning:joinMeanings(senses), note, distractors:splitList(distractors), aliases:splitList(aliases), page};
    }),
    ...unit.phrases.map(([word, meaning, note, distractors, aliases, page, forms], index) => ({...common, id:`${unit.id}-p${(unit.phraseIdBase||0)+index+1}`, kind:'phrase',
      number:index+1, word, display:word, senses:[{pos:'phr.', meaning}], meaning, note, distractors:splitList(distractors), aliases:splitList(aliases), forms:splitList(forms), page}))
  ];
});
