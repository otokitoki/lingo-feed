(() => {
'use strict';
const $ = (q, root=document) => root.querySelector(q);
const $$ = (q, root=document) => [...root.querySelectorAll(q)];
const storageKey='lingofeed-v1';
const defaults={saved:[],words:[],likes:[],days:{},quiz:{total:0,correct:0},theme:'light'};
let stored={};
try{stored=JSON.parse(localStorage.getItem(storageKey)||'{}')||{}}catch(e){}
let state={...defaults,...stored,quiz:{...defaults.quiz,...stored.quiz}};
const topics=Object.entries(TOPICS);
const labels=['初級','中級','上級'];
const headings={
feed:['YOUR DAILY ENGLISH','For you','いつものスクロールを、英語の時間に。'],
explore:['DISCOVER','Explore','気になる言葉やテーマを見つけよう。'],
saved:['YOUR COLLECTION','Saved','気に入った投稿とフレーズをもう一度。'],
review:['QUICK PRACTICE','Review','覚えた表現を、1問ずつ確かめよう。'],
progress:['YOUR JOURNEY','Progress','小さな積み重ねが、英語力になる。']
};
let view='feed',topic='all',level='all',query='',savedTab='posts',limit=8,order=[...POSTS],opened=new Set(),quiz=null,toastTimer;
// Rotate a curated, finite set each day, so regular visits start with different posts.
const dayOffset=Math.floor(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/86400000)%POSTS.length;
order=[...POSTS.slice(dayOffset),...POSTS.slice(0,dayOffset)];
const esc=(v)=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=(offset=0)=>{let d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const reads=()=>state.days[today()]||[];
const allRead=()=>new Set(Object.values(state.days).flat()).size;
const streak=()=>{let n=0,i=reads().length?0:1;while((state.days[today(-i)]||[]).length){n++;i++}return n};
const total=()=>Object.values(state.days).reduce((n,a)=>n+a.length,0);
const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(state))}catch(e){toast('ブラウザの設定により、学習記録を保存できません')}};
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2200)}
function shuffle(arr){let a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const dailyPost=POSTS[(Math.floor(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/86400000)%POSTS.length+POSTS.length)%POSTS.length];
function updateStats(){
 let n=reads().length;
 $('#goalCount').textContent=n;
 $('#goalPercent').textContent=Math.min(100,Math.round(n/5*100))+'%';
 $('#goalBar').style.width=Math.min(100,n/5*100)+'%';
 $('#streakCount').textContent=streak();
 $('#wordCount').textContent=state.words.length;
 $('#saveCount').textContent=state.saved.length;$('#saveCount').hidden=!state.saved.length;
 $('#dailyWordSave').textContent=state.words.includes(dailyPost.id)?'✓ 保存済み':'＋ フレーズを保存';
 const mobile=$('#mobileGoal');if(mobile)mobile.innerHTML=goalMini();
}
function goalMini(){let n=reads().length;return '<span>今日の目標</span><div class="mini-track"><span style="width:'+Math.min(100,n/5*100)+'%"></span></div><strong>'+n+' / 5</strong>';}
function applyTheme(){document.documentElement.dataset.theme=state.theme;document.querySelector('meta[name="theme-color"]').content=state.theme==='dark'?'#141d19':'#f5f6f1';$('#themeBtn').innerHTML='<span class="nav-icon">'+(state.theme==='dark'?'☀':'☾')+'</span><span>'+(state.theme==='dark'?'ライトモード':'ダークモード')+'</span>';$('#mobileTheme').textContent=state.theme==='dark'?'☀':'☾';}
function changeTheme(){state.theme=state.theme==='dark'?'light':'dark';save();applyTheme();}
function toggle(arr,id){const i=arr.indexOf(id);if(i>=0){arr.splice(i,1);return false}arr.push(id);return true}
function markRead(id){let a=state.days[today()]||(state.days[today()]=[]);if(a.includes(id)){a.splice(a.indexOf(id),1);return false}a.push(id);return true}
function highlight(text,phrase){const index=text.toLowerCase().indexOf(phrase.toLowerCase());return index<0?esc(text):esc(text.slice(0,index))+'<span class="phrase-highlight">'+esc(text.slice(index,index+phrase.length))+'</span>'+esc(text.slice(index+phrase.length))}
function postHTML(p){
 const t=TOPICS[p.topic],isOpen=opened.has(p.id),saved=state.saved.includes(p.id),word=state.words.includes(p.id),like=state.likes.includes(p.id),read=reads().includes(p.id);
 return '<article class="post" data-id="'+p.id+'"><div class="post-header"><div class="avatar" style="background:'+t.color+'">'+t.initial+'</div><div class="author"><strong>'+esc(t.name)+'</strong><small>@'+t.handle+' · 学習用投稿</small></div><span class="post-tag">'+t.label+'</span></div>'+
 '<p class="post-text" lang="en">'+highlight(p.en,p.phrase)+'</p><p class="post-meta"><span class="level-dot l'+p.level+'"></span>'+labels[p.level-1]+'・'+Math.max(5,Math.ceil(p.en.split(/\s+/).length/3))+'秒目安</p>'+
 '<button class="translation-toggle" data-action="translate" aria-expanded="'+isOpen+'"><span>文</span> '+(isOpen?'翻訳を隠す':'日本語訳を見る')+' <span aria-hidden="true">'+(isOpen?'⌃':'⌄')+'</span></button>'+
 (isOpen?'<div class="translation"><p>'+esc(p.ja)+'</p><div class="phrase"><div><strong lang="en">'+esc(p.phrase)+'</strong><small>'+esc(p.meaning)+'</small></div><button class="text-button" data-action="word">'+(word?'✓ 保存済み':'＋ 保存')+'</button></div><p class="note">'+esc(p.note)+'</p></div>':'')+
 '<div class="post-actions"><button class="action like '+(like?'selected':'')+'" data-action="like" aria-pressed="'+like+'" aria-label="いいね"><span class="sym">'+(like?'♥':'♡')+'</span><span>いいね</span></button><button class="action" data-action="speak" aria-label="英文を読み上げる"><span class="sym">♪</span><span>聞く</span></button><button class="action '+(saved?'selected':'')+'" data-action="save" aria-pressed="'+saved+'" aria-label="投稿を保存"><span class="sym">'+(saved?'▣':'⌑')+'</span><span>'+(saved?'保存済み':'保存')+'</span></button><button class="action read '+(read?'selected':'')+'" data-action="read" aria-pressed="'+read+'"><span class="sym">'+(read?'✓':'○')+'</span><span>'+(read?'読んだ':'読んだ！')+'</span></button></div></article>'
}
function topicHTML(){return '<button class="topic '+(topic==='all'?'active':'')+'" data-topic="all" aria-pressed="'+(topic==='all')+'">すべて</button>'+topics.map(([k,t])=>'<button class="topic '+(topic===k?'active':'')+'" data-topic="'+k+'" aria-pressed="'+(topic===k)+'">'+t.label+'</button>').join('')}
function resultList(list){if(!list.length)return '<div class="empty"><h2>投稿が見つかりません</h2><p>別のキーワードや難易度を試してみてください。</p><button class="primary" data-reset>条件をリセット</button></div>';return list.slice(0,limit).map(postHTML).join('')+(list.length>limit?'<div class="end-card"><p>まだ学べるフレーズがあります。</p><button class="primary" data-more>さらに投稿を見る</button></div>':'<div class="end-card"><h2>ひとやすみ。</h2><p>すべて表示しました。別のテーマも見てみよう。</p></div>')}
function filtered(){return order.filter(p=>(topic==='all'||p.topic===topic)&&(level==='all'||String(p.level)===level)&&(!query||[p.en,p.ja,p.phrase,p.meaning,TOPICS[p.topic].label].some(s=>s.toLowerCase().includes(query.toLowerCase()))))}
function feedHTML(){return '<div id="mobileGoal" class="mobile-goal">'+goalMini()+'</div>'+resultList(filtered())}
function savedHTML(){
 let posts=POSTS.filter(p=>state.saved.includes(p.id)),words=POSTS.filter(p=>state.words.includes(p.id));
 const tabs='<div class="section-tabs"><button class="topic '+(savedTab==='posts'?'active':'')+'" data-savedtab="posts">投稿 '+posts.length+'</button><button class="topic '+(savedTab==='words'?'active':'')+'" data-savedtab="words">フレーズ '+words.length+'</button></div>';
 if(savedTab==='posts')return tabs+(posts.length?posts.map(postHTML).join(''):'<div class="empty"><h2>まだ保存した投稿はありません</h2><p>フィードの「保存」でいつでも見返せます。</p><button class="primary" data-view="feed">フィードを見る</button></div>');
 return tabs+(words.length?words.map(p=>'<div class="word-row" data-id="'+p.id+'"><div><strong lang="en">'+esc(p.phrase)+'</strong><small>'+esc(p.meaning)+'</small><small>'+esc(p.note)+'</small></div><div class="word-tools"><button class="action" data-action="speakphrase" aria-label="フレーズを読み上げ">♪</button><button class="action selected" data-action="word" aria-label="フレーズの保存解除">✓ 解除</button></div></div>').join(''):'<div class="empty"><h2>まだフレーズがありません</h2><p>投稿の日本語訳を開いて、表現を保存しよう。</p><button class="primary" data-view="feed">フィードを見る</button></div>');
}
function nextQuiz(){
 const pool=POSTS.filter(p=>state.words.includes(p.id));const candidates=(pool.length?pool:POSTS).filter(p=>!quiz||p.id!==quiz.post.id);
 const p=shuffle(candidates.length?candidates:pool.length?pool:POSTS)[0];
 quiz={post:p,options:shuffle([p.meaning,...p.wrong]),answer:null};
}
function reviewHTML(){
 if(!quiz)nextQuiz();const p=quiz.post,answered=quiz.answer!==null;
 return '<div class="quiz-card"><span class="mini-label">'+(state.words.length?'YOUR SAVED PHRASES':'QUICK QUIZ')+'</span><h2>この表現の意味は？</h2><p class="post-text" lang="en">'+esc(p.phrase)+'</p><p>'+esc(p.en)+'</p><div class="quiz-options">'+quiz.options.map((o,i)=>'<button class="quiz-option '+(answered&&o===p.meaning?'correct':'')+' '+(answered&&quiz.answer===i&&o!==p.meaning?'wrong':'')+'" data-quiz="'+i+'" '+(answered?'disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'+
 (answered?'<div class="quiz-feedback"><strong>'+(quiz.options[quiz.answer]===p.meaning?'正解！':'覚えておこう！')+'</strong><br>'+esc(p.meaning)+'<br>'+esc(p.note)+'</div><button class="primary" data-nextquiz>次の問題 →</button>':'<p>意味を選んでみよう。</p>')+'</div><div class="panel" style="margin-top:12px"><h2>クイズの記録</h2><p>正解 '+state.quiz.correct+' / '+state.quiz.total+' 問'+(state.quiz.total?' · 正答率 '+Math.round(state.quiz.correct/state.quiz.total*100)+'%':'')+'</p></div>';
}
function progressHTML(){
 const max=Math.max(5,...Array.from({length:7},(_,i)=>(state.days[today(i-6)]||[]).length));
 const week=Array.from({length:7},(_,i)=>{let n=(state.days[today(i-6)]||[]).length;let d=new Date();d.setDate(d.getDate()+i-6);return '<div class="day"><strong>'+n+'</strong><div class="bar-slot"><div class="bar" style="--h:'+Math.max(5,n/max*70)+'px"></div></div><span>'+['日','月','火','水','木','金','土'][d.getDay()]+'</span><span>'+d.getDate()+'</span></div>'}).join('');
 return '<div class="stat-grid"><div class="stat"><small>今日読んだ投稿</small><strong>'+reads().length+' / 5</strong></div><div class="stat"><small>連続学習日数</small><strong>'+streak()+' 日</strong></div><div class="stat"><small>累計読了回数</small><strong>'+total()+'</strong></div><div class="stat"><small>保存フレーズ</small><strong>'+state.words.length+'</strong></div></div><div class="panel"><h2 class="section-title">過去7日間</h2><p>「読んだ！」にした投稿の数</p><div class="week">'+week+'</div><p>これまでに触れた異なる投稿： '+allRead()+' 件</p></div><div class="panel" style="margin-top:12px"><h2>続けるコツ</h2><p>毎日5分でも、1つの表現を覚えるだけでも十分。自分のペースで英語に触れよう。</p></div>';
}
function render(keepInput=false){
 const h=headings[view];$('#eyebrow').textContent=h[0];$('#pageTitle').innerHTML=h[1]+'<span class="dot">.</span>';$('#pageDesc').textContent=h[2];
 $$('#main .page-head #refreshBtn').forEach(b=>b.hidden=view!=='feed'&&view!=='explore');
 $$('.navigation [data-view],.mobile-nav [data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);if(b.dataset.view===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 $('#feedControls').hidden=!(view==='feed'||view==='explore');$('#topicStrip').innerHTML=topicHTML();$('#feedLabel').textContent=view==='explore'?'検索・絞り込み':'あなたへのおすすめ';
 $('#levelSelect').value=level;
 const content=$('#content');
 if(view==='feed')content.innerHTML=feedHTML();
 else if(view==='explore'){
  if(!keepInput||!$('#searchInput'))content.innerHTML='<input type="search" class="searchbar" id="searchInput" placeholder="英語・日本語で検索…" aria-label="投稿を検索" value="'+esc(query)+'"><div id="searchResults"></div>';
  $('#searchResults').innerHTML=resultList(filtered());
 }else if(view==='saved')content.innerHTML=savedHTML();
 else if(view==='review')content.innerHTML=reviewHTML();
 else content.innerHTML=progressHTML();
 updateStats();
}
function navigate(v,fromHash=false){if(!headings[v])v='feed';view=v;query='';limit=8;if(!fromHash&&location.hash!=='#'+v)history.pushState(null,'','#'+v);render();window.scrollTo({top:0,behavior:'instant'});}
function refreshPost(p){let card=$('.post[data-id="'+p.id+'"]');if(card){card.outerHTML=postHTML(p)}else render(view==='explore');updateStats()}
function speak(text){if(!('speechSynthesis'in window)){toast('このブラウザは読み上げに対応していません');return}try{window.speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=.9;let voices=window.speechSynthesis.getVoices();let voice=voices.find(v=>v.lang==='en-US')||voices.find(v=>v.lang.startsWith('en'));if(voice)u.voice=voice;u.onerror=(e)=>{if(e.error!=='interrupted'&&e.error!=='canceled')toast('読み上げが利用できません')};window.speechSynthesis.speak(u);toast('英文を読み上げます')}catch(e){toast('読み上げが利用できません')}}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button,a.brand');if(!btn)return;
 if(btn.matches('a.brand')){e.preventDefault();navigate('feed');return}
 if(btn.dataset.view){navigate(btn.dataset.view);return}
 if(btn.dataset.topic){topic=btn.dataset.topic;limit=8;if(view!=='feed'&&view!=='explore')navigate('feed');else render(view==='explore');return}
 if(btn.dataset.savedtab){savedTab=btn.dataset.savedtab;render();return}
 if(btn.hasAttribute('data-more')){const old=limit;limit+=8;render(view==='explore');const items=$$('.post');if(items[old])items[old].scrollIntoView({block:'start'});return}
 if(btn.hasAttribute('data-reset')){topic='all';level='all';query='';limit=8;render();return}
 if(btn.hasAttribute('data-nextquiz')){nextQuiz();render();return}
 if(btn.dataset.quiz!==undefined&&quiz&&quiz.answer===null){quiz.answer=Number(btn.dataset.quiz);state.quiz.total++;if(quiz.options[quiz.answer]===quiz.post.meaning)state.quiz.correct++;save();render();return}
 if(btn.id==='themeBtn'||btn.id==='mobileTheme'){changeTheme();return}
 if(btn.id==='refreshBtn'){order=shuffle(order);limit=8;render(view==='explore');toast('投稿をシャッフルしました');return}
 if(btn.id==='dailyWordSave'){let a=toggle(state.words,dailyPost.id);save();updateStats();if(view==='saved'||view==='review')render();toast(a?'フレーズを保存しました':'保存を解除しました');return}
 const act=btn.dataset.action,p=POSTS.find(x=>x.id===btn.closest('[data-id]')?.dataset.id);if(!act||!p)return;
 if(act==='speak'||act==='speakphrase'){speak(act==='speak'?p.en:p.phrase);return}
 if(act==='translate'){opened.has(p.id)?opened.delete(p.id):opened.add(p.id);refreshPost(p);return}
 if(act==='like'){toggle(state.likes,p.id)}
 if(act==='save'){const a=toggle(state.saved,p.id);toast(a?'投稿を保存しました':'保存を解除しました')}
 if(act==='word'){const a=toggle(state.words,p.id);toast(a?'フレーズを保存しました':'保存を解除しました')}
 if(act==='read'){const a=markRead(p.id);if(a&&reads().length===5)toast('今日の目標達成！おつかれさま 🎉');else if(a)toast('今日の進捗 '+reads().length+' / 5')}
 save();
 if(view==='saved'&&(act==='save'||act==='word'))render();else refreshPost(p);
});
$('#levelSelect').addEventListener('change',e=>{level=e.target.value;limit=8;render(view==='explore')});
document.addEventListener('input',e=>{if(e.target.id==='searchInput'){query=e.target.value;limit=8;render(true)}});
window.addEventListener('popstate',()=>navigate(location.hash.slice(1),true));
$('#dailyWord').textContent=dailyPost.phrase;$('#dailyMeaning').textContent=dailyPost.meaning;
$('#sideTopics').innerHTML=topics.map(([k,t])=>'<button class="side-topic" data-topic="'+k+'"><span class="topic-icon" style="background:'+t.color+'">'+t.icon+'</span><span><strong>'+t.label+'</strong><small>'+t.en+'</small></span><span class="arrow">›</span></button>').join('');
applyTheme();navigate(location.hash.slice(1),true);
})();
