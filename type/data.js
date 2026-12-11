const rawTypes = [
['安定の村人','番人','guardian-villager','stable calm support','普通に見えて、実は一番生活力がある人。','落ち着き、継続力、安心感。','刺激が強すぎる場所では疲れやすい。','ノリで世界を変える'],
['リアクション芸人','盛り上げ役','reaction-entertainer','bright social chaos','いるだけで空気が死なないタイプ。','空気を軽くする力、親しみやすさ。','疲れていても明るく振る舞いすぎる。','観察眼バケモノ'],
['なんとなく人気者','人たらし','natural-charmer','social charm bright','理由は分からない。でも人が寄ってくる。','親しみやすさ、愛嬌。','人間関係の面倒ごとに巻き込まれやすい。','一匹狼クリエイター'],
['マイペース職人','職人','my-pace-craftsperson','craft solo stable','黙って作って、気づいたら完成させる人。','集中力、作業力。','急かされるとやる気が落ちる。','優しき常識人'],
['優しき常識人','ブレーキ役','kind-common-sense','gentle support stable','暴走する人たちの命綱。','気配り、調整力。','本音を後回しにしがち。','愛されトラブルメーカー'],
['気まぐれ天才','天才肌','whimsical-genius','idea spark free','やる時は神。やらない時は石。','発想力、瞬発力。','ルーティンが苦手。','現実主義の夢追い人'],
['ノリで世界を変える','革命児','vibe-revolutionary','action bright rebel','考える前に動く。結果、何かが起きる。','行動力、突破力。','細かい確認を飛ばしがち。','優しき常識人'],
['一匹狼クリエイター','一匹狼','lone-wolf-creator','solo creative craft','群れない。でも作品が強い。','集中力、独自性、制作力。','自己完結しがち。','なんとなく人気者'],
['ツッコミ支配者','ツッコミ役','tsukkomi-master','observe realist social','周りのボケを全部処理する有能。','観察力、判断力、言語化力。','役割を背負いすぎる。','リアクション芸人'],
['癒し系ラスボス','ラスボス','healing-final-boss','gentle king calm','優しい。でも芯が強すぎる。','包容力、芯の強さ。','我慢しすぎることがある。','カリスマ野良猫'],
['深夜に覚醒する','夜型','midnight-awakener','creative world spark','夜になるほど創造力がバグる。','発想力、没入力。','生活リズムが崩れがち。','安定の村人'],
['感情ジェットコースター','表現者','emotional-rollercoaster','love artist chaos','感情の振れ幅が作品の燃料。','表現力、共感力。','気分に振り回されやすい。','癒し系ラスボス'],
['計画破壊型チャレンジャー','挑戦者','plan-breaker-challenger','action chaos rebel','予定通りに進まない。でも面白い。','対応力、チャレンジ精神。','計画を守るのが苦手。','現実主義の夢追い人'],
['観察眼バケモノ','観察者','monster-observer','observe shadow realist','人の違和感にすぐ気づく。','洞察力、分析力。','見えすぎて疲れる。','リアクション芸人'],
['愛されトラブルメーカー','問題児','lovable-troublemaker','charm chaos bright','問題を起こす。でもなぜか嫌われない。','愛嬌、勢い。','やりすぎると怒られる。','優しき常識人'],
['陽キャな陰の参謀','参謀','bright-shadow-strategist','bright shadow observe','明るいのに、裏でめちゃくちゃ考えてる。','社交性、分析力。','本音を見せる相手を選びすぎる。','主人公補正'],
['孤独を楽しむ王様','王様','solitary-king','solo king power','一人でも強い。誰かといても強い。','自立心、決断力。','頼るのが下手。','癒し系ラスボス'],
['ロマン暴走機関車','夢追い人','romantic-runaway-train','action world hero','夢と勢いで突き進む。止まらない。','情熱、行動力。','現実の細部を後回しにしがち。','現実主義の夢追い人'],
['感性爆発アーティスト','芸術家','sensibility-artist','artist creative magic','理屈より雰囲気で全部持っていく。','センス、表現力。','説明を求められると困る。','観察眼バケモノ'],
['現実主義の夢追い人','実現者','practical-dreamer','realist world craft','夢を見る。でもちゃんと形にする。','実行力、構成力。','理想と現実の差で苦しくなりやすい。','ロマン暴走機関車'],
['カリスマ野良猫','カリスマ','charisma-cat','cat free charm','自由すぎるのに、なぜか人を惹きつける。','自由さ、魅力、直感。','管理されると冷めやすい。','癒し系ラスボス'],
['笑顔の革命家','反逆者','smiling-rebel','rebel bright idea','楽しそうに既存ルールを壊す。','発想力、改革力。','退屈なルールが苦手。','ツッコミ支配者'],
['美学で生きる魔術師','魔術師','aesthetic-magician','magic artist world','自分の世界観が強い。センスで殴る。','センス、世界観、こだわり。','理解されないと距離を取りがち。','一匹狼クリエイター'],
['爆速ひらめきモンスター','発明家','rapid-idea-monster','spark idea chaos','思いつく速度が異常。ただし飽きるのも早い。','ひらめき、スピード。','形にする前に次へ行きがち。','現実主義の夢追い人'],
['優しい狂気','異端者','gentle-madness','gentle magic chaos','人には優しい。でも発想が普通じゃない。','独創性、優しさ。','普通を求められると苦しい。','感性爆発アーティスト'],
['世界観の創造主','創造主','world-creator','world creative king','自分の中に一つの国がある。','構築力、創造力。','現実に戻るのが面倒になる。','美学で生きる魔術師'],
['混沌を飼いならす王','支配者','chaos-ruler','chaos king power','トラブルも素材にする。強すぎ。','胆力、対応力。','平和すぎると退屈する。','計画破壊型チャレンジャー'],
['主人公補正','主人公','main-character','hero action charm','なぜか事件が起きる。なぜか乗り越える。','存在感、行動力。','平穏に暮らしたい時も騒がしくなる。','陽キャな陰の参謀'],
['幻のラスボス味方','隠しボス','hidden-boss-ally','shadow king magic','敵に回したくない。でも味方なら最強。','洞察力、切り札感。','本気を出すまで分かりにくい。','カリスマ野良猫'],
['自由に愛された伝説','伝説','free-legend','free love cat','縛られるほど逃げる。自由なほど輝く。','魅力、自由さ、愛され力。','束縛や過干渉に弱い。','癒し系ラスボス']];
const ranks=['N','R','SR','SSR','UR','LR'];
const types=rawTypes.map((t,i)=>({name:t[0]+'タイプ',role:t[1],id:t[2],tags:t[3].split(' '),catch:t[4],strength:t[5],weakness:t[6],partner:t[7]+'タイプ',rarity:ranks[Math.floor(i/5)]}));
// Each question: category, prompt, four answer/tag pairs. Four questions per category are selected deterministically from eight.
const bank=[];function q(category,prompt,...a){bank.push({category,prompt,answers:a.map(x=>{const [text,tags]=x.split('|');return {text,tags:tags.split(' ')}})})}
q('行動','休日に予定がなくなったら？','知らない場所へ行く|action free cat','作りかけの作品を進める|creative craft solo','友達を誘う|social bright love','ゆっくり休む|calm stable myspace');
q('行動','突然イベントに誘われたら？','即参加|action hero spark','内容を調べる|observe realist shadow','仲間を誘う|social charm bright','予定と相談|stable calm craft');
q('行動','新しいゲームを始めるときは？','直感で突撃|action chaos hero','攻略を調べる|observe realist craft','見た目を凝る|artist magic world','友達と遊ぶ|social support love');
q('行動','計画が崩れたら？','その場で別の道へ|action rebel chaos','原因を整理|observe realist stable','面白い展開に変える|idea spark creative','周りを安心させる|gentle support calm');
q('行動','勝負の終盤、どうする？','大胆に攻める|power action hero','相手の動きを読む|shadow observe realist','意外な手を試す|idea rebel chaos','堅実に進める|stable craft calm');
q('行動','旅行先の楽しみは？','気ままに探索|free cat action','写真や景色|artist magic world','地元の人との交流|social charm bright','予定通りの観光|stable realist calm');
q('行動','頼まれていない改善を思いついたら？','すぐ試す|action spark rebel','仕組みを設計|realist craft king','独自の案を練る|world creative idea','関係者と相談|support social gentle');
q('行動','難しい課題が来たら？','燃える|power hero action','静かに分析|observe shadow solo','別の方法を発明|spark idea chaos','一歩ずつ進める|craft stable calm');
q('価値観','一番大切にしたいものは？','自由|free cat rebel','自分の世界|world artist magic','信頼|love gentle support','安定|stable calm realist');
q('価値観','ルールに納得できないときは？','新しい方法を提案|rebel idea bright','自分のやり方を守る|free solo king','理由を確かめる|observe realist shadow','周囲と調整する|support gentle social');
q('価値観','自分の作品が褒められたら？','次の挑戦へ|action hero power','世界観が伝わって嬉しい|world magic artist','喜びを共有|love social charm','改善点を考える|craft realist observe');
q('価値観','理想の居場所は？','自由に出入りできる|free cat solo','好きな物に囲まれる|world artist creative','安心して話せる|gentle support love','落ち着いて作業できる|stable craft calm');
q('価値観','評価されるなら？','決断力|king power action','独自の発想|idea magic spark','人を楽しませる力|bright charm social','誠実さ|stable support gentle');
q('価値観','自分の意見と周囲が違うときは？','面白い違いとして楽しむ|bright rebel chaos','自分の考えを貫く|king solo free','理由を比べる|observe realist shadow','共通点を探す|gentle support love');
q('価値観','長い目で叶えたいことは？','未知の体験を増やす|free action hero','大きな作品を作る|world creative king','仲間と楽しく暮らす|love social gentle','技術を磨き続ける|craft stable realist');
q('価値観','自分らしさを感じるのは？','好きに動ける時|cat free action','美学を表現する時|magic artist world','場を明るくする時|bright charm chaos','誰かを支える時|support gentle calm');
q('交流','初対面の集まりでは？','自分から話す|social bright hero','気の合う人を探す|cat charm free','まず観察|observe shadow solo','困っている人を助ける|gentle support love');
q('交流','友達が落ち込んでいたら？','気分転換に誘う|action bright social','静かに話を聞く|gentle calm support','解決策を考える|realist observe craft','面白いことをして笑わせる|idea chaos charm');
q('交流','グループ制作で担当するなら？','進行を引っ張る|king power hero','アイデアを出す|idea spark creative','仕上げを担当|craft stable solo','雰囲気を整える|social gentle support');
q('交流','冗談が通じなかったら？','別のネタを試す|chaos bright idea','反応を分析する|observe shadow realist','あっさり切り替える|free cat action','相手に合わせる|gentle support calm');
q('交流','仲良くなるきっかけは？','一緒に冒険|action hero free','共通の創作趣味|creative world artist','会話のノリ|social charm bright','ゆっくり信頼を築く|stable love gentle');
q('交流','大人数で遊ぶときは？','盛り上げる|bright social chaos','裏で段取り|shadow observe king','好きなことをする|cat free solo','全員が楽しめるように|support gentle love');
q('交流','褒め言葉をもらったら？','ノリで返す|bright charm social','照れて話題を変える|solo cat free','内容を深く考える|observe shadow world','相手にも感謝を伝える|love gentle support');
q('交流','意見がぶつかったときは？','正面から話し合う|power action rebel','静かに論点を整理|realist observe shadow','別の案を出す|idea creative spark','落ち着くまで待つ|calm gentle stable');
q('創作','白紙のキャンバスを渡されたら？','思いつくまま描く|spark artist chaos','世界設定から作る|world creative king','技法を試す|craft realist observe','誰かに贈る絵を描く|love gentle support');
q('創作','好きな作品の魅力は？','勢いと展開|hero action power','独特な美学|artist magic world','巧妙な構成|realist observe craft','キャラの関係|love social gentle');
q('創作','作業の途中で新案が出たら？','すぐ切り替える|spark free chaos','今の作品に混ぜる|creative idea magic','メモして完成を優先|craft stable realist','仲間に話す|social bright charm');
q('創作','自分のゲームを作るなら？','派手なアクション|action hero power','自由な箱庭|world creative free','緻密なパズル|observe realist craft','交流中心|social love support');
q('創作','作品の配色を決めるときは？','感覚で選ぶ|artist magic spark','世界のルールに合わせる|world king creative','読みやすさを優先|realist craft stable','見る人の気分を考える|gentle love support');
q('創作','完成した作品はどうする？','即公開|action bright hero','細部を磨く|craft observe stable','次の世界を考える|world magic idea','友達に見せる|social charm love');
q('創作','アイデアが出ない日は？','外で刺激を探す|action free spark','資料を分析|observe realist craft','別の趣味に没頭|cat solo artist','休んで回復|calm stable gentle');
q('創作','物語で描きたい主人公は？','逆境に飛び込む冒険者|hero action power','謎の世界を作る魔法使い|magic world creative','静かな観察者|shadow observe solo','仲間を守る旅人|support love gentle');
q('判断','知らない道で迷ったら？','面白そうな道を選ぶ|free action chaos','地図を確認|realist observe stable','誰かに聞く|social charm support','いったん落ち着く|calm solo craft');
q('判断','急なトラブルで必要なのは？','決断|king power action','情報|observe shadow realist','柔軟な発想|idea spark rebel','協力|support gentle love');
q('判断','買い物で迷ったら？','直感で決める|action cat free','比較して決める|realist observe craft','デザインで決める|artist magic world','使いやすさを選ぶ|stable calm support');
q('判断','謎解きのヒントは？','直感で試す|spark action chaos','細部を調べる|observe shadow realist','別の視点から考える|idea creative magic','順に確認|craft stable calm');
q('判断','チームが混乱したら？','指揮を取る|king power hero','状況を整理|shadow observe realist','楽しい新案を出す|bright idea rebel','みんなの話を聞く|gentle support social');
q('判断','大事な選択をするときは？','自分の気持ちで決める|free cat solo','長期的な結果を考える|king realist stable','可能性を広げる|world idea creative','関係する人を考える|love gentle support');
q('判断','失敗したあとは？','次に挑む|action hero power','原因を分析|observe shadow craft','ネタに変える|chaos bright spark','休んで整える|calm stable gentle');
q('判断','誰も答えを知らない問題には？','まず試す|action power rebel','仮説を立てる|observe realist shadow','独自の方法を考える|idea magic creative','協力して探る|social support love');
