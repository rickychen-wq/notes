// 本次段考 4500：英文字彙字識+ Levels 3&4，12-2（p.254–260）、13-1（p.264–268），依課本照片核對。
// 主單字＝書上編號的字；片語＝書上標「片」的字組。例句不轉錄，用法說明為自行整理。
// 主單字列：[單字, '詞性|中文^詞性|中文', 用法說明, '形近干擾1|2|3', '可接受的其他中文', '等級', '大考年度', '卡片上顯示的寫法（可省略）']
// 片語列：[片語, 中文, 用法說明, '干擾1|2|3', '可接受的其他中文', 頁碼, '其他可接受寫法']
const SOURCE_UNITS = [
{id:'12-2', title:'Levels 3&4 · 12-2', pages:[[254,11],[255,17],[256,24],[257,32],[258,39],[259,47],[260,51]], rows:[
['explanation','n. [CU]|解釋；說明','explain 是動詞，explanation 是名詞；拼字注意 explan-ation，沒有 explain 的 i。give an explanation for sth. 對某事提出解釋。','exploration|expectation|explosion','解說|闡釋|說明原因','L4','106 110'],
['farewell','n. [C]|道別','farewell = good-bye，反義是 greeting（問候）。say farewell to sb. 向某人道別；a farewell party 歡送會。','welfare|farther|forewarn','告別|再見|辭別|送別','L4',''],
['feedback','n. [U]|回饋；反饋的意見','不可數名詞，不說 a feedback；可說 some / positive feedback。ask for feedback 徵求意見。','setback|flashback|fallback','反饋|意見回饋|回應|意見','L4',''],
['flatter','vt.|諂媚；奉承','flatter sb. 奉承某人；feel flattered 感到受寵若驚；名詞 flattery。別和 flatten（使變平）搞混。','flutter|flatten|clatter','拍馬屁|阿諛|討好|恭維','L4','109'],
['gang','n. [C]|一夥；一幫（尤指惡少或幫派）','a gang of + 複數名詞 一群（多半帶負面意味）；中性的「一群人」用 group。','gong|hang|bang','一幫|一群人|一夥人|幫派|團夥','L3',''],
['gossip','vi.|說閒話^n. [U]|流言蜚語；閒話','gossip about sb. 說某人閒話；當名詞時不可數，一則八卦說 a piece of gossip。','gospel|gallop|goblet','八卦|說八卦|講八卦|聊八卦|流言|嚼舌根','L3','101'],
['greeting','n. [CU]|問候；招呼','動詞 greet（問候）；反義 farewell。exchange greetings 互相問候。','meeting|grating|treating','打招呼|問好|致意','L4',''],
['greetings','n. [pl.]|祝賀；祝詞','複數 greetings 表示祝賀、祝福（= best wishes），如 Christmas greetings；單數 greeting 是「問候」。','meetings|gratings|readings','祝福|賀詞|祝福語|祝賀詞','L4',''],
['harmony','n. [U]|和睦；融洽^n. [CU]|和聲','反義 conflict（衝突）。in harmony with sb./sth. 與……協調一致；形容詞 harmonious。','harmful|harmonica|hammock','和諧|和睦相處|融洽相處|協調','L4','98 109'],
['interact','vi.|互動；交流；互相影響','interact with sb. 與某人互動。字首 inter- 是「互相；在……之間」，act 是行動 → 互相行動；名詞 interaction。','interrupt|interfere|intact','相互影響|相互作用|交互作用|互相交流','L4','95 104'],
['interaction','n. [CU]|互動；交流；互相影響','interaction between A and B。同字首 inter- 的字：intersection 交叉路口、intermission 中場休息、international 國際的。','intersection|intermission|introduction','相互影響|相互作用|交互作用|互相交流','L4','93 94 110'],
['invitation','n. [CU]|邀請^n. [C]|邀請函','動詞 invite；by invitation only 僅限受邀者；a wedding invitation 結婚請帖。','invention|imitation|inflation','邀約|請帖|請柬|邀請卡','L3',''],
['mob','n. [C]|暴民；烏合之眾^vt.|成群圍住；蜂湧進入','動詞三態 mob–mobbed–mobbed，現在分詞 mobbing（雙寫 b）。be mobbed by fans 被粉絲團團圍住。','mop|mock|rob','暴徒|圍住|團團圍住|蜂擁進入|蜂擁而入','L3',''],
['mutual','adj.|互相的','mutual = shared，強調雙方彼此或共同：mutual trust 互信、a mutual friend 共同的朋友。','neutral|mutter|mortal','相互的|彼此的|共同的|共有的|雙方的','L4','99 101 102 104'],
['nickname','n. [C]|綽號^vt.|為……取綽號','nickname = pet name；be nicknamed + 名字 被取綽號叫……。注意拼法是 nick，不是 neck。','surname|nickel|necklace','外號|暱稱|小名|取綽號|取外號|起綽號','L3','109'],
['oppose','vt.|對抗；反對','oppose + N／V-ing 反對；be opposed to + N／V-ing 也表示反對（to 是介系詞）。反義 support、back。','suppose|propose|expose','反抗|不贊成|抵制|對立','L3','92 101 102 105 110'],
['owe','vt.|欠；把……歸功（於）','owe sb. sth.／owe sth. to sb. 欠某人某物；owe A to B 把 A 歸功於 B。片語 owing to = because of（因為）。','own|awe|woe','虧欠|欠債|欠錢|歸功|歸功於','L3','94 109'],
['participation','n. [U]|參加；參與','動詞 participate in sth.；名詞 participation in sth.；參加者是 participant。','precipitation|anticipation|partition','參與度|參加活動|加入','L4','109'],
['partnership','n. [CU]|夥伴關係','partner（夥伴）+ -ship（關係）；in partnership with ... 與……合作。','membership|partisanship|friendship','合作關係|合夥關係|伙伴關係|合夥','L4',''],
['permission','n. [U]|許可；批准','不可數：ask for permission、without permission。反義 refusal；動詞是 permit。','admission|submission|percussion','允許|准許|同意','L3','94 96'],
['permit','vt. vi.|認可；許可^n. [C]|許可證','動詞重音在後 [pɚˋmɪt]、名詞重音在前 [ˋpɝmɪt]；permit sb. to V；過去式 permitted 雙寫 t。a work permit 工作證。','summit|perish|vermin','允許|准許|批准|執照','L3','98'],
['persuade','vt.|說服；勸','persuade sb. to V／into V-ing 說服某人做……；反義 dissuade（勸阻）；名詞 persuasion。','pursue|pervade|dissuade','勸說|勸服|說動','L3','94 95 96 97'],
['protest','vt. vi.|抗議；反對^n. [CU]|抗議（活動）','動詞重音在後、名詞重音在前。protest against sth. = hold a protest against sth.；under protest 不情願地；in protest 以示抗議；without protest 心甘情願地。','protect|pretest|contest','示威|抗議活動|示威遊行','L4','97 104'],
['quarrel','vi.|爭吵；不和^n. [C]|爭吵；不和','quarrel with sb. about / over sth. 和某人為某事爭吵；同義 argue、fight、argument、dispute。','squirrel|quarter|barrel','吵架|爭執|吵嘴|口角','L4',''],
['rebel','vi.|反叛^n. [C]|反抗者','動詞重音在後 [rɪˋbɛl]、名詞重音在前 [ˋrɛbl]；過去式 rebelled 雙寫 l。rebel against sth.；反義 obey。','repel|label|revel','反抗|叛亂|造反|叛逆|反叛者|叛軍|叛逆者','L4','94 97 102'],
['reception','n. [C]|招待會；歡迎會^n. [S]|回應；反應','a wedding reception 喜宴；receive a warm reception 獲得熱烈迴響。動詞 receive。','recession|deception|perception','宴會|喜宴|接待會|迴響|反響','L4',''],
['refusal','n. [CU]|拒絕','動詞 refuse；refusal to V 拒絕做某事。同義 rejection，反義 acceptance。','reversal|removal|refuel','回絕|婉拒|不答應','L4',''],
['rejection','n. [CU]|拒絕','動詞 reject；常指申請、提議或作品被拒。同義 refusal，反義 acceptance。','reflection|injection|projection','回絕|駁回|排斥','L4',''],
['representation','n. [U]|代表（權）','動詞 represent 代表；representative 是代表人。political representation 政治代表權。','presentation|repetition|reproduction','代表|代表權','L4','108'],
['reputation','n. [CU]|名譽；名聲','have a reputation for sth. 以……出名；片語 live up to one’s reputation 名副其實。','repetition|regulation|computation','聲譽|名望|聲望|口碑','L4','94 101'],
['request','vt.|請求；要求^n. [CU]|請求；要求','request sb. to V；片語 at sb.’s request 應某人的要求、on request 一經要求（即提供）。','quest|regret|respect','懇求|請託','L3','96 101 108'],
['rescue','vt.|救援^n. [CU]|救援','rescue sb. from ... 把某人從……救出；片語 come / go to sb.’s rescue 前來／前去救援某人。同義 save。','resume|recess|refuse','救|搶救|營救|拯救|救出','L4','104'],
['resistance','n. [U]|抵抗；抗拒^n. [U]|抵抗力','動詞 resist；resistance to sth.（to 是介系詞）。同義 opposition，反義 acceptance。','assistance|existence|persistence','反抗|抵制|阻力|免疫力','L4','102'],
['respectable','adj.|體面的','字形相近三兄弟：respectable 體面的（被人尊敬）、respectful 尊敬人的、respective 各自的。','respectful|respective|receptacle','正派的|可敬的|像樣的|得體的','L4',''],
['respectful','adj.|尊敬的','be respectful to / toward sb. 對某人恭敬；別和 respectable（體面的）、respective（各自的）搞混。','respectable|respective|resentful','恭敬的|有禮貌的|尊重人的|尊敬人的','L4','110'],
['response','n. [C]|回答；回覆^n. [CU]|回應','in response to ... 回應……；動詞 respond to sth.。同義 answer、reply、reaction。','resource|recourse|respite','答覆|回復|反應','L3','96'],
['responsibility','n. [CU]|責任（感）','take responsibility for sth. 為某事負責；形容詞 responsible（be responsible for）。','possibility|respectability|sensibility','責任|責任感|職責|義務','L3','95 108'],
['revenge','n. [U]|復仇','take revenge on sb. 向某人報仇；片語 in revenge for sth. 為……而報復、revenge oneself on sb. 向某人報仇。','revenue|reverse|review','報仇|報復|復讎','L4','113'],
['rumor','n. [CU]|謠言；傳說^vt.|謠傳','英式拼法 rumour 也可。Rumor has it that ... 謠傳……；It is rumored that ... 據傳……。同義 gossip。','humor|tumor|rummage','流言|傳言|小道消息','L3','101'],
['scold','vt.|責罵','scold sb. for sth.／V-ing 因某事責罵某人；同義 blame，反義 praise。','scald|scowl|sold','罵|責備|斥責|訓斥','L4',''],
['staff','n. [SU]|全體員工','集合名詞，指一個單位的全體人員；個別員工說 a staff member，不說 a staff。','stuff|stiff|staple','員工|職員|工作人員|全體職員','L3',''],
['steal','vt. vi.|偷竊','三態 steal–stole–stolen；steal sth. from sb.（偷的是東西）；rob sb. of sth.（搶的是人）。別和 steel（鋼）搞混。','steel|stale|steam','偷|竊取|偷東西|盜竊','L3',''],
['sue','vt. vi.|控告；對……提起訴訟（尤指要求賠償）','sue sb. for + N／V-ing 控告某人……；比較 accuse sb. of（指控）、charge sb. with（警方控告）、prosecute sb. for（在法院起訴）。','due|sew|cue','起訴|告|提告|控訴|提起訴訟','L4',''],
['suggestion','n. [CU]|建議^n. [CU]|暗示；跡象','make a suggestion 提出建議；suggest that S (should) + 原形動詞。同義 advice、proposal、recommendation。','digestion|congestion|question','提議|意見|建言','L4',''],
['tease','vt. vi.|取笑；逗弄','tease sb. about sth. 拿某事取笑某人；be teased for ... 因……被取笑。','cease|lease|tense','嘲笑|捉弄|戲弄|揶揄|開玩笑','L3','110'],
['torture','n. [U]|折磨；拷打；虐待；煎熬^vt.|折磨；拷打；虐待','under torture 在嚴刑拷打下；be tortured by jealousy 飽受嫉妒煎熬。同義 torment。','texture|tortoise|torrent','酷刑|拷問|凌虐|折騰','L4',''],
['transfer','vt. vi.|轉移；（使）調動；換車^n. [CU]|轉移；調動','動詞重音在後、名詞重音在前；過去式 transferred 雙寫 r。transfer from A to B；也可指轉學、轉帳、轉乘。','transform|translate|transmit','調動|使調動|轉車|轉乘|轉換|調職|轉學|轉帳','L4','95 96 101 102 106 109 111'],
['troop','n. [C]|部隊','常用複數 troops 指軍隊、部隊；別和 troupe（劇團）搞混。','troupe|trap|droop','軍隊|士兵','L3',''],
['union','n. [U]|結合；合併^n. [C]|工會；聯盟','a student union 學生會；a labor union 工會。反義 separation；動詞 unite。','onion|unit|unison','聯合|同盟|結盟','L3',''],
['unite','vt. vi.|（使）團結；（使）統一','unite with sb.／unite against sth.；反義 divide、separate；過去分詞 united（the United States）。','untie|unit|ignite','團結|統一|使團結|使統一|聯合','L3',''],
['wed','vt. vi.|與……結婚；結婚','三態 wed–wed/wedded–wed/wedded，現在分詞 wedding（也是名詞「婚禮」）；同義 marry，反義 divorce。','web|weed|wet','娶|嫁|成婚|成親','L3',''],
], phrases:[
['in harmony with sb./sth.','與……協調一致','with 後接人或事物；也可說 live in harmony with nature 與自然和諧共處。','in contrast with|in charge of|in touch with','協調一致|和諧|和睦相處|與某人協調一致',254,''],
['owing to','因為；由於','= because of、due to，後接名詞或 V-ing，不接子句。','according to|own up to|close to','由於某原因|因為某事',256,''],
['live up to one’s reputation','名副其實','live up to 是「達到（期望、標準）」；live up to one’s expectations 不辜負某人的期望。','look up to|put up with|keep up with','名不虛傳|不負盛名',257,''],
['at sb’s request','應某人的要求','at the request of sb. 也是同樣意思。','at sb’s expense|at sb’s disposal|on sb’s behalf','應要求|依照要求|按照某人的要求',257,'at the request of'],
['on request','一經要求；備索','常見於說明、廣告：available on request 需要的話可索取。','on purpose|on time|on average','一經要求即提供|備索|需要時提供',257,''],
['come/go to sb’s rescue','前來／去救援某人','come 是「前來」，go 是「前去」；兩種寫法都接受。','come to an end|go to great lengths|come to terms with','救援某人|前來救援|前去救援|去救援',258,'come to sb’s rescue|go to sb’s rescue'],
['in revenge for sb./sth.','為……而報復','for 後接報復的原因；別和 in return for（作為回報）搞混。','in return for|in exchange for|in praise of','為了報復|為某事報仇|報復',258,''],
['revenge oneself on sb.','向某人報仇','oneself 要隨主詞改成 myself、himself 等；也可說 take revenge on sb.。','pride oneself on|help oneself to|devote oneself to','報仇|向某人報復|報復某人',258,''],
]},
{id:'13-1', title:'Levels 3&4 · 13-1', pages:[[264,10],[265,20],[266,30],[267,37],[268,42]], rows:[
['acid','n. [CU]|酸^adj.|酸性的；酸味的','形容詞同義 acidic；acid rain 酸雨。','avid|arid|candid','酸的|酸類|酸性物質','L4',''],
['apron','n. [C]|圍裙','wear / put on an apron 穿圍裙；片語 be tied to one’s mother’s apron strings 受媽媽支配。','apricot|armor|patron','','L3',''],
['arch','n. [C]|弓形物；拱門^vt. vi.|（使）成弓形','動詞同義 bend、curve，反義 straighten out；arch one’s back 拱起背。','march|ache|torch','拱形|弓形|拱|成弓形|彎成弓形|拱起','L4',''],
['arms','n. [pl.]|武器','這個意思固定用複數（= weapons）；單數 arm 是「手臂」。','alms|farms|harms','兵器|軍火','L4',''],
['ash','n. [U]|灰^n. [C]|骨灰；灰燼（用複數形）','菸灰等「灰」不可數；骨灰、灰燼用複數 ashes。ashtray 菸灰缸。','rash|dash|lash','灰燼|煙灰|菸灰','L3',''],
['audio','adj.|聲音的','audio aids 聽力教具；相對的是 video（影像的）。audi- 和「聽」有關，如 audience 聽眾。','audit|radio|studio','音訊的|聽覺的|錄音的|音頻的','L4',''],
['baggage','n. [U]|行李','不可數：a piece of baggage 一件行李。baggage 是美式用法，luggage 是英式用法。','bandage|cabbage|garbage','行囊','L3',''],
['barrel','n. [C]|（酒或油）桶','a barrel of wine / oil 一桶酒／油；提水的水桶是 bucket。','barren|quarrel|burial','桶|桶子|木桶|酒桶|油桶|大桶','L3',''],
['battery','n. [C]|電池','複數 batteries；charge a battery 替電池充電；The battery is dead. 電池沒電了。','battle|pottery|bakery','電瓶','L4',''],
['bead','n. [C]|（有孔的）珠子^n. [C]|小滴','beads of sweat 汗珠；a string of beads 一串珠子。','bean|beard|bread','珠子|珠|水珠|汗珠|水滴','L3',''],
['bin','n. [C]|垃圾箱；容器','a recycling bin 回收箱；同義 container。','pin|bun|ban','垃圾桶|回收箱|箱子','L4',''],
['blade','n. [C]|刀刃；刀片','a razor blade 刮鬍刀片；a blade of grass 一片草葉。','blame|bleed|fade','刀鋒|刀身','L4',''],
['bracelet','n. [C]|手鐲；手鍊','戴在手腕上的飾品；戴在脖子上的項鍊是 necklace。','bracket|necklace|brochure','手環','L4',''],
['brick','n. [C]|磚','a brick wall 磚牆；be built with bricks 用磚塊蓋成。','brisk|trick|prick','磚塊|磚頭','L3',''],
['broom','n. [C]|掃帚','sweep the floor with a broom 用掃帚掃地；別和 bloom（開花）、groom（新郎）搞混。','bloom|groom|brook','掃把','L4',''],
['bucket','n. [C]|水桶','= pail；a bucket of water 一桶水；片語 a drop in the bucket 滄海一粟。','basket|blanket|bullet','桶子|桶|提桶','L3',''],
['bulb','n. [C]|燈泡','常說 a light bulb；bulb 也可指植物的球莖。','bulk|bull|blur','電燈泡|球莖','L3',''],
['bullet','n. [C]|子彈','a bullet wound 槍傷；片語 bite the bullet 咬緊牙關。','ballet|bulletin|bucket','槍彈','L3',''],
['cable','n. [C]|電纜^n. [U]|電視有線傳輸系統','a power cable 電源線；cable TV 有線電視；cable news 有線新聞。','capable|stable|cradle','纜線|電線|電源線|纜繩|有線電視|有線電視系統','L3',''],
['cane','n. [C]|手杖；竹杖；藤條','walk with a cane 拄拐杖走路；sugar cane 甘蔗。','lane|crane|cone','拐杖|枴杖|柺杖','L4',''],
['cargo','n. [CU]|（運送的）貨物','= freight；load cargo onto a ship 裝貨上船；複數 cargoes 或 cargos。','embargo|carton|cigar','貨物|貨|船貨','L4',''],
['carpet','n. [CU]|地毯^n. [C]|一層','a carpet of snow 一層雪；lay a carpet 鋪地毯。只鋪一小塊的地毯多用 rug。','carpenter|trumpet|target','地氈','L3',''],
['cart','n. [C]|手推車；運貨馬車','a shopping cart 購物推車；別和 chart（圖表）搞混。','chart|cast|card','推車|購物車|馬車','L3',''],
['cigarette','n. [C]|香煙','smoke a cigarette 抽菸；cigar 是「雪茄」。重音可在字尾或字首。','cigar|silhouette|etiquette','香菸|菸|煙|紙菸','L3',''],
['clay','n. [CU]|陶土；黏土','be made out of clay 用陶土做成；片語 feet of clay 致命的弱點。','play|claw|clap','粘土','L3',''],
['clothe','vt.|給……衣服穿','動詞；cloth 是「布」，clothes 是「衣服」。片語 clothe oneself in sth.（= be clothed in sth.）穿著……。','cloth|clothes|loathe','給某人衣服穿|給人衣服穿|提供衣物|供給衣物|為某人穿衣','L3',''],
['cone','n. [C]|圓錐體；圓錐筒','a traffic cone 交通錐；an ice cream cone 冰淇淋甜筒。','bone|cane|clone','圓錐|錐體|交通錐|三角錐|甜筒','L3',''],
['container','n. [C]|容器^n. [C]|貨櫃','動詞 contain 容納、包含；a container ship 貨櫃船。','contain|maintain|entertainer','貨櫃箱','L4','100 114'],
['cooker','n. [C]|炊具','不是「廚師」！廚師是 cook；a rice cooker 電鍋。','cookie|cook|cracker','廚具|鍋具|烹調器具','L3',''],
['copper','n. [U]|銅','不可數；a copper teapot 銅製茶壺。注意雙寫 p。','cooper|copier|pepper','紅銅','L4',''],
['cord','n. [CU]|（一段）繩；索','= rope、string；a piece of cord 一段繩子。和 chord（和弦）同音，別拼錯。','cork|card|chord','繩|繩子|繩索|細繩','L4',''],
['cotton','n. [CU]|棉布；棉花','cotton fabric 棉布；a cotton T-shirt 棉質 T 恤。','button|carton|rotten','棉','L3',''],
['cushion','n. [C]|坐墊；墊子','放在沙發或椅子上墊著、靠著的；睡覺的枕頭是 pillow。','caution|fashion|custom','靠墊|抱枕|軟墊','L4',''],
['device','n. [C]|儀器；設備','device 設計精巧的裝置；machine 泛指機器；gadget 實用的小巧裝置；appliance 尤指家電。動詞 devise 是「設計、發明」。','devise|advice|divide','裝置|器材','L4','104'],
['disk','n. [C]|圓盤；盤狀物^n. [C]|磁碟；光碟','disk 和 disc 是同一個字的兩種拼法，測驗時兩種都算對。compact disc 就是 CD。','desk|dusk|risk','碟片|磁片|唱片|光碟片','L3','','disk/disc'],
['drill','vt. vi.|鑽孔^vt. vi.|（尤指進行軍事）訓練；（為記憶而）反覆訓練或灌輸^n. [C]|鑽子；鑽孔機^n. [C]|（尤指軍事）操練；練習','drill 指集體、有規則地反覆練習；practice 指習慣性地定期做某事；exercise 指為鍛鍊身心而做的運動。','thrill|grill|dull','鑽|鑽洞|訓練|操練|反覆訓練|反覆練習|反覆灌輸|電鑽','L4','99 107'],
['earphone','n. [C]|耳機（常用複數形）','常用複數：a pair of earphones 一副耳機；頭戴式的是 headphones。','microphone|earring|telephone','耳機|耳塞式耳機','L4',''],
['explosive','n. [CU]|爆炸物；炸藥^adj.|爆炸（性）的','動詞 explode、名詞 explosion（爆炸）；an explosive temper 火爆脾氣。','explosion|expensive|exclusive','爆裂物|爆炸的|易爆的|火爆的','L4','102'],
['faucet','n. [C]|水龍頭','= tap；turn on / off the faucet 打開／關掉水龍頭；leave the faucet running 讓水一直流。','facet|sauce|fault','龍頭','L3',''],
['flashlight','n. [C]|手電筒','flash（閃光）+ light（燈）；英式用 torch。','highlight|flashback|spotlight','電筒','L3',''],
['fossil','n. [C]|化石','a dinosaur fossil 恐龍化石；fossil fuels 化石燃料。注意雙寫 s。','facial|hostile|missile','','L4',''],
['frame','n. [C]|骨架；結構^n. [C]|框架^vt.|給……裝框^vt.|陷害','名詞同義 framework、structure；a picture frame 相框；I’ve been framed! 我被陷害了！（= set up）','flame|fame|blame','架構|支架|相框|畫框|框|裝框|裱框|誣陷|栽贓','L4',''],
], phrases:[
['be tied to one’s mother’s apron strings','（形容男人）受媽媽支配、管束','apron strings 是圍裙的繫帶；像被綁在媽媽的圍裙帶上，形容不獨立。','be tied up with|be fit to be tied|be bound hand and foot','受媽媽支配|受媽媽管束|受媽媽支配管束|受母親支配|離不開媽媽|媽寶',264,'tied to one’s mother’s apron strings'],
['a drop in the bucket/ocean','滄海一粟；杯水車薪','bucket 和 ocean 都可以用，寫其中一個就算對。形容數量少到微不足道。','a piece of cake|at the drop of a hat|a fish out of water','九牛一毛|微不足道',265,'a drop in the bucket|a drop in the ocean'],
['bite the bullet','咬緊牙關','指面對艱難或不想做的事時，硬著頭皮去做。','bite the dust|beat around the bush|hit the books','硬著頭皮|硬著頭皮去做|咬牙苦撐|忍痛',265,''],
['feet of clay','致命的弱點','= Achilles’ heel；多指受人景仰的人不為人知的弱點。','cold feet|feet on the ground|a heart of gold','致命弱點|致命傷|弱點',266,''],
['clothe oneself in sth.','穿著……','= be clothed in sth.；oneself 要隨主詞改成 themselves、himself 等。','pride oneself on|involve oneself in|throw oneself into','穿著|穿上|穿著某物|身穿',266,'be clothed in sth.'],
]},
];

const splitList = value => String(value||'').split('|').map(item => item.trim()).filter(Boolean);
const levelOf = value => value || '';

export const VOCAB_UNITS = SOURCE_UNITS.map(({id, title, pages, rows, phrases}) => ({
  id, title, count:rows.length + phrases.length, main:rows.length, phrase:phrases.length,
  pages:`${pages[0][0]}–${pages.at(-1)[0]}`
}));

export const SECOND_VOCAB = SOURCE_UNITS.flatMap(unit => [
  ...unit.rows.map((row, index) => {
    const [word, rawSenses, note, distractors, aliases='', level='', years='', display=''] = row;
    const senses = rawSenses.split('^').map(value => { const [pos, meaning] = value.split('|'); return {pos, meaning}; });
    return {id:`${unit.id}-${index+1}`, unit:unit.id, kind:'main', number:index+1, word, display:display||word, senses,
      meaning:senses.map(s => s.meaning).join('；'), note, distractors:splitList(distractors), aliases:splitList(aliases),
      level:levelOf(level), years:years.split(/\s+/).filter(Boolean),
      page:unit.pages.find(([, last]) => index+1 <= last)[0]};
  }),
  ...unit.phrases.map((row, index) => {
    const [word, meaning, note, distractors, aliases='', page, forms=''] = row;
    return {id:`${unit.id}-p${index+1}`, unit:unit.id, kind:'phrase', number:index+1, word, display:word,
      senses:[{pos:'phr.', meaning}], meaning, note, distractors:splitList(distractors), aliases:splitList(aliases),
      forms:splitList(forms), level:'', years:[], page};
  })
]);
