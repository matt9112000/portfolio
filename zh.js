(()=>{
if(new URLSearchParams(location.search).get('lang')!=='zh')return;
document.documentElement.lang='zh-Hant';
const font=document.createElement('style');
font.textContent='html:lang(zh-Hant) body,html:lang(zh-Hant) body *{font-family:Galyon,"PingFang TC","蘋方-繁","Noto Sans TC",sans-serif!important}';
document.head.append(font);
const isDeck=/\/(insufficient-space|ccc|motivation|dream-50|chip-fortuner|cambodia|ji-tai|rasengan)\.html$/.test(location.pathname);
const chineseCopyFonts='"Source Han Sans TC","PingFang TC","蘋方-繁",sans-serif';
const deckCopyFonts='"Galyon Copy Latin",'+chineseCopyFonts;
const releaseCopyFonts='"Apfel Copy Latin",'+chineseCopyFonts;

if(isDeck){
 font.textContent+='@font-face{font-family:"Source Han Sans TC";src:url("assets/SourceHanSansTC-deck.woff2?v=space-copy") format("woff2");font-weight:400;font-display:swap;unicode-range:U+3000-303F,U+3400-9FFF,U+FF00-FFEF}';
 font.textContent=font.textContent.replace('font-family:Galyon','font-family:"Source Han Sans TC",Galyon')
 const latinRange='U+0000-00FF,U+0100-024F,U+1E00-1EFF,U+2010-2015,U+2026,U+2030,U+2190-2193';
 font.textContent+=`
 @font-face{font-family:"Portfolio Han TC";src:url("assets/PortfolioHanTC-deck-bold.woff2") format("woff2");font-weight:700;font-display:swap}
 @font-face{font-family:"Galyon Copy Latin";src:url("assets/Galyon-Book.otf") format("opentype");font-weight:400;font-display:swap;unicode-range:${latinRange}}
 @font-face{font-family:"Galyon Copy Latin";src:url("assets/Galyon-Bold.otf") format("opentype");font-weight:700;font-display:swap;unicode-range:${latinRange}}
 @font-face{font-family:"Apfel Copy Latin";src:url("assets/ApfelGrotezk-Regular.woff2") format("woff2");font-weight:400;font-display:swap;unicode-range:${latinRange}}`;

}
const lines={
1:'品牌與產品設計||從一袋二手衣，慢慢長出「空間不足」的世界',
2:'|最初，我只是想賣掉一些二手衣。|為了讓人一眼看出「空間不足」，|我把自己的二手衣全塞進包包，讓衣服看起來幾乎要滿出來。|這個畫面讓我想起早期電玩裡容量有限的物品欄。|~|我把衣服的照片轉成像素圖，再搭配|復古的遊戲介面。原本只是想替二手衣|找到新主人，這些圖像卻逐漸發展出|品牌最初的視覺語言，也讓我為這個|計畫取了名字。|~|~|01 / 黑色提袋|02 / 像素衣櫥物品欄|起源',
3:'我帶著西班牙獨立時尚品牌 MIMII 的包款，走進台灣的大街小巷拍攝。|我想看看，這些來自西班牙的包包放進台灣的日常生活裡，|會碰撞出什麼樣的火花。|透過選品，我開始思考|~|「空間不足」除了整理物品之外的另一層意義。|什麼樣的東西值得在我們的|生活空間裡占有一席之地？|這次拍攝促成了我與 MIMII 的合作。|我設計了 Instagram「Add Yours」濾鏡，讓參賽者|把包款放進自己的生活場景裡，|活動最後選出一件得獎投稿。|01 / 形象企劃攝影|02 / Add Yours 濾鏡|03 / 觀眾得獎投稿|選品與合作',
4:'從遊戲卡帶到個人表達|02 / 卡帶收藏|03 / 裝入 CCC 的卡帶|01 / 抽屜裡的卡帶|在選品的過程中，我漸漸對「空間不足」有了另一種理解。|我的 Game Boy Advance 卡帶已經在抽屜裡閒置了好幾年。|我想給它們新的身分，讓它們成為穿搭的一部分，|陪我重新走出家門。|貼紙、鮮明的配色與不同材質的外殼，|讓卡帶本身就很適合當作穿搭配件。|對玩著這些遊戲長大的人來說，|每一片卡帶更承載著一段|無可取代的童年記憶。|我設計了 Cartridge Carry Container（CCC），|讓卡帶的貼紙與外殼材質完整呈現。|容器取材自早期掌上遊戲機的金屬質感與比例。|沿用這個尺寸後，|正面的空間該怎麼利用呢？|創作',
5:'連結記憶、個人身分與日常使用|從卡帶|到隨身容器|從螢幕到卡槽|從接頭到扣件|01 / CCC|02 / 背面卡帶展示|03 / 內部卡槽|06 / 固定上蓋的吊飾|固定||||卡帶朝外展示，後方的空間|則可以放進耳機、鑰匙，|以及出門時隨手帶著的|其他小物。|我保留了掀蓋式掌機的結構，|把原本安裝螢幕的位置改成卡槽。|打開上蓋，映入眼簾的是使用者放入的卡片，|下方則是收納隨身物品的空間。|思考如何固定上蓋時，我想起以前插在掌機上的|各種線材。我參考了掌機充電插頭、USB-A|和音源插頭，設計出帶有三種接頭的吊飾。|把吊飾的接頭插進 CCC，|就能扣住上蓋，避免它在攜帶時|意外翻開。|物件||04 / 螢幕與卡槽側面對照|05 / 螢幕與卡槽正面對照|07 / 線材扣件|08 / 接頭細節',
6:'從材料與製程發展 CCC|重新思考組裝方式|04 / 砂帶研磨|02 / 加工零件|包裝與說明書||材料||最初幾代原型以 3D 列印製作，再透過打磨與噴漆，重現早期 Game Boy 的金屬表面。|但每一件的成色都不太一致，我也擔心 3D 列印件在長時間使用後會脆化。|這兩個問題讓我決定改用鋁合金。|要用金屬製作 CCC，得先把原本的模型拆成數個部件。|接著確認從哪裡切分外殼、外殼的各個部件如何加工，|以及完工後要用什麼方式把部件重新組裝起來。|~|~|~|我設計了能分別放置各個零件的包裝，|並製作圖解說明書，介紹組裝步驟、|使用方式與日常保養。|01 / 五代 CCC 原型，從 3D 列印到鋁合金|03 / 金屬本體鑽孔|05 / 印刷包裝|06 / 印刷面|07 / 展示面|08 / 說明書',
7:'用幽默與參與重新理解空間|挑選、排列、貼上|01 / 形象攝影：擠壓|03 / 貼上貼紙的壓力球|04 / 按壓指示牌展示|05 / 壓力球包裝|做 CCC 時，我替占據抽屜空間的舊卡帶找到了重新出門的理由。|壓力球則來自一個簡單有趣的想法。把柔軟的球捏下去，|它占的空間就變小了。於是有了這句話，|「空間不夠？那就捏一下。」|我把白色的球當成一張空白畫布，以日常物件、遊戲和幾何圖形為靈感，|設計了一組轉印貼紙。每個人都能自己挑選圖案、安排位置。|當球面漸漸被填滿，想替下一張貼紙找到位置，|又成了「空間不足」的另一種詮釋。|參與|||||02 / 形象攝影：撞球桌',
8:'連結物件、故事與參與|自訂壓力球外觀||旋轉|首頁|||03 / 虛擬貼紙編輯器|頁首|專案|旋轉球體||result||我以最早啟發這個品牌的遊戲物品欄為基礎，設計並製作了網站。|首頁以一顆旋轉的 disco 球體標示各個設計專案的位置。|商店則將每件作品編號排列，|也能看到作品照片、物件背後的故事和使用方式。|||可以旋轉 3D 模型，觀察 CCC 的部件如何組合，|接著查看作為設計參考的卡帶和實物照片。|在實體壓力球貼上貼紙前，可以先用編輯器自由試排。|旋轉球體、挑選貼紙，再把貼紙放在表面的任意位置。|探索 CCC|02 / CCC 互動模型|互動',
9:'2026 年 11 月的四人聯展|01 / INSUFFICIENT SPACE 攤位|02 / 看展的觀眾|03 / 攤位陳列細節|2026 年 11 月的 Look Around 是《空間不足》的一次小型成果發表。|從最早的背包與二手物件，到 MIMII 手工包款和 CCC，都在同一個攤位展出。|攤位延續二手物件的主題，以家裡的擺件和布置為發想，把居家的感覺搬到展場。|觀眾可以沿著層架慢慢看，在熟悉的家居物品間發現這些作品，就像在家打開抽屜，偶然翻到一件東西。|~|~|空間',
10:'網站與互動裝置||球離手前，投籃的人做了哪些決定？|結果只告訴了我們球進了沒有。比起投籃的結果，我更好奇的是|出手前的那幾個決定。什麼時候行動？想像球會走出怎樣的路徑？|又在什麼時候放手？我用這些選擇設計了 MOTIVATION，|讓每一次嘗試都留下自己的紀錄。',
15:'角色設計||為台灣半導體研究中心設計角色與周邊|台灣半導體研究中心（TSRI）隸屬國家實驗研究院，|提供晶片設計、製作與人才培訓等服務。中心委託我們|設計一個能代表機構、也能延伸到周邊商品的角色。|我們想像她是一位每天核對數據、也盼望每一批生產|都順利的同事。',
16:'角色||晶片良良的諧音與研究工作|01 / 無塵衣與晶片星星|02 / 核對結果、分享發現與記錄|03 /「良率」的良與「媽祖娘娘」的娘|對良率的祝福|「良良」取自「良率」的「良」，|唸起來又讓人想到台灣人對媽祖的敬稱|「娘娘」。從這個諧音出發，我們想像|晶片良良守護著每一條產線，|祝福每一批晶片製作順利。|她如何照看研究工作|帽子上的星星寄託了這份祝福，晶圓|與研究筆記則交代了她的日常工作。|她核對結果、留下紀錄，也把發現|解釋給別人聽。我們希望訪客能藉此|親近研究，也讓工程師在角色身上|看見自己熟悉的工作。|~|~|~|~',
17:'周邊系列||從提案中選出的四項產品|03 / 徽章組|04 / 冰箱貼|徽章與冰箱貼|徽章組把角色的臉、星星和識別證拆成獨立圖案。|冰箱貼則把幾個角色元素組合在同一個畫面裡。|~|公仔與壓力球|公仔保留角色全身的比例。設計壓力球時，我把帽子上的小星星|放大到手掌能握住的尺寸，再把良良的臉放在中央。|原本用來辨認角色的星星，成了可以握住、擠壓的部分。|01 / 公仔|02 / 壓力球包裝',
18:'打樣||實體樣品、背卡插畫與包裝示意|01 / 壓力球正面，角色頭像|02 / 壓力球背面，國研院標誌|03 / 背卡插畫|04 / 包裝示意|壓力球正面是晶片良良的臉，背面則是台灣半導體|研究中心的上級機構國家實驗研究院的標誌。|我希望工程師能在工作空檔捏一捏這顆星星，|也把良良名字裡的祝福握在手中，|盼望產線順利、良率提升。|~|背卡插畫|背卡畫出晶片良良檢查晶圓、啟動星星的過程。|第一次見到她的人，也能從這幅圖理解禮物的用意。|忙碌時捏一捏，讓自己放鬆一點，|也祝福下一批生產一切順利。',
19:'紀錄片||與實踐大學建築系學生同行，記錄柬埔寨校舍志工建造計畫',
20:'紀錄片劇照||這部紀錄片跟著建築系師生聽校長說明學校的需求，並記錄他們丈量現場、尋找建材的過程。|師生與當地居民一起動手，|從一塊空地開始，一步步蓋起這項計畫歷年來最大的校舍。|01 / 校園日常、現場紀錄與在地建材|02 / 木構架的搭建與組裝|03 / 完工校舍與當地居民',
21:'冀泰工業品牌識別||為墊片製造與加工企業設計視覺識別',
22:'標誌與標準字||從工廠走訪中發展 JT 標誌與中文標準字。|02 / JT 標誌|01 / 製圖規範|04 / 裁切後的墊片|03 / 中文標準字|原字形對照|05 / 生產線|圓形與方形|我以墊片常見的圓形與方形為起點，用圓弧構成 J，用直角構成 T。|方形象徵精準，圓形呼應冀泰能製作多種輪廓的墊片。|字母之間的留白，則取自墊片與模具彼此吻合的關係。|相連的三筆|我把第一個字中央的「田」簡化成三條橫線，與第二個字的三橫對齊。|兩個字連在一起，就像我在工廠裡看到的長長生產線，|上頭載著大小不同的墊片。|~',
23:'色彩與應用||把工廠現場的色彩延伸到文具和周邊。|01 / 名片|02 / 事務用品|03 / 提袋示意|||||||||||04 / 原始色彩規範|05 / 裁切零件|我為品牌選了五種顏色。深海軍藍讓名片、事務用品和提袋呈現穩重的工業感。|橘黃色線條沿著 JT 標誌的邊緣勾勒輪廓，|呼應模具界定墊片形狀的方式。',
24:'宣傳企劃||INSERT GARAGE 的 Instagram 老車文化宣傳企劃',
25:'01 / 電視短片||我用一台老電視播放早年的 Dream 50 廣告。|鏡頭從螢幕裡的影像轉向實車，|重現觀眾終於能站到那台只在電視上|見過的摩托車旁邊的瞬間。|~|02 / 3D 車庫短片||短片把 Dream 50 的 3D 掃描模型|放進虛擬車庫，並在車旁標示廠牌和規格，|讓觀眾彷彿置身 INSERT GARAGE 的車庫，|像在遊戲裡一樣挑選車款。||當 INSERT GARAGE 把 Dream 50 引進台灣時，我想到，|人們即使從未見過實車，也可能早已對它很熟悉。|我從兩種與車相遇的經驗發展出兩支短片，|一支是看電視廣告，另一支是在賽車遊戲裡選車。|~|短片',
26:'編輯設計||INSERT GARAGE 希望讓更多人認識老車文化。Dream 50 是這個攝影系列的第一份檔案，|從完整車身到油箱、引擎與操控部件的細節，依序呈現。以編號資料夾作為封面，|也替未來引進的每一台車預留了建檔的位置。|02 / Dream 50 檔案封面|01 / 海報|03 / Dream 50 攝影系列',
27:'手持裝置||重現童年鳴人公仔手中的螺旋丸',
28:'緣起與過程||在阿嬤家，我找到小時候走到哪就帶到哪的鳴人公仔。上面積滿灰塵，手裡的螺旋丸也掉了。|衣櫃上還留著我小時候畫的鳴人。回到工作室，我把螺旋丸重新黏回他的手中。|01 / 公仔、脫落的螺旋丸與修復過程|小時候，我總把鳴人帶在身邊。到了 2021 年，二十歲的我雖然很少再拿起公仔，對這部漫畫的熱愛卻沒有變。|不同年紀有不同的表達方式。我反覆測試，試著做出一個能握在掌心的發光裝置。|親手做出自己的螺旋丸，就是二十歲的我向《火影忍者》致意的方式。|02 / 光線測試、原型與完成的螺旋丸'
};
const dict={'Next · CCC →':'下一個專案 · CCC →',"WEBSITE & INTERACTIVE INSTALLATION": "網站與互動裝置", "The decisions a player makes before releasing the ball": "球離手前，投籃的人做了哪些決定？", "The result only tells us whether the ball went in. What interests me more": "結果只告訴了我們球進了沒有。比起投籃的結果，我更好奇的是", "is what players decide before the ball leaves their hands: when to": "出手前的那幾個決定。什麼時候行動？想像球會走出怎樣的路徑？", "act, which path to imagine, and when to let go. I built MOTIVATION": "又在什麼時候放手？我用這些選擇設計了 MOTIVATION，", "around those decisions so that every attempt could leave a record.": "讓每一次嘗試都留下自己的紀錄。", "WEBSITE & INTERACTIVE INSTALLATION · MAY 2024": "網站與互動裝置 · 2024 年 5 月", "The result only tells us whether the ball went in. What interests me more is what players decide before the ball leaves their hands: when to act, which path to imagine, and when to let go.": "結果只告訴了我們球進了沒有。比起投籃的結果，我更好奇的是出手前的那幾個決定。什麼時候行動？想像球會走出怎樣的路徑？又在什麼時候放手？我用這些選擇設計了 MOTIVATION，讓每次嘗試都留下紀錄。", "How it works": "體驗方式", "INTERACTION": "互動流程", "Translating a familiar gesture into an interaction sequence": "把熟悉的投籃動作拆成三個選擇", "Time the release": "決定出手時機", "Press, swipe up, and release the ball. A later release splits the wallpaper background into more pieces.": "按住球，向上滑動後放手。越晚出手，桌布背景就會分成越多塊。", "Draw the trajectory": "畫出飛行路徑", "Draw a path across hidden color zones. The longer you stay in a zone, the more likely its color is to fill the pieces.": "畫線時會經過隱藏的色區。在某區停留越久，該顏色就越有機會出現在桌布上。", "Shape the backboard": "塑造籃板", "Use the slider to set the backboard outline. It becomes the central shape in the wallpaper.": "用滑桿調整籃板輪廓，它會成為桌布中央的形狀。", "Try it yourself": "試著投一球", "Vertices": "頂點數", "Fill all": "全部填色", "Undo": "復原", "Red hoop": "紅色籃框", "Steel hoop": "金屬籃框", "Take a shot ↑": "投一球 ↑", "Done ↑": "完成 ↑", "Edit wallpaper": "編輯桌布", "Save square ↓": "儲存方形圖片 ↓", "Start over": "重新開始", "↑ Swipe up to shoot": "↑ 向上滑動投籃", "Messages": "訊息", "now": "現在", "Project team": "專案團隊", "Our presenter is out today. Can you take the lead?": "今天負責簡報的人請假了。你可以接手嗎？", "Swipe up to unlock": "向上滑動解鎖", "Swipe up and face what’s next, as naturally as taking a shot.": "像投籃一樣自然地出手，往上滑去面對下一個挑戰。", "Wallpaper options": "桌布選項", "VISUAL SYSTEM": "視覺系統", "Swiping up to unlock the phone repeats the gesture that launched the ball.": "往上滑動解鎖手機，恰好重複了投球出手的動作。", "01 / WALLPAPER VARIATIONS": "01 / 桌布變化", "Thirty examples from the original game show how the same hoop can sit against different shapes, colors and divisions.": "這 30 張原版遊戲生成的範例，呈現同一個籃框如何搭配不同形狀、色彩與畫面分割。", "02 / SWIPE UP TO UNLOCK": "02 / 上滑解鎖", "I never recorded whether the ball went in. I wanted to capture the moment you decide to let go. When a difficult message arrives, that same swipe can give you the courage to open it and respond.": "我沒有記錄球進了沒有。我想留下的是你決定放手的那一刻。當一則難以回覆的訊息出現，上滑解鎖就像再次投出一顆看不見的球。", "03 / PARTICIPANTS SHOWING THEIR WALLPAPERS": "03 / 參與者展示自己的桌布", "At the evening event, players showed their saved wallpapers to enter. The same image that recorded a private set of choices became a way into a shared court.": "活動當晚，參與者出示儲存的桌布入場。這張記錄個人選擇的圖片，也成了進入球場、與大家相聚的入場證。", "MOTIVATION / GRADUATION PROJECT": "MOTIVATION / 畢業製作", "LATE MAY 2024": "2024 年 5 月底", "EVENT GAMES": "現場遊戲", "Color elimination and three-on-three on a projected court": "投影球場上的色塊淘汰賽與三對三", "01 / COLOR PROJECTION AND SHOOTING POSITIONS": "01 / 色塊投影與投籃位置", "Each round starts with an assigned color.": "每輪開始前，先指定一種顏色。", "Six shapes move across the floor at first.": "首輪有六個色塊在地板上移動。", "Players can call “stop” at any time, then": "輪到投籃時，玩家可以隨時喊停，", "shoot from the assigned color. Score to": "等色塊停下後，站上指定色塊投籃。", "advance. Each new round has one fewer": "投進就能晉級，下一輪少一種顏色，", "color, until there’s a winner.": "直到分出勝負。", "02 / THREE-ON-THREE COURT DESIGN AND PROJECTION": "02 / 三對三球場設計與投影", "For three-on-three, the projection": "三對三比賽時，地板上的動態色塊", "switches from moving shapes to court": "切換成投影球場的標線。", "markings. Two teams play by familiar": "大家按照野場的規則，", "rules on the projected floor.": "在投影球場上打三對三鬥牛。", "Each round starts with an assigned color. Six shapes move across the floor at first. Players can call “stop” at any time, then shoot from the assigned color. Score to advance. Each new round has one fewer color, until there’s a winner.": "每輪開始前，先指定一種顏色。首輪有六個色塊在地板上移動。輪到投籃時，玩家可以隨時喊停，等色塊停下後，站上指定色塊投籃。投進就能晉級，下一輪少一種顏色，直到分出勝負。", "For three-on-three, the projection switches from moving shapes to court markings. Two teams play by familiar rules on the projected floor.": "三對三比賽時，投影從動態色塊切換成球場標線，大家按照野場的規則，在投影球場上打三對三鬥牛。", "Watch recap · 1:30": "活動回顧 · 1:30", "REFLECTION": "回顧", "From a swipe on a phone to a shot in front of others": "從手機上的一次滑動，到眾人面前的一次出手", "01 / SCENES FROM MOTIVATION NIGHT": "01 / MOTIVATION NIGHT 現場紀錄", "On the website, a swipe set the ball in motion. At the final event, players stepped": "在網站上，手指一滑就能投出籃球。到了活動現場，玩家踏上投影球場，", "onto the projected court and took a shot in front of others. I hoped they would": "在大家面前投出一球。我希望他們下次面對挑戰時能想起這一刻。", "remember that moment the next time they faced a challenge: the courage it took": "當時願意走上球場、放手投籃的勇氣，", "to step forward and shoot could help them take a first step in everyday life, too.": "也能讓他們在生活中踏出第一步。", "On the website, a swipe set the ball in motion. At the final event, players stepped onto the projected court and took a shot in front of others. I hoped they would remember that moment the next time they faced a challenge: the courage it took to step forward and shoot could help them take a first step in everyday life, too.": "在網站上，手指一滑就能投出籃球。到了現場，玩家踏上投影球場，在大家面前出手。我希望他們下次面對挑戰時，能想起走上球場的勇氣，在生活中踏出第一步。"};
Object.assign(dict,{
'Portfolio   /   2021–2026':'作品集　/　2021–2026','New Taipei City, Taiwan':'台灣，新北市','Selected work ↗':'進入作品目錄 ↗','Selected work':'作品目錄','Brand & product design':'品牌與產品設計','Website & Interactive Installation':'網站與互動裝置','Character & merchandise':'角色與周邊設計','Documentary film':'紀錄片','Industrial identity':'工業品牌識別','Campaign design':'宣傳企劃','Handheld Device':'手持裝置','Design · Film · Interaction':'設計 · 影像 · 互動','Taiwan':'台灣','View project ↗':'查看專案 ↗','↖ Projects':'↖ 作品目錄','↖ All projects':'↖ 所有專案','Watch film':'播放短片','Watch documentary':'播放紀錄片','Explore live site ↗':'體驗官網 ↗','← Back to portfolio':'← 回到作品集','Open in tab ↗':'另開分頁 ↗','Explore CCC ↗':'探索 CCC ↗','Try sticker editor ↗':'體驗貼紙編輯器 ↗','− Collapse':'− 收合','+ Expand':'+ 展開','Collapse ↙':'收合 ↙','Expand ↗':'展開 ↗','FILE 001  /  COVER':'FILE 001  /  封面','Watch game · 0:30':'觀看比賽 · 0:30','Release':'出手','Swipe up on the ball':'按住球往上滑','Tap to create':'點一下建立','Draw from the ball':'從球開始畫線','Drag the board':'拖曳籃板','Start shot':'開始投籃','Release ↑':'放手 ↑','The path of emotions':'情緒路徑','Backboard':'籃板','Wallpaper':'桌布','Unlock':'解鎖','Draw your path →':'畫出路徑 →','Drag to draw your path →':'拖曳畫出路徑 →','Try a sample path':'試用範例路徑','Create wallpaper':'製作桌布','When it’s time to take the shot, how quickly do you decide?':'到了要出手的那一刻，你會多快做決定？','Draw the ups and downs you feel while waiting to see where the ball lands.':'把等待結果時，心裡的起起伏伏畫出來。','How long will you keep experimenting before you find a shape that feels right?':'為了找到自己滿意的圖案，你願意花多少時間慢慢試？','Swipe up on the lock screen to open the message.':'在鎖定畫面往上滑，打開這則訊息。'
});
const bio=document.querySelector('main>section>h1 + p');
if(bio)bio.textContent='我是來自台灣新北的設計師，大學就讀實踐大學媒體傳達設計學系。我喜歡嘗試不同的設計方式，從製作物件、拍攝影像，到設計讓人親自參與的互動體驗。';
function translate(s){
 const v=s.trim();
 if(dict[v])return s.replace(v,dict[v]);
 if(v.startsWith('Portfolio')&&v.includes('2021'))return '作品集　/　2021–2026';
 if(v.startsWith('Next ·'))return v.replace('Next ·','下一個專案 ·');
 if(v.includes(' / ')&&dict[v.split('/')[0].trim()])return dict[v.split('/')[0].trim()]+'　/　'+v.split('/')[1].trim();
 return s.replace(/Faster than (\d+)% of your previous shots\./,'比過去 $1% 的出手更快。').replace('First shot.','這是第一次出手。').replace(' Your release time sets the number of regions. The ups and downs you traced become a palette, and the backboard you shaped goes on top. Tap anywhere to split the wallpaper into color fields, then choose a hoop and drag it into place.','出手速度決定能分幾區，描線時的心情化成配色，再放上你捏出的籃板。點畫布任一處分割上色，最後選一款籃框，拖到你喜歡的位置。').replace(/(\d+) regions\. /g,'$1 區。').replace(/(\d+) regions/g,'$1 區').replace(/Fill to (\d+)/,'填滿 $1 區').replace(' s → ',' 秒 → ');
}
function localize(root){
 root.querySelectorAll('a[href]').forEach(a=>{let url=a.getAttribute('href');if(a.matches('.lang')){a.href=location.pathname.endsWith('projects.html')?'projects.html':'index.html';a.textContent='English'}else if(/^[\w-]+\.html$/.test(url))a.setAttribute('href',url+'?lang=zh')});
 for(const img of root.querySelectorAll('img[src^="motion/"],img.archiveBase,img.spaceCover')){
 const arr=lines[img.matches(".spaceCover")?1:img.matches(".archiveBase")?26:parseInt(img.getAttribute('src').split('/')[1])]?.split('|');if(!arr)continue;
 img.parentElement.querySelectorAll('svg text').forEach((el,i)=>{
 const t=arr[i];if(!t)return;if(t==='~'){el.style.display='none';return}
 el.textContent=t;el.removeAttribute('textLength');el.removeAttribute('lengthAdjust');
 if(t==='01 / 海報')el.classList.add('posterLabel');
 });
 }
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let t;while(t=walker.nextNode()){if(!t.parentElement||t.parentElement.closest('style,script,template'))continue;
 const a=translate(t.data);if(a!==t.data){t.data=a;t.parentElement.removeAttribute('textLength')}}
}
localize(document);document.querySelectorAll('template').forEach(t=>localize(t.content));
const spans={
2:[[1,5,454,168],[6,10,451]],3:[[0,2,617],[3,7,396],[8,11,527]],4:[[4,7,567],[8,12,414],[13,17,477]],5:[[13,16,324],[17,20,425],[21,26,429]],6:[[8,10,809],[11,16,391],[17,19,559]],7:[[6,9,811],[10,13,811]],8:[[14,19,510],[20,21,817],[22,23,819]],9:[[4,9,786]],15:[[3,7,623]],16:[[7,11,458],[13,18,433],[20,22,415]],17:[[6,8,545],[10,12,749]],18:[[7,12,542],[14,17,532]],20:[[2,4,1136]],22:[[10,12,687],[14,17,687]],23:[[18,20,717]],25:[[2,6,424],[9,12,455],[14,18,597]],26:[[2,4,1101]],28:[[2,3,1099],[5,7,1050]]};
const measure=document.createElement('canvas').getContext('2d');
function fitZh(nodes,width,left){
 const x=left??nodes[0].getAttribute('x'),size=+nodes[0].getAttribute('font-size');
 const copy=nodes.filter(n=>n.style.display!=='none').map(n=>n.textContent).join('');
 let pieces=[],sz=size;
 do{
 measure.font='300 '+sz+'px '+(isDeck?deckCopyFonts:'"PingFang TC",sans-serif');
 const tokens=copy.match(/[a-zA-Z0-9]+(?:[.-][a-zA-Z0-9]+)*|./gu)||[];
 pieces=[];let row='';
 for(const token of tokens){
 if(row&&measure.measureText(row+token).width>width&&!/^[，。！？、：；」』）％]/.test(token)){
 const last=row.match(/[「『（]$/)?.[0]||'';pieces.push(row.slice(0,row.length-last.length).trim());row=last}
 row+=token;
 }
 if(row.trim())pieces.push(row.trim());
 if(pieces.length<=nodes.length)break;sz-=.25;
 }while(sz>10);
 nodes.forEach((n,i)=>{
 if(i>=pieces.length){n.style.display='none';return}
 n.style.display='';n.textContent=pieces[i];n.setAttribute('x',x);n.setAttribute('font-size',sz);n.style.setProperty('font-weight','300','important');n.classList.add('zhCopy');
 n.removeAttribute('textLength');n.removeAttribute('lengthAdjust');
 if(i<pieces.length-1||measure.measureText(pieces[i]).width>width){
 n.setAttribute('textLength',width);n.setAttribute('lengthAdjust','spacing')}
 });
}
// Interactive boards can replace their images and remove labels while fonts load.
const boardCopy=[...document.querySelectorAll('.sheet .board>img')].map(img=>({
 page:img.matches('.archiveBase')?26:parseInt(img.getAttribute('src').split('/')[1]),
 nodes:[...img.parentElement.querySelectorAll('svg text')]
}));
function fitBoards(){
for(const {page,nodes} of boardCopy){
 if(page===2){nodes[0].style.display='none';nodes[1].textContent='創立 INSUFFICIENT SPACE 之初，我只是想賣掉一些二手衣。'}
 for(const [a,b,w,x] of spans[page]||[]){
  let rows=nodes.slice(a,b+1);
  // The English caption has two fragments on its first baseline.
  // Chinese already hides one fragment, so keep it out of reflow.
  if(page===3&&a===3)rows=rows.filter(node=>node.style.display!=='none');
  fitZh(rows,w,x)
 }
}
for(const svg of document.querySelectorAll('.slideImage svg')){
 const rows=[...svg.querySelectorAll('text[font-weight="400"][font-size="18.00"]')];
 for(const [x,w] of [[1190,622],[596,364],[1497,348],[1119,709]]){
 const group=rows.filter(n=>Math.round(+n.getAttribute('x'))===x);
 if(group.length>1)fitZh(group,w)
 }
}
}
font.textContent+='html:lang(zh-Hant) body p,html:lang(zh-Hant) body .zhCopy{font-family:"PingFang TC","蘋方-繁",sans-serif!important;font-weight:300!important;text-align:justify!important;text-align-last:left!important;text-justify:inter-character;letter-spacing:normal!important}html:lang(zh-Hant) body p{line-height:1.6}';

if(isDeck){
 for(const label of document.querySelectorAll('.board svg text,.liveCopy text')){
  if(/^0[1-9](?!\d)/.test(label.textContent.trim()))label.classList.add('deckNumberedCaption');
 }
 font.textContent+=`
 html:lang(zh-Hant) body :is(#pass .story figcaption,.portrait-caption,.portrait-gallery-caption,.portrait-aligned-caption,figcaption,.bookCaption>div:first-child,.deckNumberedCaption,.portrait-jitai .portrait-actions .portrait-action){
  font-family:"Galyon Copy Latin","Portfolio Han TC","Source Han Sans TC","PingFang TC",sans-serif!important;
  font-weight:700!important;
 }`;
 for(const label of document.querySelectorAll('.sheet:not(:first-of-type) .board text[font-weight="700"],.folio:not(#top) .liveCopy text[font-weight="700"]')){
  const size=Number(label.getAttribute('font-size'));
  if(size>=18&&size<35)label.classList.add('deckSubheading');
 }
 font.textContent+=`
 html:lang(zh-Hant) body :is(.deckSubheading,#guide .guideSteps h3,#pass h3,.folio:not(#top) .mobilePage h3){
  font-family:"Galyon Copy Latin","Portfolio Han TC","Source Han Sans TC","PingFang TC",sans-serif!important;
  font-weight:700
 }
 html:lang(zh-Hant) body :is(p,.zhCopy,.board svg text[font-weight="400"],.liveCopy text[font-weight="400"]){font-family:${deckCopyFonts}!important}
 html:lang(zh-Hant) body #play.play :is(#prompt,#meaning,#message p){font-family:${releaseCopyFonts}!important}`;
 Promise.allSettled([
  document.fonts.load('400 18px "Source Han Sans TC"','中'),
  document.fonts.load('400 18px "Galyon Copy Latin"','A0')
 ]).then(fitBoards);

}else fitBoards();
const obs=new MutationObserver(ms=>{for(const m of ms)for(const node of m.addedNodes){
 if(node.nodeType===3){if(node.parentElement?.closest('script,style,svg'))continue;const next=translate(node.data);if(next!==node.data)node.data=next}
 else if(node.nodeType===1&&!node.matches('script,style,svg,canvas,video')&&!node.closest('svg')){if(node.matches('a[href="projects.html"]'))node.href='projects.html?lang=zh';localize(node)}
}});
obs.observe(document.body,{childList:true,subtree:true});
})();
