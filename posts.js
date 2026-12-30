// Learning material written for Lingo Feed. Fictional voices; not scraped social posts.
const TOPICS = {
  daily: {label:'日常',en:'Everyday',icon:'☕',color:'#e0d9fa',name:'Everyday English',initial:'E',handle:'daily'},
  tech: {label:'IT・仕事',en:'Tech & Work',icon:'⌘',color:'#cce8e0',name:'Dev Notes',initial:'D',handle:'devnotes'},
  gaming: {label:'ゲーム',en:'Gaming',icon:'✦',color:'#e3edaa',name:'GG English',initial:'G',handle:'ggenglish'},
  travel:{label:'旅行',en:'Travel',icon:'↗',color:'#f5d4bd',name:'On the Road',initial:'R',handle:'ontheroad'},
  social:{label:'人間関係',en:'Social',icon:'♡',color:'#f0d1da',name:'Little Conversations',initial:'L',handle:'littlechat'},
  culture:{label:'ライフスタイル',en:'Lifestyle',icon:'◒',color:'#cee0f6',name:'Slow Days',initial:'S',handle:'slowdays'}
};
// Format: category, level, English, Japanese, key expression, meaning, usage, wrong choices.
const RAW_POSTS = [
['daily',1,"I was going to get up early, but my bed had other plans. Five more minutes turned into an hour.","早起きするつもりだったけど、ベッドが離してくれなかった。あと5分のつもりが1時間になった。","was going to","〜するつもりだった","予定していたけれど実現しなかったことを話すときにも便利。","〜し終えた","〜する必要がある"],
['gaming',2,"We were down 3–10, but somehow we pulled it off. Never give up until the last round.","3対10で負けていたけど、なんとか逆転できた。最後のラウンドまで諦めないで。","pull it off","難しいことをやり遂げる","不利な状況で成功したときに使える自然な表現。","途中でやめる","装備を外す"],
['tech',2,"It works on my machine. That's not a solution, but I've definitely said it more than once.","自分の環境では動くんだよね。解決策にはならないけど、何度も言ったことはある。","more than once","一度ならず、何度も","経験が複数回あることを強調できる表現。","ちょうど一度","今すぐ"],
['travel',1,"I'm looking for somewhere to eat around here. Do you have any recommendations?","この辺りでご飯を食べる場所を探しています。おすすめはありますか？","around here","この辺りで","道案内や現地でおすすめを聞くときに便利。","ずっと遠くで","明日までに"],
['social',2,"Don't take it personally. They probably just had a rough day.","自分のせいだと思わないで。相手はたぶん大変な一日だっただけだよ。","take it personally","個人的な非難だと受け取る","相手の態度を必要以上に気にしないよう励ます言葉。","個人的に持ち帰る","直接会いに行く"],
['culture',1,"Nothing beats a good cup of coffee on a quiet morning.","静かな朝に飲むおいしいコーヒーは最高だ。","nothing beats","〜に勝るものはない","自分にとって最高のものを言うときに使える。","何も残っていない","〜は役に立たない"],
['daily',1,"I'll grab something to eat on my way home. Want me to get you anything?","帰り道で何か食べるものを買っていくよ。何かいる？","on my way home","家に帰る途中で","on my way to work なら「仕事に行く途中」。","家に着いた後で","家に忘れて"],
['tech',2,"Can we push the meeting back by thirty minutes? I'm still working through a few bugs.","会議を30分遅らせてもいいですか？まだいくつかのバグに対応していて。","push back","（予定を）後ろにずらす","会議や締切を延期するとき。push back by 30 minutes のように使う。","予定を早める","資料を提出する"],
['gaming',1,"Nice try! We can still win the next one. Let's reset and focus.","ナイストライ！次はまだ勝てるよ。気持ちを切り替えて集中しよう。","nice try","惜しかったね、よくやった","挑戦した相手を励ます言葉。文脈によって皮肉にもなる。","絶対に勝てる","もう帰ろう"],
['travel',1,"Excuse me, is this seat taken? I think I might be in the wrong carriage.","すみません、この席は空いていますか？車両を間違えたかもしれません。","is this seat taken?","この席は空いていますか？","公共の場で座ってよいか確認する定番表現。","この席はいくらですか？","ここで降りられますか？"],
['social',1,"No worries at all. Take your time — there's no rush.","全然気にしないで。ゆっくりでいいよ、急がなくていいから。","take your time","ゆっくりでいいよ","相手に急がなくていいと伝える優しい表現。","時間を測る","すぐに終わらせる"],
['culture',2,"I used to feel guilty about doing nothing on weekends. Now I call it recharging.","以前は休日に何もしないと罪悪感があった。今は充電時間だと思っている。","used to","以前は〜していた","現在は違う過去の習慣を表す。be used to とは別の表現。","〜することに慣れている","これから〜する"],
['tech',3,"Before we jump to conclusions, let's reproduce the issue in a clean environment and narrow down the cause.","結論を急ぐ前に、クリーンな環境で問題を再現して原因を絞り込みましょう。","narrow down","絞り込む","候補や原因を少なくして特定する場面で使える。","拡大する","偶然発見する"],
['daily',2,"I keep putting off doing the laundry. At this point, the chair is basically my wardrobe.","洗濯をずっと先延ばしにしている。もはや椅子がクローゼットみたいになってる。","put off","先延ばしにする","put off doing の形で使う。","洗濯物を干す","すぐに始める"],
['gaming',2,"I'm not tilted. I'm just emotionally invested in the outcome of this match. Okay, maybe a little tilted.","イライラしてない。ただこの試合の結果に気持ちが入ってるだけ。まあ、少しはイライラしてるかも。","tilted","動揺・イライラしている","ゲームで冷静さを失った状態を表すカジュアルな表現。","勝利に確信がある","回線が切れている"],
['travel',2,"The hotel was fully booked, so we ended up staying in a tiny guesthouse. Best decision ever.","ホテルが満室だったので、結局小さなゲストハウスに泊まった。最高の選択だった。","end up","結局〜することになる","予定とは異なる結果についても自然に使える。","出発を遅らせる","予約を取り消す"],
['social',2,"I've been meaning to text you. How have you been lately?","ずっと連絡しようと思ってたんだ。最近どう？","I've been meaning to","ずっと〜しようと思っていた","なかなか実行できなかったことを切り出すとき。","〜するのを忘れた","〜を禁止されていた"],
['culture',2,"I'm trying to cut down on screen time, so I leave my phone in another room when I read.","画面を見る時間を減らそうと思って、読書するときはスマホを別の部屋に置いてる。","cut down on","〜を減らす","時間や支出、習慣の量を減らしたいときに使う。","画面を切断する","〜を調べる"],
['tech',1,"Could you walk me through how this works? I'm new to this project.","これがどう動くのか順を追って教えてもらえますか？このプロジェクトは初めてなんです。","walk me through","順を追って説明する","仕組みや手順を教えてほしいときに便利。","一緒に散歩する","代わりに実行する"],
['gaming',1,"I'm warming up in the practice range. Give me a minute and I'll join you.","射撃場でウォームアップ中。ちょっと待って、すぐ合流するよ。","give me a minute","ちょっと待って","厳密に1分ではなく、少し時間がほしいときの表現。","1分間話して","時間を教えて"],
['daily',2,"I ran into someone I hadn't seen in years. We ended up talking for almost two hours.","何年も会っていなかった人に偶然出会った。結局2時間近く話し込んだ。","run into","偶然出会う","人にばったり会うこと。問題に遭遇する意味でも使う。","急いで追いかける","待ち合わせをする"],
['travel',2,"We're running a bit late. Could you make sure our reservation is still valid?","少し遅れています。予約がまだ有効か確認していただけますか？","run late","予定より遅れる","到着や会議に遅れそうなときに使える。","夜遅くまで走る","予定を取りやめる"],
['social',3,"I wouldn't bring it up unless you're ready to have an honest conversation about it.","正直に話し合う準備ができていないなら、その話題は出さない方がいいと思う。","bring it up","その話題を持ち出す","会話の中である話題に触れること。","物を持ち上げる","話題を終わらせる"],
['culture',1,"I'm in the mood for something sweet. Maybe I'll get a slice of cake.","甘いものが食べたい気分。ケーキを一切れ買おうかな。","in the mood for","〜したい気分","食べ物や活動に対する今の気分を表す。","〜に飽きている","〜を作る予定"],
['tech',3,"We should document the trade-offs now so the next person understands why we chose this approach.","次の担当者がなぜこの方法を選んだのか理解できるよう、今のうちにトレードオフを記録しよう。","trade-off","何かを得る代わりに失うもの","性能とコストなど、両立が難しい条件の関係を説明する。","処理時間","一時的な障害"],
['gaming',3,"We got caught off guard because we rotated too early. Next time, let's wait for more information.","早くローテートしすぎて不意を突かれた。次はもっと情報が集まるまで待とう。","caught off guard","不意を突かれる","予想していなかった状況に対応できなかったとき。","守りを固める","相手を追い詰める"],
['travel',1,"Could I get the bill, please? And could we split it between two people?","お会計をお願いします。2人で分けて支払えますか？","split the bill","会計を割り勘する","実際の会話では split it の it が bill を指すことも。","予約を2人分取る","現金だけで支払う"],
['social',2,"I'm glad you brought that up. I've actually been thinking the same thing.","その話を出してくれてよかった。実は私も同じことを考えていたんだ。","I'm glad","〜でうれしい","後ろに人や出来事を続けて、気持ちを伝える。","〜で困っている","〜を疑っている"],
['daily',1,"I forgot to charge my phone last night. It's at two percent and I'm not even at work yet.","昨夜スマホを充電するのを忘れた。まだ会社にも着いてないのに残り2%。","not even","〜すらない","予想よりも状況が進んでいないことを強調する。","ちょうど今","必ず"],
['culture',3,"A little progress is still progress. Consistency matters more than perfection.","わずかな前進でも前進には変わりない。完璧さより続けることの方が大切だ。","consistency","一貫性、継続性","習慣や仕事の質を安定して続けることを指す。","競争心","集中力"],
['tech',2,"I'll look into the logs and get back to you once I've figured out what happened.","ログを調べて、何が起きたのか分かったら連絡します。","get back to you","後で返事・連絡をする","その場では回答できないときのビジネス表現。","あなたの元へ戻る","作業をやり直す"],
['gaming',2,"That was close! I thought we had it in the bag, but they nearly came back.","危なかった！勝ちは決まったと思ったけど、相手はもう少しで逆転だった。","in the bag","成功や勝利がほぼ確実","口語で「間違いない」と言うときの慣用表現。","バッグにしまった","勝負を諦めた"],
['travel',3,"We decided to play it by ear instead of planning every minute of the trip.","旅行の一分一秒まで計画するのではなく、その場の状況に合わせて動くことにした。","play it by ear","その場の状況に合わせて対応する","あらかじめ決めすぎず、成り行きに任せる表現。","音楽を聴く","予定を厳守する"],
['social',1,"Thanks for checking in. I'm doing much better today.","気にかけてくれてありがとう。今日はだいぶ元気だよ。","check in","様子を確認する","ここでは近況や体調について声をかける意味。","ホテルに宿泊する","予定を変更する"],
['culture',2,"I finally got around to reading that book everyone was talking about. Now I see why they loved it.","みんなが話していたあの本をようやく読んだ。好きだった理由が今ならわかる。","get around to","ようやく時間を作って〜する","先延ばしにしていた用事をついに行うとき。","本を探し回る","〜することを避ける"],
['daily',3,"I can't quite put my finger on what's bothering me, but something feels off.","何が気になっているのかうまく言えないけど、何か違和感がある。","put my finger on","（原因などを）はっきり特定する","否定形で「何かは分からない」という使い方が自然。","指で触れる","問題を隠す"]
];
const POSTS=RAW_POSTS.map((r,i)=>({id:'p'+(i+1),topic:r[0],level:r[1],en:r[2],ja:r[3],phrase:r[4],meaning:r[5],note:r[6],wrong:[r[7],r[8]]}));
