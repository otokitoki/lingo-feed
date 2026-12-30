// Original vocabulary and grammar lessons for Japanese-speaking learners.
// Levels are teaching estimates, not official CEFR classifications.
const VOCABULARY = [
['actually','副詞',1,'実は、実際には','Actually, I have a better idea.','実は、もっといいアイデアがあるよ。','会話の前提を訂正したり、新しい情報を伝えるときに。','たぶん','すでに'],
['probably','副詞',1,'おそらく、たぶん','I’ll probably be home by eight.','たぶん8時までには帰宅するよ。','確信はないが可能性が高いときに。','いつも','完全に'],
['available','形容詞',1,'空いている、利用できる','Are you available tomorrow?','明日、空いていますか？','人の予定や物の利用可能性を聞く。','忙しい','必要な'],
['prefer','動詞',1,'〜の方を好む','I prefer tea to coffee.','コーヒーより紅茶の方が好きです。','prefer A to B で「BよりAが好き」。','〜を忘れる','〜を用意する'],
['instead','副詞',1,'代わりに','Let’s walk instead.','代わりに歩こう。','instead of + 名詞・動名詞 も便利。','一緒に','時々'],
['enough','形容詞・副詞',1,'十分な、十分に','Do we have enough time?','時間は十分にある？','enough + 名詞、形容詞 + enough。','余分な','難しい'],
['notice','動詞',1,'〜に気づく','Did you notice anything different?','何か違いに気づいた？','目や耳で気づくという意味。','〜を選ぶ','〜を直す'],
['remember','動詞',1,'〜を覚えている、思い出す','I remember that place.','その場所を覚えているよ。','remember to do は「忘れずにする」。','〜を忘れる','〜を予約する'],
['offer','動詞',1,'〜を申し出る、提供する','She offered to help.','彼女は手伝うと申し出てくれた。','offer to do で「〜すると申し出る」。','〜を断る','〜を待つ'],
['comfortable','形容詞',1,'快適な、気楽な','These shoes are really comfortable.','この靴は本当に履き心地がいい。','物理的・心理的な快適さの両方に。','高価な','複雑な'],
['eventually','副詞',2,'最終的には、やがて','We eventually found the right station.','最終的に正しい駅を見つけた。','時間や試行を経た結果を表す。','すぐに','偶然に'],
['figure out','句動詞',2,'〜を理解する、解決する','I finally figured out the problem.','ようやく問題の原因がわかった。','考えて答えを見つけるとき。','〜を延期する','〜を記録する'],
['accurate','形容詞',2,'正確な','Is this information accurate?','この情報は正確ですか？','データ、説明、測定値などに使う。','最新の','曖昧な'],
['handle','動詞',2,'〜に対処する、扱う','I can handle it.','私が対応できるよ。','問題や責任を引き受ける場面で便利。','〜を避ける','〜を予測する'],
['improve','動詞',2,'〜を改善する、向上する','I want to improve my listening skills.','リスニング力を向上させたい。','自他動詞として使える。','〜を記憶する','〜を評価する'],
['approach','名詞',2,'方法、取り組み方','Let’s try a different approach.','別の方法を試してみよう。','手法・課題への向き合い方を表す。','結果','締め切り'],
['avoid','動詞',2,'〜を避ける','I try to avoid checking my phone at night.','夜はスマホを確認しないようにしている。','avoid doing の形を使う。','〜を始める','〜を許可する'],
['familiar','形容詞',2,'よく知っている、なじみのある','That name sounds familiar.','その名前は聞き覚えがある。','be familiar with で「〜に詳しい」。','珍しい','不適切な'],
['likely','形容詞',2,'可能性が高い','It’s likely to rain this afternoon.','午後は雨が降りそうだ。','be likely to do の形で可能性を表す。','不可能な','当然の'],
['reliable','形容詞',2,'信頼できる','We need a reliable network connection.','信頼性の高いネットワーク接続が必要だ。','人、サービス、仕組みなどに使える。','一時的な','不安定な'],
['assume','動詞',2,'〜だと仮定する、思い込む','Don’t assume everyone knows the rule.','全員がそのルールを知っていると思い込まないで。','確認せずに前提とすること。','〜を確認する','〜を拒否する'],
['manage','動詞',2,'なんとか〜する、管理する','I managed to finish it before lunch.','なんとか昼食前に終わらせた。','manage to do は努力して達成するニュアンス。','〜する予定だ','〜を禁止する'],
['efficient','形容詞',3,'効率的な','This is a more efficient way to process the data.','これはデータを処理するより効率的な方法だ。','時間や労力を無駄にしない。','柔軟な','慎重な'],
['trade-off','名詞',3,'両立しにくいものの交換条件','There’s a trade-off between speed and accuracy.','速度と正確さにはトレードオフがある。','一方を優先すると他方が犠牲になる関係。','共通点','例外'],
['maintain','動詞',3,'〜を維持する','It’s hard to maintain a healthy routine.','健全な習慣を維持するのは難しい。','状態や品質を保つこと。','〜を開始する','〜を破棄する'],
['consistent','形容詞',3,'一貫した、安定している','Your results are getting more consistent.','結果がより安定してきているね。','結果や行動にばらつきが少ないこと。','偶発的な','予測不能な'],
['prioritize','動詞',3,'〜を優先する','We should prioritize the most urgent issues.','最も緊急の課題を優先すべきだ。','優先順位を付けて扱う。','〜を延期する','〜を分割する'],
['subtle','形容詞',3,'微妙な、かすかな','There’s a subtle difference between the two words.','その2つの単語には微妙な違いがある。','一見わかりにくい差や変化に使う。','明白な','大きな'],
['consequence','名詞',3,'結果、影響','Think about the consequences before you decide.','決める前に結果をよく考えて。','行動によって発生する結果。しばしば悪い結果。','原因','選択肢'],
['adapt','動詞',3,'〜に適応する、合わせる','It takes time to adapt to a new environment.','新しい環境に慣れるには時間がかかる。','adapt to + 名詞 で環境などへの適応。','〜を拒絶する','〜を比較する']
].map((r,i)=>({id:'v'+(i+1),word:r[0],pos:r[1],level:r[2],meaning:r[3],example:r[4],ja:r[5],tip:r[6],wrong:[r[7],r[8]]}));

const GRAMMAR = [
['g1','be動詞と一般動詞',1,'文の基本','be動詞は状態・存在を表し、一般動詞は動作や状態を表します。一般動詞の疑問文では do / does を使います。','主語 + be動詞 + 補語 / 主語 + 一般動詞', [['I am tired.','私は疲れています。'],['Do you like coffee?','コーヒーは好きですか？']], [['She ___ a software engineer.',['is','are','do'],0,'主語が She で、職業を説明するので is。'],['___ you play games?',['Are','Do','Is'],1,'play は一般動詞なので、疑問文は Do を使います。']]],
['g2','現在形と現在進行形',1,'時制','現在形は習慣や普遍的な事実。現在進行形は今起きている途中のことを表します。','現在形：動詞（原形・三単現） / 進行形：be + 動詞-ing',[['I work from home on Fridays.','金曜日は在宅勤務です。'],['I’m working on a new project now.','今、新しいプロジェクトに取り組んでいます。']],[['Look! It ___ outside.',['rains','is raining','rained'],1,'Look! は今目にしている出来事。現在進行形が自然。'],['He usually ___ coffee in the morning.',['drinks','is drinking','drink'],0,'usually は習慣を表すので現在形。He には -s が付きます。']]],
['g3','過去形',1,'時制','過去の時点に起こったことや、すでに終わった出来事を表します。疑問文・否定文では did + 動詞の原形を使います。','主語 + 過去形 / Did + 主語 + 原形?', [['I watched a movie last night.','昨夜映画を見ました。'],['Did you finish your homework?','宿題は終わった？']], [['We ___ to Kyoto yesterday.',['go','went','have gone'],1,'yesterday は過去の具体的な時点なので went。'],['Did she ___ the message?',['received','receive','receives'],1,'Did が過去を表すため、後ろは原形 receive。']]],
['g4','未来：will と be going to',1,'時制','will はその場の決定や予測。be going to はすでにある予定・意図や、根拠のある予測を表します。両者が重なる場合もあります。','will + 原形 / be going to + 原形',[['I’ll help you with that.','それ、手伝うよ。'],['We’re going to visit Osaka next weekend.','来週末は大阪に行く予定です。']],[['The phone is ringing. I ___ answer it.（今その場で決める）',['will','was','am'],0,'その場で決めたことを will で表します。'],['I’ve already made a reservation. I’m going ___ stay in Tokyo.',['for','to','at'],1,'be going to + 動詞の原形。']]],
['g5','助動詞 can / should / must',1,'助動詞','助動詞の後ろは動詞の原形。can は能力・許可、should は助言、must は強い必要性を表します。','主語 + 助動詞 + 動詞の原形',[['Can you speak slowly?','ゆっくり話してもらえますか？'],['You should check the logs.','ログを確認した方がいいよ。']],[['You ___ take a break if you’re tired.（助言）',['can to','should','must to'],1,'助言には should。後ろは原形 take。'],['She can ___ English.',['speaks','speaking','speak'],2,'can の後ろは常に原形。']]],
['g6','比較級・最上級',1,'比較','2つを比べる比較級には than、3つ以上の中で最も〜なら最上級を使います。長い形容詞には more / most を付けます。','形容詞-er / more + 形容詞 + than / the + 最上級',[['This laptop is lighter than mine.','このノートPCは私のものより軽い。'],['That was the most exciting match.','あれは一番わくわくする試合だった。']],[['This route is ___ than that one.',['shorter','shortest','more short'],0,'short の比較級は shorter。'],['This is the ___ useful feature in the app.',['more','most','much'],1,'the most + 形容詞で最上級。']]],
['g7','現在完了：have + 過去分詞',2,'時制','過去から現在へのつながりを表す時制です。経験、継続、完了・結果を表すのに使います。','have / has + 過去分詞',[['I’ve just finished my work.','ちょうど仕事が終わったところです。'],['Have you ever been to Canada?','カナダに行ったことはありますか？']],[['I’ve ___ this movie before.',['see','saw','seen'],2,'have + 過去分詞 seen で経験を表します。'],['She has lived here ___ 2020.',['for','since','at'],1,'since は起点、for は期間です。']]],
['g8','不定詞と動名詞',2,'動詞','to + 動詞の原形（不定詞）と -ing（動名詞）はどちらも「〜すること」を表すことがあります。前の動詞によって形が決まる場合があります。','want to do / enjoy doing / avoid doing',[['I want to learn English.','英語を学びたい。'],['I enjoy playing video games.','ゲームをするのが好きです。']],[['I enjoy ___ new words.',['learn','to learn','learning'],2,'enjoy の後ろは動名詞。'],['She decided ___ early.',['leave','to leave','leaving'],1,'decide の後ろは to不定詞。']]],
['g9','関係代名詞 who / which / that',2,'文の構造','名詞の後ろに説明を加えるための言葉です。who は人、which は物、that は制限用法で人・物のどちらにも使えます。','名詞 + who / which / that + 説明',[['I met someone who speaks Japanese.','日本語を話す人に会った。'],['This is the app that I use every day.','これは毎日使っているアプリです。']],[['The person ___ called me is my friend.',['who','where','what'],0,'先行詞が人で、関係詞が節の主語なので who が使えます。'],['I bought a book ___ explains grammar.',['who','which','where'],1,'先行詞が物なので which（または that）。']]],
['g10','受動態',2,'文の構造','動作を受ける側を主語にします。誰が行ったかを示すときは by を使います。動作主が不明・重要でない場合は省略できます。','be動詞 + 過去分詞 (+ by ...)',[['The file was created yesterday.','そのファイルは昨日作成されました。'],['English is spoken in many countries.','英語は多くの国で話されています。']],[['The system was ___ last month.',['update','updated','updating'],1,'受動態は be + 過去分詞。'],['These tickets ___ sold online.',['is','are','be'],1,'複数主語 tickets に対応する be動詞は are。']]],
['g11','仮定法過去',3,'条件・仮定','現在の事実とは異なる仮定や、実現しにくい状況を表します。if節は過去形、主節は would / could + 原形が基本です。','If + 主語 + 過去形, 主語 + would + 原形',[['If I had more time, I would travel more.','もっと時間があれば、もっと旅行するのに。'],['If I were you, I would ask for help.','私があなたなら、助けを求めるよ。']],[['If I ___ more money, I would buy a new PC.（今は足りない）',['have','had','will have'],1,'現在の事実と異なる仮定なので if節に過去形。'],['If I knew the answer, I ___ tell you.',['will','would','did'],1,'仮定法の主節は would + 原形。']]],
['g12','間接疑問文',3,'文の構造','Do you know ...? や Could you tell me ...? などの中に疑問文の内容を入れるとき、疑問詞の後ろは普通の文と同じ語順です。','疑問詞 + 主語 + 動詞',[['Do you know where the station is?','駅がどこにあるか知っていますか？'],['Could you tell me how this works?','これがどう動くのか教えてもらえますか？']],[['Do you know where ___?',['is he','he is','does he'],1,'間接疑問文は主語 + 動詞の順。'],['Could you tell me what ___?',['does this mean','this means','means this'],1,'疑問詞 what の後ろは this means。']]]
].map(r=>({id:r[0],title:r[1],level:r[2],category:r[3],explanation:r[4],pattern:r[5],examples:r[6],questions:r[7]}));
