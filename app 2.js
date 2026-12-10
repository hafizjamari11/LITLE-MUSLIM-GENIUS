/* =========================================================
   LITTLE MUSLIM GENIUS – ENJIN PERMAINAN & ANTARA MUKA
   ========================================================= */
{
const $=s=>document.querySelector(s);
const app=$('#app'), topEl=$('#top'), modal=$('#modal');

/* ---------- Ikon & definisi SVG ---------- */
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="gStar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff09a"/><stop offset=".55" stop-color="#ffc83d"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>
<linearGradient id="gOff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f0ff"/><stop offset="1" stop-color="#cfc6ee"/></linearGradient>
<radialGradient id="gCoin" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff6c2"/><stop offset=".5" stop-color="#ffc83d"/><stop offset="1" stop-color="#d98a06"/></radialGradient>
<linearGradient id="gShine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="gGem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3b2ff"/><stop offset="1" stop-color="#6c4df5"/></linearGradient></defs></svg>`);
const STARP='M12 2.6l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.1l-5.7 3.1 1.2-6.4L2.8 9.3l6.4-.8z';
const I={
 star:`<svg class="ico" viewBox="0 0 24 24"><path d="${STARP}" fill="url(#gStar)" stroke="#e48a00" stroke-width=".8" stroke-linejoin="round"/></svg>`,
 coin:`<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="url(#gCoin)" stroke="#c97c12"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#fff" stroke-opacity=".6"/><path d="M12 8.5l1 2.2 2.4.3-1.8 1.6.5 2.4-2.1-1.2-2.1 1.2.5-2.4-1.8-1.6 2.4-.3z" fill="#fff" opacity=".85"/></svg>`,
 gem:`<svg class="ico" viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" fill="url(#gGem)"/><path d="M2 9h20M8 3l4 18 4-18" stroke="#fff" stroke-opacity=".5" fill="none"/></svg>`,
 music:`<svg class="ico" viewBox="0 0 24 24" fill="#6c4df5"><path d="M9 17.5a3 3 0 1 1-2-2.8V5l12-2.5v12a3 3 0 1 1-2-2.8V6.4L9 8.1z"/></svg>`,
 spk:`<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
 home:`<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>`,
 back:`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>`,
 close:`<svg class="ico" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
 lock:`<svg class="ico" viewBox="0 0 24 24" fill="#fff"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#fff" stroke-width="2.5" fill="none"/></svg>`,
 play:`<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10-6.5a1 1 0 0 0 0-1.8l-10-6.5A1 1 0 0 0 8 5.5z"/></svg>`,
 stop:`<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
 book:`<svg viewBox="0 0 64 64" width="52" height="52"><path d="M8 46 32 56 56 46 52 42 32 50 12 42z" fill="#8a5a2b"/><path d="M10 14c8-2 16 0 22 6v28c-6-6-14-8-22-6z" fill="#fff"/><path d="M54 14c-8-2-16 0-22 6v28c6-6 14-8 22-6z" fill="#fff8e1"/><path d="M15 22h12M15 28h12M15 34h10M37 22h12M37 28h12M37 34h10" stroke="#14937e" stroke-width="2" stroke-linecap="round"/></svg>`,
 chart:`<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="12" width="4" height="9" rx="1.5"/><rect x="10" y="7" width="4" height="14" rx="1.5"/><rect x="17" y="3" width="4" height="18" rx="1.5"/></svg>`,
 trophy:`<svg class="ico" viewBox="0 0 24 24"><path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="url(#gStar)"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4" stroke="#f59e0b" stroke-width="2" fill="none"/><path d="M10 13h4v4h-4zM7 19h10v2H7z" fill="#f59e0b"/></svg>`
};
const starSvg=(on,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24"><path d="${STARP}" fill="url(#${on?'gStar':'gOff'})" stroke="${on?'#e48a00':'#bdb3e0'}" stroke-width=".8" stroke-linejoin="round"/>${on?'<ellipse cx="9.5" cy="9" rx="2.4" ry="1.3" fill="#fff" opacity=".7" transform="rotate(-30 9.5 9)"/>':''}</svg>`;
const stars=(n,max=3)=>`<span class="stars">${Array.from({length:max},(_,i)=>starSvg(i<n)).join('')}</span>`;

/* ---------- Watak ---------- */
const CH=[{id:'adam',nm:'Adam',g:'b',skin:'#ffd9b8',wear:'#7cc6ff',top:'#ffffff',price:0},{id:'aisyah',nm:'Aisyah',g:'g',skin:'#ffd9b8',wear:'#ffb3d1',top:'#ff86b5',price:0},
 {id:'umar',nm:'Umar',g:'b',skin:'#f1c19a',wear:'#7ee0b0',top:'#2f6f5e',price:120},{id:'hana',nm:'Hana',g:'g',skin:'#f6cfae',wear:'#d6c8ff',top:'#8f6bff',price:120},
 {id:'ilyas',nm:'Ilyas',g:'b',skin:'#e8b48f',wear:'#ffb27a',top:'#5a4bd1',price:220},{id:'zara',nm:'Zara',g:'g',skin:'#e8b48f',wear:'#ffe08a',top:'#2fb7c4',price:220},
 {id:'yusuf',nm:'Yusuf',g:'b',skin:'#d9a57e',wear:'#a3b5ff',top:'#1d3557',price:350},{id:'khadijah',nm:'Khadijah',g:'g',skin:'#ffe0c4',wear:'#9fe7ff',top:'#2a9d8f',price:350}];
const ch=id=>CH.find(c=>c.id===id)||CH[0];
function avatar(c,mood='happy'){
 const g=c.g==='g';
 let s=`<path d="M18 150 Q20 104 60 100 Q100 104 102 150Z" fill="${c.wear}"/><path d="M18 150 Q20 104 60 100 Q100 104 102 150Z" fill="url(#gShine)"/>`;
 if(g) s+=`<path d="M14 74 Q12 16 60 14 Q108 16 106 74 Q108 112 60 118 Q12 112 14 74Z" fill="${c.top}"/><path d="M24 104 Q60 130 96 104 L92 126 Q60 142 28 126Z" fill="${c.top}"/><ellipse cx="60" cy="66" rx="30" ry="33" fill="${c.skin}"/><path d="M14 74 Q12 16 60 14 Q108 16 106 74" fill="url(#gShine)"/>`;
 else s+=`<path d="M48 102 L60 116 L72 102" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><circle cx="26" cy="68" r="8" fill="${c.skin}"/><circle cx="94" cy="68" r="8" fill="${c.skin}"/><circle cx="60" cy="66" r="34" fill="${c.skin}"/><path d="M28 47 Q29 20 60 19 Q91 20 92 47Z" fill="${c.top}" stroke="rgba(40,30,90,.15)" stroke-width="1.5"/><rect x="26" y="41" width="68" height="9" rx="4.5" fill="${c.top}" stroke="rgba(40,30,90,.15)" stroke-width="1.5"/><path d="M28 47 Q29 20 60 19 Q91 20 92 47Z" fill="url(#gShine)"/>`;
 s+= mood==='think'?`<path d="M42 66q6-6 12 0M66 66q6-6 12 0" stroke="#2b2350" stroke-width="3.6" fill="none" stroke-linecap="round"/>`
  :`<ellipse cx="48" cy="65" rx="5.2" ry="6.8" fill="#2b2350"/><ellipse cx="72" cy="65" rx="5.2" ry="6.8" fill="#2b2350"/><circle cx="50" cy="62.2" r="2.1" fill="#fff"/><circle cx="74" cy="62.2" r="2.1" fill="#fff"/>`;
 s+=`<ellipse cx="37" cy="78" rx="6.5" ry="4" fill="#ff8fab" opacity=".55"/><ellipse cx="83" cy="78" rx="6.5" ry="4" fill="#ff8fab" opacity=".55"/>`;
 s+= mood==='wow'?`<ellipse cx="60" cy="84" rx="7" ry="8" fill="#d94d74"/><ellipse cx="60" cy="88" rx="4" ry="3" fill="#ff9db5"/><path d="M104 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM14 24l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#ffc83d"/>`
  : mood==='think'?`<path d="M52 86q8-4 16 0" stroke="#d94d74" stroke-width="3.6" fill="none" stroke-linecap="round"/>`
  :`<path d="M48 80 Q60 95 72 80 Q60 86 48 80Z" fill="#d94d74"/>`;
 return `<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(c.nm)}">${s}</svg>`;
}
const medal=(c1,c2,glyph,ar)=>`<svg viewBox="0 0 100 100"><path d="M28 2 44 40 35 44 18 8Z" fill="#ff9cc2"/><path d="M72 2 56 40 65 44 82 8Z" fill="#8fd8ff"/><circle cx="50" cy="62" r="33" fill="${c2}"/><circle cx="50" cy="62" r="26" fill="${c1}" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><ellipse cx="39" cy="50" rx="12" ry="6" fill="#fff" opacity=".55" transform="rotate(-25 39 50)"/><text x="50" y="${ar?74:71}" text-anchor="middle" font-size="${ar?24:22}" font-weight="800" fill="#fff" font-family="${ar?'Noto Naskh Arabic':'Baloo 2'},sans-serif">${glyph}</text></svg>`;

/* ---------- Simpanan ---------- */
const KEY='lmg_v1';
let DB=(()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&Array.isArray(s.profiles))return s}catch(e){}return{profiles:[],cur:null,set:{music:true,voice:true}}})();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}};
const P=()=>DB.profiles.find(p=>p.id===DB.cur);
function fix(p){p.stars=p.stars||{};p.best=p.best||{};p.st=p.st||{};p.tp=p.tp||{};MODS.forEach(m=>{p.stars[m.id]=p.stars[m.id]||Array(10).fill(0);p.best[m.id]=p.best[m.id]||Array(10).fill(0);p.st[m.id]=p.st[m.id]||{a:0,c:0,time:0,sess:0,pts:0};p.tp[m.id]=p.tp[m.id]||{}});p.badges=p.badges||[];p.owned=p.owned||['adam','aisyah'];p.log=p.log||[];return p}
DB.profiles.forEach(fix);
const totStars=p=>MODS.reduce((s,m)=>s+p.stars[m.id].reduce((a,b)=>a+b,0),0);
const lvDone=(p,m)=>p.stars[m.id].filter(x=>x>0).length;
const RANKS=[[0,'Beginner'],[15,'Explorer'],[40,'Bright Kid'],[75,'Super Star'],[110,'Little Genius']];
function rank(p){const s=totStars(p);let i=0;RANKS.forEach((r,j)=>{if(s>=r[0])i=j});const nx=RANKS[i+1];return{i,nm:RANKS[i][1],s,next:nx,prog:nx?(s-RANKS[i][0])/(nx[0]-RANKS[i][0]):1}}
const BAND=pct=>pct>=90?['Cemerlang','#22c58b']:pct>=75?['Baik','#4aa8ff']:pct>=50?['Sedang Menguasai','#f6a83b']:['Perlu Bimbingan','#ff6b8b'];
const BADGES=[...MODS.map(m=>({id:m.id,nm:m.badge,d:`Lulus ujian akhir ${m.name}`,c1:m.c1,c2:m.c2,g:m.quran?'حافظ':m.glyph,ar:m.id==='ar'||m.quran,ok:p=>p.stars[m.id][9]>0})),
 {id:'first',nm:'Bintang Pertama',d:'Dapat bintang pertama',c1:'#ffe08a',c2:'#f6b93b',g:'★',ok:p=>totStars(p)>0},
 {id:'perfect',nm:'Sempurna!',d:'100% dalam satu tahap',c1:'#ff9cc2',c2:'#ff6a9e',g:'100',ok:p=>p.log.some(l=>l.pct===100)},
 {id:'rajin',nm:'Rajin Belajar',d:'Main 10 permainan',c1:'#8fd8ff',c2:'#4aa8ff',g:'10',ok:p=>p.sessions>=10},
 {id:'p1000',nm:'1000 Mata',d:'Kumpul 1000 mata',c1:'#c3b2ff',c2:'#7d5cff',g:'1K',ok:p=>p.pts>=1000},
 {id:'genius',nm:'Little Genius',d:'Capai pangkat tertinggi',c1:'#6ff0b8',c2:'#14937e',g:'LG',ok:p=>rank(p).i===4}];

/* ---------- Bunyi: kesan, muzik, suara ---------- */
let AC=null,MG=null,musicT=null,duck=0,qariOn=false;
function ac(){try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=.9;MG.connect(AC.destination)}if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(f,d,type='sine',g=.12,when=0){const c=ac();if(!c)return;const o=c.createOscillator(),v=c.createGain(),t=c.currentTime+when;o.type=type;o.frequency.value=f;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.02);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(MG);o.start(t);o.stop(t+d+.05)}
const SFX={ok(){[784,988,1175,1568].forEach((f,i)=>tone(f,.35,'triangle',.11,i*.07))},no(){tone(330,.25,'sine',.1);tone(262,.35,'sine',.1,.14)},tap(){tone(880,.08,'sine',.05)},
 win(){[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,.4,'triangle',.1,i*.11))},coin(){tone(1319,.12,'square',.04);tone(1760,.2,'square',.04,.08)}};
const MEL=[0,2,4,7,4,2,0,-1,0,2,4,9,7,4,2,-1],SC=[392,440,523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5];
function startMusic(){if(musicT||!DB.set.music)return;let i=0;musicT=setInterval(()=>{if(duck>0||qariOn||document.hidden)return;const k=MEL[i%MEL.length];if(k>=0)tone(SC[k],1.1,'sine',.028);if(i%4===0)tone([130.81,110,87.31,98][(i/4|0)%4],1.8,'triangle',.03);i++},460)}
function stopMusic(){clearInterval(musicT);musicT=null}
let VO=[];const loadV=()=>{try{VO=speechSynthesis.getVoices()||[]}catch(e){}};loadV();try{speechSynthesis.onvoiceschanged=()=>{loadV();if(scr==='dash')render()}}catch(e){}
const VL={ms:['ms','id'],en:['en'],ar:['ar']},LANG={ms:'ms-MY',en:'en-US',ar:'ar-SA'},LNAME={ms:'Bahasa Melayu',en:'Bahasa Inggeris',ar:'Bahasa Arab'};
const vlang=v=>(v.lang||'').toLowerCase().replace('_','-');
// Suara berkualiti tinggi (Microsoft Natural/Online, Google, Apple Enhanced) diutamakan
const vscore=v=>(/natural|neural|online|premium|enhanced|siri/i.test(v.name)?4:0)+(/google/i.test(v.name)?3:0)+(/microsoft/i.test(v.name)?1:0)+(v.localService===false?1:0);
const voicesFor=l=>{const out=[];(VL[l]||[]).forEach((p,i)=>VO.filter(v=>vlang(v).startsWith(p)).sort((a,b)=>vscore(b)-vscore(a)).forEach(v=>out.push({v,alt:i>0})));return out};
const voiceFor=l=>{const pick=DB.set.vo&&DB.set.vo[l];if(pick){const v=VO.find(v=>v.name===pick);if(v)return v}const ms=voicesFor(l);return ms.length?ms[0].v:null};
let TTS=null;try{if(window.claude&&window.claude.use)window.claude.use('tts').then(t=>TTS=t).catch(()=>{})}catch(e){}
let DL=null;try{if(window.claude&&window.claude.use)window.claude.use('downloads').then(t=>DL=t).catch(()=>{})}catch(e){}
function stopSpeak(){try{speechSynthesis.cancel()}catch(e){}try{TTS&&TTS.stop()}catch(e){}duck=0}
// 'msL' = nama huruf A–Z dalam Bahasa Melayu: suara Melayu sebenar sebut huruf itu sendiri; suara Indonesia guna ejaan bunyi Malaysia (ei, bi, si…)
const realMs=()=>{const v=voiceFor('ms');return !!v&&vlang(v).startsWith('ms')};
const fixSeg=([t,l])=>l==='msL'?[realMs()?t:(LN[t]||t),'ms']:[t,l];
function speak(x){if(!DB.set.voice||!x)return;const segs=(typeof x==='string'?[[x,'ms']]:x).map(fixSeg);stopSpeak();
 if(TTS&&segs.some(s=>!voiceFor(s[1]))){duck=1;TTS.speak(segs.map(([t,l])=>({text:t,language:l==='ms'?'ms':l,rate:DB.set.rate||.9}))).catch(()=>{}).finally(()=>duck=0);return}
 try{segs.forEach(([t,l])=>{const u=new SpeechSynthesisUtterance(t);u.lang=LANG[l]||'ms-MY';const v=voiceFor(l);if(v)u.voice=v;u.rate=(DB.set.rate||.9)*(l==='ar'?.9:1);u.pitch=1.08;u.onstart=()=>duck=1;u.onend=u.onerror=()=>duck=0;speechSynthesis.speak(u)})}catch(e){}}

/* ---------- Audio qari (bukan suara komputer) ---------- */
const QARI=['https://everyayah.com/data/Alafasy_128kbps/','audio/'];
const pad=n=>String(n).padStart(3,'0');
const QA=new Audio();QA.preload='auto';let qTok=0,QP=null,REP=1,FOLLOW=false,HIDE=false,TR=false;
function playAyah(s,a,onend){stopSpeak();const tok=++qTok;let k=0;qariOn=true;
 const go=()=>{if(tok!==qTok)return;if(k>=QARI.length){qariOn=false;qFail(s);return}QA.src=QARI[k++]+pad(s)+pad(a)+'.mp3';const pr=QA.play();if(pr)pr.catch(()=>{})};
 QA.onerror=go;QA.onended=()=>{if(tok!==qTok)return;qariOn=false;onend&&onend()};go()}
function qStop(){qTok++;QP=null;try{QA.pause()}catch(e){}qariOn=false;document.querySelectorAll('.ay.now,.basm.now').forEach(e=>e.classList.remove('now'));const b=$('#qplay');if(b)b.innerHTML=I.play+' Dengar semua';const st=$('#qstat');if(st)st.textContent=''}
function qFail(s){qStop();const n=$('#qnote');const html=`Audio bacaan qari tidak dapat dimainkan di paparan ini. Apabila aplikasi diterbitkan di laman web sendiri (lihat panduan), bacaan Sheikh Mishary Alafasy akan dimainkan terus. Buat masa ini, dengar di <a href="https://quran.com/${s}" target="_blank" rel="noopener">quran.com/${s}</a>.`;
 if(n){n.innerHTML=html;n.hidden=false}else toast('Audio qari tiada di sini',true)}
function qPlayList(list){qStop();QP={list,pos:0,rep:REP};const b=$('#qplay');if(b)b.innerHTML=I.stop+' Henti';qStep()}
function qStep(){if(!QP)return;const tok=qTok;if(QP.pos>=QP.list.length){qStop();return}const [s,a,basm]=QP.list[QP.pos];
 document.querySelectorAll('.ay.now,.basm.now').forEach(e=>e.classList.remove('now'));const el=document.getElementById(basm?`b-${s}`:`ay-${s}-${a}`);if(el){el.classList.add('now');el.scrollIntoView({block:'center',behavior:'smooth'})}
 const st=$('#qstat');if(st)st.textContent='Dengar dengan teliti…';
 playAyah(s,a,()=>{if(tok!==qTok||!QP)return;QP.rep--;const gap=FOLLOW&&!basm?Math.min(9000,(QA.duration||4)*1000+900):500;if(FOLLOW&&!basm&&st)st.textContent='Giliran kamu! Ikut baca ayat ini…';
  if(QP.rep<=0){QP.pos++;QP.rep=REP}setTimeout(()=>{if(tok===qTok)qStep()},gap)})}
function surahHTML(ix){const s=QURAN[ix];return `<section class="mushaf glass rise"><div class="title"><div class="qr" style="font-size:clamp(34px,6vw,48px);line-height:1.5;color:#147a63">سُورَةُ ${esc(s.ar)}</div><h2>Surah ${esc(s.name)}</h2><div class="muted">${esc(s.mean)} • ${s.ayat.length} ayat</div></div>
 ${s.n!==1?`<div class="basm" id="b-${s.n}">${esc(QURAN[0].ayat[0])}</div>`:''}
 <div class="ayat">${s.ayat.map((a,i)=>`<div class="ay ${HIDE?'hide':''}" id="ay-${s.n}-${i+1}"><button class="pl" data-act="qone" data-s="${s.n}" data-a="${i+1}" aria-label="Main ayat ${i+1}">${i+1}</button><div><div class="t" data-act="reveal">${esc(a)}</div>${TR?`<div class="tr">${esc(s.tr[i])}</div>`:''}</div></div>`).join('')}</div></section>`}
function qCtrl(){const seg=(lbl,act,vals,cur)=>`<span class="seg" role="group" aria-label="${lbl}">${vals.map(([v,t])=>`<button data-act="${act}" data-v="${v}" aria-pressed="${String(cur)===String(v)}">${t}</button>`).join('')}</span>`;
 return `<div class="ctrl"><button class="btn green" id="qplay" data-act="qall">${I.play} Dengar semua</button>${seg('Ulang','qrep',[[1,'1×'],[3,'3×'],[5,'5×']],REP)}
 <button class="btn ghost sm" data-act="qfollow" aria-pressed="${FOLLOW}">${FOLLOW?'✔ ':''}Ikut bacaan</button><button class="btn ghost sm" data-act="qhide" aria-pressed="${HIDE}">${HIDE?'✔ ':''}Sorok ayat (hafazan)</button><button class="btn ghost sm" data-act="qtr" aria-pressed="${TR}">${TR?'✔ ':''}Rumi</button></div>
 <p class="muted" id="qstat" style="text-align:center;min-height:1.4em;margin:8px 0 0" aria-live="polite"></p><p class="note" id="qnote" hidden></p>`}

/* ---------- Kesan visual ---------- */
const fx=$('#fx'),fc=fx.getContext('2d');let parts=[],fxOn=false;
function sizeFx(){fx.width=innerWidth*devicePixelRatio;fx.height=innerHeight*devicePixelRatio}sizeFx();addEventListener('resize',sizeFx);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function burst(x,y,n=40,big){if(reduce)return;const cols=['#ff8fb1','#ffc83d','#6ff0b8','#8fd8ff','#b9a6ff','#fff'];for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(big?9:6)*(.4+Math.random());parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(big?6:3),r:3+Math.random()*5,c:cols[i%cols.length],l:1,s:Math.random()<.4})}if(!fxOn){fxOn=true;requestAnimationFrame(tick)}}
function tick(){const d=devicePixelRatio;fc.clearRect(0,0,fx.width,fx.height);parts=parts.filter(p=>p.l>0);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.25;p.vx*=.99;p.l-=.012;fc.globalAlpha=Math.max(0,p.l);fc.fillStyle=p.c;fc.beginPath();if(p.s){fc.save();fc.translate(p.x*d,p.y*d);fc.rotate(p.l*8);fc.fillRect(-p.r*d,-p.r*d/2,p.r*2*d,p.r*d);fc.restore()}else{fc.arc(p.x*d,p.y*d,p.r*d,0,7);fc.fill()}});fc.globalAlpha=1;if(parts.length)requestAnimationFrame(tick);else fxOn=false}
const center=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function toast(t,no){const d=document.createElement('div');d.textContent=t;if(no)d.className='no';const w=$('#toast');w.innerHTML='';w.appendChild(d)}
function dialog(html){modal.innerHTML=`<div class="glass pop">${html}</div>`;modal.classList.add('on');const f=modal.querySelector('input,button');f&&f.focus()}
const closeDlg=()=>{modal.classList.remove('on');modal.innerHTML=''};

/* ---------- Navigasi ---------- */
let scr='profiles',V={};
function go(s,v={}){if(s!=='game')clearTimer();qStop();stopSpeak();scr=s;V=v;render();scrollTo({top:0})}
function render(){renderTop();({profiles:vProfiles,home:vHome,map:vMap,learn:vLearn,game:vGame,result:vResult,rewards:vRewards,library:vLibrary,surah:vSurah,dash:vDash}[scr]||vProfiles)()}
function renderTop(){const p=P();if(!p||scr==='profiles'||scr==='dash'){topEl.innerHTML='';return}const r=rank(p);
 topEl.innerHTML=`<div class="top glass"><button class="me" data-act="home" aria-label="Laman utama"><span class="av">${avatar(ch(p.av))}</span><span><b>${esc(p.name)}</b><small>${r.nm}</small></span></button>
 <div class="chips"><span class="chip" title="Bintang">${I.star}${r.s}</span><span class="chip" title="Syiling">${I.coin}${p.coins}</span><span class="chip pts" title="Mata">${I.gem}${p.pts}</span></div>
 <button class="tbtn ${DB.set.music?'':'off'}" data-act="music" aria-label="Muzik latar" aria-pressed="${DB.set.music}">${I.music}</button><button class="tbtn ${DB.set.voice?'':'off'}" data-act="voice" aria-label="Suara arahan" aria-pressed="${DB.set.voice}" style="color:#4aa8ff">${I.spk}</button></div>`}
const orb=(m,cls='orb')=>`<span class="${cls}" style="--c1:${m.c1};--c2:${m.c2}">${m.quran?I.book:`<span class="${m.id==='ar'?'ar':''}">${esc(m.glyph)}</span>`}</span>`;

/* ---------- Skrin: profil ---------- */
function vProfiles(){app.innerHTML=`<section class="hero glass rise"><div><h1>Little Muslim Genius</h1><p class="muted" style="font-size:19px;margin:8px 0 16px">Adventure Learning Game • untuk kanak-kanak 6 tahun & persediaan Tahun 1</p><div class="bubble">Assalamualaikum! Siapa yang mahu belajar sambil bermain hari ini? 🌟</div></div>
 <div class="pic"><span class="bob" style="display:block;width:46%">${avatar(CH[0])}</span><span class="bob" style="display:block;width:46%;animation-delay:-1.3s">${avatar(CH[1])}</span></div></section>
 <h2 style="margin:26px 0 14px">Pilih profil murid</h2>
 <div class="grid prof">${DB.profiles.map(p=>`<button class="glass pop" data-act="useProf" data-id="${p.id}">${avatar(ch(p.av))}<h3>${esc(p.name)}</h3><div class="muted">${p.age} tahun • ${rank(p).nm}</div><div class="row" style="justify-content:center;margin-top:6px"><span class="chip">${I.star}${totStars(p)}</span></div></button>`).join('')}
 <button class="glass pop" data-act="newProf" style="display:grid;place-items:center;min-height:220px"><span class="orb" style="--c1:#c3b2ff;--c2:#7d5cff;font-size:46px">+</span><h3 style="margin-top:10px">Murid baharu</h3></button></div>
 <div class="row" style="margin-top:22px"><button class="btn ghost" data-act="gate">${I.chart} Ibu Bapa / Guru</button></div>`}
let pickAv='adam';
function newProfDlg(){pickAv='adam';dialog(`<h2>Murid baharu</h2><form id="pf" style="display:grid;gap:14px;margin-top:14px"><label class="field">Nama<input id="pn" maxlength="20" required autocomplete="off" placeholder="Contoh: Aisyah"></label>
 <label class="field">Umur<select id="pa">${[4,5,6,7,8].map(a=>`<option ${a===6?'selected':''}>${a}</option>`).join('')}</select></label>
 <div class="field">Pilih watak<div class="avpick">${CH.filter(c=>!c.price).map(c=>`<button type="button" data-act="avp" data-id="${c.id}" aria-pressed="${c.id===pickAv}">${avatar(c)}<small>${c.nm}</small></button>`).join('')}</div></div>
 <div class="row" style="justify-content:center"><button type="button" class="btn ghost sm" data-act="closeDlg">Batal</button><button class="btn green">Simpan & Main</button></div></form>`);
 $('#pf').addEventListener('submit',e=>{e.preventDefault();const n=$('#pn').value.trim();if(!n){$('#pn').focus();return}const p=fix({id:'p'+Date.now().toString(36),name:n,age:+$('#pa').value,av:pickAv,owned:['adam','aisyah'],pts:0,coins:0,sessions:0,created:Date.now()});DB.profiles.push(p);DB.cur=p.id;save();closeDlg();SFX.win();go('home')})}

/* ---------- Skrin: laman utama ---------- */
function vHome(){const p=P();if(!p)return go('profiles');const r=rank(p),c=ch(p.av);const greet=`Assalamualaikum, ${p.name}! Jom pilih dunia ilmu.`;
 app.innerHTML=`<section class="hero glass rise"><div><span class="rank">${I.trophy} ${r.nm}</span><h1 style="margin:12px 0 8px">Hai, ${esc(p.name)}!</h1><div class="bubble">${esc(greet)}</div>
 <div style="margin:16px 0 6px" class="muted">${r.next?`${r.next[0]-r.s} bintang lagi untuk jadi <b>${r.next[1]}</b>`:'MasyaAllah! Kamu Little Genius!'}</div><div class="bar" style="max-width:420px"><i style="width:${Math.round(r.prog*100)}%"></i></div>
 <div class="row" style="margin-top:18px">${p.last?`<button class="btn pink" data-act="cont">${I.play} Sambung</button>`:''}<button class="btn ghost sm" data-act="profiles">Tukar profil</button></div></div>
 <div class="pic"><span class="bob" style="display:block;width:min(230px,60%)">${avatar(c)}</span></div></section>
 <div class="grid worlds">${MODS.map((m,i)=>{const d=lvDone(p,m),s=p.stars[m.id].reduce((a,b)=>a+b,0);return `<button class="glass world rise" style="animation-delay:${i*60}ms;--c1:${m.c1};--c2:${m.c2}" data-act="map" data-m="${i}">${orb(m)}<span class="nm">${m.name}</span><small>${m.sub}</small><span class="bar"><i style="width:${d*10}%"></i></span><span class="row" style="gap:8px;font-size:15px"><span>${d}/10 tahap</span><span class="chip" style="padding:2px 10px 2px 4px;font-size:14px">${I.star}${s}</span>${p.badges.includes(m.id)?`<span title="${m.badge}">🏅</span>`:''}</span></button>`}).join('')}</div>
 <div class="grid extra"><button class="glass" data-act="library"><span class="orb" style="--c1:#ffe08a;--c2:#f6b93b">${I.book}</span><span><h3>Pustaka Surah</h3><small class="muted">Dengar & hafaz 10 surah lazim</small></span></button>
 <button class="glass" data-act="rewards"><span class="orb" style="--c1:#ff9cc2;--c2:#ff6a9e">🏅</span><span><h3>Lencana & Watak</h3><small class="muted">${p.badges.length} lencana • ${p.owned.length} watak</small></span></button>
 <button class="glass" data-act="gate"><span class="orb" style="--c1:#8fd8ff;--c2:#6f7dff;color:#fff">${I.chart}</span><span><h3>Ibu Bapa / Guru</h3><small class="muted">Rekod prestasi & laporan PDF</small></span></button></div>`;
 setTimeout(()=>speak(greet),350)}

/* ---------- Skrin: peta tahap ---------- */
const unlocked=(p,m,l)=>l===0||p.stars[m.id][l-1]>0;
function vMap(){const p=P(),m=MODS[V.m];const nx=p.stars[m.id].findIndex(s=>s===0);
 app.innerHTML=`<div class="maphead glass rise" style="--c1:${m.c1};--c2:${m.c2}"><button class="tbtn" data-act="home" aria-label="Kembali">${I.back}</button>${orb(m)}<div><h1>${m.name}</h1><div class="muted">${m.sub} • ${lvDone(p,m)}/10 tahap • Lencana: <b>${m.badge}</b> ${p.badges.includes(m.id)?'🏅':''}</div></div></div>
 <div class="grid levels">${m.levels.map((L,l)=>{const ok=unlocked(p,m,l),s=p.stars[m.id][l];return `<button class="glass lv pop ${ok?'':'lock'} ${l===nx&&ok?'next':''}" style="animation-delay:${l*40}ms;--c1:${m.c1};--c2:${m.c2}" ${ok?`data-act="level" data-m="${V.m}" data-l="${l}"`:'disabled aria-disabled="true"'} aria-label="Tahap ${l+1}: ${esc(L.t)}${ok?'':' (berkunci)'}"><span class="num">${ok?l+1:I.lock}</span><span class="stage">${STAGES(l)}</span><b>${esc(L.t)}</b>${stars(s)}</button>`}).join('')}</div>
 <p class="muted" style="text-align:center;margin-top:18px">Dapat sekurang-kurangnya 1 bintang (50%) untuk membuka tahap seterusnya.</p>`;
 setTimeout(()=>speak(ts(`${m.name}. Pilih tahap.`,'English World. Choose a level.')),300)}

/* ---------- Skrin: kad belajar ---------- */
let LEARN=[];
function vLearn(){const m=MODS[V.m],L=m.levels[V.l];const lr=L.learn();
 const head=`<div class="maphead glass rise"><button class="tbtn" data-act="map" data-m="${V.m}" aria-label="Kembali">${I.back}</button>${orb(m,'orb')}<div style="flex:1"><span class="stage">${V.extra?'Latihan tambahan':STAGES(V.l)} • Tahap ${V.l+1}</span><h2 style="margin-top:4px">${esc(L.t)}</h2><div class="muted">${lr.quran?'Dengar bacaan qari, ulang dan ikut ayat demi ayat.':'Tekan setiap kad untuk dengar. Bila sedia, tekan Jom Main!'}</div></div></div>`;
 const play=`<div class="row" style="justify-content:center;margin:22px 0"><button class="btn pink" data-act="play" style="min-height:66px;font-size:24px;padding:10px 40px">${I.play} Jom Main!</button></div>`;
 if(lr.quran){app.innerHTML=head+qCtrl()+lr.quran.map(surahHTML).join('')+play;V.qix=lr.quran;setTimeout(()=>speak('Jom dengar bacaan surah. Tekan nombor ayat untuk dengar satu ayat.'),300);return}
 LEARN=lr;app.innerHTML=head+`<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,${lr.some(x=>x.small)?200:150}px),1fr));margin-top:16px">${lr.map((x,i)=>`<button class="glass pop" data-act="sp" data-k="${i}" style="padding:16px 10px;display:grid;justify-items:center;gap:6px;animation-delay:${i*30}ms">
  ${x.emo?`<span style="font-size:52px;line-height:1.1">${x.emo}</span>`:''}${x.sw?`<span class="swatch" style="background:${x.sw};width:80px"></span>`:''}${x.shape?SHP[x.shape]:''}${x.objs?`<span class="objs" style="font-size:20px;gap:2px">${Array(x.objs[1]).fill(`<span>${x.objs[0]}</span>`).join('')}</span>`:''}
  ${x.big?`<span class="${x.cls||''}" style="font-size:${x.small?(x.cls?'34px':'24px'):(x.cls?'64px':'54px')};font-weight:800;line-height:${x.cls?1.6:1.1};color:#6c4df5">${esc(x.big)}</span>`:''}${x.word?`<span class="ar" style="font-size:28px;line-height:1.6">${esc(x.word)}</span>`:''}${x.sub?`<small class="muted" style="font-size:15px;line-height:1.2">${esc(x.sub)}</small>`:''}</button>`).join('')}</div>`+play;
 setTimeout(()=>speak(ts('Jom belajar dulu. Tekan kad untuk dengar.','Let\'s learn first. Tap a card to listen.')),300)}

/* ---------- Enjin permainan ---------- */
let S=null,Q=null,QS={},TT=null;
function startLevel(m,l,extra){const L=MODS[m].levels[l];let qs=L.gen().filter(Boolean);if(extra)qs=R.sh(qs).slice(0,6);S={m,l,qs,i:0,ok:0,n:0,pts:0,coins:0,t0:Date.now(),extra,marks:[]};go('game')}
function clearTimer(){clearInterval(TT);TT=null}
function vGame(){if(!S)return go('home');Q=S.qs[S.i];QS={tries:0,done:false,pick:[],sel:null,matched:[],errs:0,basket:[]};const p=P(),c=ch(p.av),m=MODS[S.m];
 if(Q.type==='match')Q.right=Q.right||R.sh(Q.pairs);if(Q.type==='collect')QS.tree=Array(Q.total).fill(1);
 const sayTxt=Array.isArray(Q.say)?(Q.speak?Q.say[0][0]:Q.say.map(s=>s[0]).join(' ')):Q.say; // jangan dedahkan jawapan soalan 'dengar'
 app.innerHTML=`<div class="gtop"><button class="tbtn" data-act="quit" aria-label="Keluar">${I.close}</button><div class="dots">${S.qs.map((_,i)=>`<i class="${S.marks[i]==='ok'?'ok':S.marks[i]?'no':i===S.i?'cur':''}"></i>`).join('')}</div>${Q.timer?`<svg class="timer" viewBox="0 0 54 54"><circle cx="27" cy="27" r="22" fill="rgba(255,255,255,.7)" stroke="#e8e2ff" stroke-width="6"/><circle id="tring" cx="27" cy="27" r="22" fill="none" stroke="#ff8fb1" stroke-width="6" stroke-linecap="round" stroke-dasharray="138.2" transform="rotate(-90 27 27)"/><text id="tnum" x="27" y="33" text-anchor="middle" font-size="17" font-weight="800" fill="#2b2350">${Q.timer}</text></svg>`:`<span class="chip">${S.i+1}/${S.qs.length}</span>`}</div>
 <section class="board glass rise" style="--c1:${m.c1};--c2:${m.c2}"><div class="coach"><span class="cav" id="cav">${avatar(c)}</span><div class="bubble">${esc(sayTxt)}</div><button class="say" data-act="replay" aria-label="Dengar semula">${I.spk}</button></div>
 <div class="prompt">${Q.prompt||''}</div><div id="area">${area()}</div></section>`;
 setTimeout(sayQ,250);if(Q.timer)startTimer(Q.timer)}
function area(){if(Q.type==='choice')return `<div class="opts n${Q.n}">${Q.opts.map((o,i)=>`<button class="opt ${Q.oc}" data-act="pick" data-i="${i}">${o.h}</button>`).join('')}</div>`;
 if(Q.type==='build'){const used=new Set(QS.pick);return `<div class="slots ${Q.qr?'rtl':''}" aria-label="Jawapan">${QS.pick.length?QS.pick.map((k,j)=>`<button class="tile in ${Q.qr?'qr':''}" data-act="untile" data-j="${j}">${esc(Q.tiles[k].t)}</button>`).join(''):`<span class="muted" style="align-self:center">${Q.qr?'Tekan ayat mengikut urutan':'Tekan kepingan di bawah'}</span>`}</div>
  <div class="tiles ${Q.qr?'qrs':''}" style="margin-top:14px">${Q.tiles.map((t,k)=>`<button class="tile ${Q.qr?'qr':''} ${used.has(k)?'used':''}" data-act="tile" data-k="${k}">${esc(t.t)}</button>`).join('')}</div>
  <div class="row" style="justify-content:center;margin-top:16px"><button class="btn ghost sm" data-act="undo">↶ Padam</button><button class="btn green" data-act="check" ${QS.pick.length?'':'disabled'}>Semak ✔</button></div>`}
 if(Q.type==='match')return `<div class="match"><div class="col">${Q.pairs.map(x=>`<button class="opt ${QS.matched.includes(x.k)?'right':''}" data-act="mL" data-k="${x.k}" ${QS.matched.includes(x.k)?'disabled':''}>${x.a}</button>`).join('')}</div><div class="col">${Q.right.map(x=>`<button class="opt ${QS.matched.includes(x.k)?'right':''}" data-act="mR" data-k="${x.k}" ${QS.matched.includes(x.k)?'disabled':''}>${x.b}</button>`).join('')}</div></div>`;
 if(Q.type==='collect')return `<div class="tree" aria-label="Pokok">${QS.tree.map((v,i)=>v?`<button data-act="col" data-i="${i}" aria-label="Ambil ${Q.word}">${Q.item}</button>`:`<span style="opacity:.15">${Q.item}</span>`).join('')}</div>
  <div class="basket" style="margin-top:14px" aria-label="Bakul">${QS.basket.map((_,i)=>`<button data-act="uncol" data-i="${i}">${Q.item}</button>`).join('')||'<span class="muted" style="font-size:18px;align-self:center">Bakul kosong</span>'}</div>
  <div class="row" style="justify-content:center;margin-top:14px"><span class="count">Dalam bakul: ${QS.basket.length}</span><button class="btn green" data-act="colDone">Siap ✔</button></div>`;
 return ''}
function sayQ(){if(!Q)return;const segs=(typeof Q.say==='string'?[[Q.say,'ms']]:Q.say||[]).slice();if(Q.speak&&Q.speak.qari){speak(segs);const [s,a]=Q.speak.qari;setTimeout(()=>{if(Q&&Q.speak&&Q.speak.qari)playAyah(s,a)},2600);return}speak(segs)}
function startTimer(sec){clearTimer();const t0=Date.now();TT=setInterval(()=>{const left=Math.max(0,sec-(Date.now()-t0)/1000),r=$('#tring'),n=$('#tnum');if(r)r.setAttribute('stroke-dashoffset',138.2*(1-left/sec));if(n)n.textContent=Math.ceil(left);if(left<=0){clearTimer();if(!QS.done){toast('Masa tamat!',true);reveal();finishQ('no');speak('Masa tamat. Tak apa, ini jawapannya.')}}},100)}
function mood(mo){const c=$('#cav');if(c){c.innerHTML=avatar(ch(P().av),mo);c.classList.remove('jump');void c.offsetWidth;if(mo==='wow')c.classList.add('jump')}}
const PRAISE=['Betul! Hebat!','Syabas!','Bagus sekali!','MasyaAllah, pandainya!','Tahniah!','Pandai!'],PRAISE_EN=['Correct! Great job!','Well done!','Excellent!','Good job!','Super!','Amazing!'];
// English World: semua suara & pujian dalam Bahasa Inggeris; modul lain dalam Bahasa Melayu
const isEn=()=>{const mi=(scr==='game'||scr==='result')&&S?S.m:V.m;return !!(MODS[mi]&&MODS[mi].lang==='en')};
const tt=(ms,en)=>isEn()?en:ms,ts=(ms,en)=>isEn()?[[en,'en']]:[[ms,'ms']];
function good(el){SFX.ok();const t=R.pick(isEn()?PRAISE_EN:PRAISE);toast(t);speak([[t,isEn()?'en':'ms']]);mood('wow');const [x,y]=el?center(el):[innerWidth/2,innerHeight/2];burst(x,y,36)}
function bad(el){SFX.no();mood('think');if(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}}
function reveal(){if(Q.type==='choice')document.querySelectorAll('[data-act=pick]').forEach(b=>{if(Q.opts[+b.dataset.i].v===Q.ans)b.classList.add('right','reveal');b.disabled=true});
 if(Q.type==='build'){const used=new Set();QS.pick=Q.ans.map(t=>{const k=Q.tiles.findIndex((x,i)=>x.t===t&&!used.has(i));used.add(k);return k});$('#area').innerHTML=area();document.querySelectorAll('.slots .tile').forEach(t=>t.classList.add('right'))}
 if(Q.type==='collect'){QS.basket=Array(Q.n).fill(1);$('#area').innerHTML=area()}}
function finishQ(res){if(QS.done)return;QS.done=true;clearTimer();const p=P(),m=MODS[S.m].id,ok=res==='ok',pts=ok?10:res==='half'?5:0,co=ok?2:res==='half'?1:0;
 S.n++;if(ok)S.ok++;S.pts+=pts;S.coins+=co;S.marks[S.i]=ok?'ok':'no';p.pts+=pts;p.coins+=co;const st=p.st[m];st.a++;st.c+=ok?1:0;st.pts+=pts;const tp=p.tp[m][S.l]=p.tp[m][S.l]||{a:0,c:0};tp.a++;tp.c+=ok?1:0;save();renderTop();
 document.querySelectorAll('#area button').forEach(b=>b.disabled=true);setTimeout(()=>{qStop();S.i++;if(S.i>=S.qs.length)endLevel();else{scrollTo({top:0});vGame()}},ok?1400:2300)}
function wrongTry(el){QS.tries++;bad(el);if(QS.tries>=2){reveal();toast(tt('Tak apa! Ini jawapannya','That\'s okay! Here is the answer'),true);speak(ts('Tak apa. Ini jawapan yang betul. Kita cuba lagi nanti.','That\'s okay. Here is the correct answer. Let\'s try again next time.'));finishQ('no')}else{toast(tt('Cuba lagi!','Try again!'),true);speak(isEn()?[[R.pick(['Almost! Try again.','Try again!']),'en']]:R.pick(['Hampir betul! Cuba sekali lagi.','Cuba lagi ya!']))}}
function endLevel(){const p=P(),m=MODS[S.m],pct=S.n?Math.round(S.ok/S.n*100):0,st=pct>=90?3:pct>=75?2:pct>=50?1:0,sec=Math.round((Date.now()-S.t0)/1000);
 p.st[m.id].time+=sec;p.st[m.id].sess++;p.sessions=(p.sessions||0)+1;if(st>p.stars[m.id][S.l])p.stars[m.id][S.l]=st;if(pct>p.best[m.id][S.l])p.best[m.id][S.l]=pct;const bonus=st*5;p.coins+=bonus;S.coins+=bonus;
 p.log.unshift({t:Date.now(),m:m.id,l:S.l,pct,stars:st,n:S.n,ok:S.ok,sec,extra:!!S.extra});p.log=p.log.slice(0,80);p.last={m:S.m,l:st>0&&S.l<9?S.l+1:S.l};
 const nb=BADGES.filter(b=>!p.badges.includes(b.id)&&b.ok(p));nb.forEach(b=>p.badges.push(b.id));save();go('result',{pct,st,nb,sec})}

/* ---------- Skrin: keputusan ---------- */
function vResult(){const p=P(),m=MODS[S.m],{pct,st,nb}=V,[band,col]=BAND(pct),pass=st>0;
 const msg=isEn()?(st===3?'Excellent!':st===2?'Great job!':st===1?'Well done, you passed!':'That\'s okay, let\'s practise again!'):(st===3?'MasyaAllah, cemerlang!':st===2?'Syabas, bagus sekali!':st===1?'Tahniah, kamu lulus!':'Tak apa, jom berlatih lagi!');
 app.innerHTML=`<section class="result glass pop"><span class="jump" style="width:130px;display:block">${avatar(ch(p.av),pass?'wow':'happy')}</span><h1>${msg}</h1>
 <div class="bigstars">${[0,1,2].map(i=>`<span class="s" style="animation-delay:${300+i*250}ms">${starSvg(i<st)}</span>`).join('')}</div>
 <div class="row" style="justify-content:center"><span class="band" style="background:${col}">${band}</span><b style="font-size:28px">${pct}%</b></div>
 <div class="row" style="justify-content:center"><span class="chip">✔ ${S.ok}/${S.n} betul</span><span class="chip">${I.gem}+${S.pts}</span><span class="chip">${I.coin}+${S.coins}</span></div>
 ${nb.length?`<div class="grid badges" style="width:100%">${nb.map(b=>`<div class="badge glass pop">${medal(b.c1,b.c2,b.g,b.ar)}<b>Lencana baharu: ${b.nm}</b></div>`).join('')}</div>`:''}
 ${pass?'':`<p class="note" style="max-width:460px">Setiap orang belajar mengikut langkah sendiri. Jom ulang kad belajar dan cuba latihan tambahan bersama-sama! 💪</p>`}
 <div class="row" style="justify-content:center">${pass&&S.l<9?`<button class="btn green" data-act="level" data-m="${S.m}" data-l="${S.l+1}">Tahap seterusnya ➜</button>`:''}${pass?'':`<button class="btn pink" data-act="extra">Latihan tambahan</button>`}
 <button class="btn ghost sm" data-act="level" data-m="${S.m}" data-l="${S.l}">↻ Main semula</button><button class="btn ghost sm" data-act="map" data-m="${S.m}">Peta</button></div></section>`;
 SFX.win();setTimeout(()=>{burst(innerWidth/2,innerHeight*.35,pass?120:30,true);if(nb.length)setTimeout(()=>{SFX.coin();burst(innerWidth/2,innerHeight*.6,80,true)},900)},300);
 setTimeout(()=>speak(isEn()?[[`${msg} You got ${st} star${st===1?'':'s'}.${nb.length?' You got a new badge!':''}`,'en']]:`${msg} Kamu dapat ${st} bintang.${nb.length?' Kamu dapat lencana baharu!':''}`),500)}

/* ---------- Skrin: ganjaran ---------- */
function vRewards(){const p=P();app.innerHTML=`<div class="maphead glass rise"><button class="tbtn" data-act="home" aria-label="Kembali">${I.back}</button><span class="orb" style="--c1:#ff9cc2;--c2:#ff6a9e">🏅</span><div><h1>Lencana & Watak</h1><div class="muted">Kumpul syiling untuk membuka watak baharu</div></div><span class="chip" style="margin-left:auto">${I.coin}${p.coins}</span></div>
 <h2 style="margin:22px 0 12px">Lencana</h2><div class="grid badges">${BADGES.map(b=>{const on=p.badges.includes(b.id);return `<div class="glass badge ${on?'':'no'}">${medal(b.c1,b.c2,b.g,b.ar)}<b>${b.nm}</b><small>${on?'✔ Dimiliki':b.d}</small></div>`}).join('')}</div>
 <h2 style="margin:26px 0 12px">Watak</h2><div class="grid chars">${CH.map(c=>{const own=p.owned.includes(c.id),on=p.av===c.id;return `<div class="glass char ${on?'on':''}">${avatar(c)}<b>${c.nm}</b>${on?'<span class="chip">✔ Dipilih</span>':own?`<button class="btn sky sm" data-act="useAv" data-id="${c.id}">Pilih</button>`:`<button class="btn gold sm" data-act="buy" data-id="${c.id}" ${p.coins<c.price?'disabled':''}>${I.coin} ${c.price}</button>${p.coins<c.price?`<small class="muted">Perlu ${c.price-p.coins} lagi</small>`:''}`}</div>`}).join('')}</div>`}

/* ---------- Skrin: pustaka surah ---------- */
function vLibrary(){app.innerHTML=`<div class="maphead glass rise"><button class="tbtn" data-act="home" aria-label="Kembali">${I.back}</button><span class="orb" style="--c1:#ffe08a;--c2:#f6b93b">${I.book}</span><div><h1>Pustaka Surah</h1><div class="muted">Teks al-Quran Rasm Uthmani • bacaan qari Sheikh Mishary Alafasy</div></div></div>
 <div class="grid surahs" style="margin-top:16px">${QURAN.map((s,i)=>`<button class="glass surah pop" style="animation-delay:${i*40}ms" data-act="surah" data-i="${i}"><span class="n">${s.n}</span><span><b style="font-size:18px">${esc(s.name)}</b><br><small class="muted">${s.ayat.length} ayat • ${esc(s.mean)}</small></span><span class="an">${esc(s.ar)}</span></button>`).join('')}</div>
 <p class="note" style="margin-top:18px">Aplikasi ini <b>tidak menilai tajwid secara automatik</b>. Bimbing anak membaca bersama guru atau ibu bapa. Teks al-Quran diambil terus daripada sumber digital sahih dan tidak diubah.</p>`}
function vSurah(){V.qix=[V.i];app.innerHTML=`<div class="maphead glass rise"><button class="tbtn" data-act="library" aria-label="Kembali">${I.back}</button><div><h2>Dengar, ikut & hafaz</h2><div class="muted">Tekan nombor ayat untuk dengar satu ayat. Gunakan "Sorok ayat" untuk menguji hafazan.</div></div></div>${qCtrl()}${surahHTML(V.i)}`}

/* ---------- Dashboard ibu bapa / guru ---------- */
function gate(){const a=R.int(3,9),b=R.int(3,9);dialog(`<h2>Untuk ibu bapa / guru</h2><p class="muted">Jawab soalan ini untuk masuk.</p><form id="gf" style="display:grid;gap:14px"><label class="field" style="text-align:center"><span style="font-size:30px;font-weight:800">${a} × ${b} = ?</span><input id="gi" inputmode="numeric" autocomplete="off" aria-label="Jawapan"></label><p id="ge" class="muted" aria-live="polite"></p><div class="row" style="justify-content:center"><button type="button" class="btn ghost sm" data-act="closeDlg">Batal</button><button class="btn sky">Masuk</button></div></form>`);
 $('#gf').addEventListener('submit',e=>{e.preventDefault();if(+$('#gi').value===a*b){closeDlg();go('dash',{id:DB.cur||DB.profiles[0]?.id})}else{$('#ge').textContent='Jawapan kurang tepat. Cuba lagi.';$('#gi').value=''}})}
const fmtT=s=>{s=Math.round(s);const h=s/3600|0,m=(s%3600)/60|0;return h?`${h} j ${m} min`:m?`${m} min`:`${s} saat`};
const SUBJ={bm:'Bahasa Melayu',mt:'Matematik',en:'Bahasa Inggeris',ar:'Bahasa Arab',qr:'Hafazan'};
function report(p){const subs=MODS.map(m=>{const s=p.st[m.id];return{m,name:SUBJ[m.id],a:s.a,c:s.c,pct:s.a?Math.round(s.c/s.a*100):null,pts:s.pts,time:s.time,done:lvDone(p,m),sess:s.sess}});
 const weak=[];MODS.forEach(m=>Object.entries(p.tp[m.id]).forEach(([l,v])=>{const acc=v.a?Math.round(v.c/v.a*100):0;if(v.a>=3&&acc<70)weak.push({m,l:+l,acc,t:m.levels[+l].t})}));weak.sort((a,b)=>a.acc-b.acc);
 const A=subs.reduce((s,x)=>s+x.a,0),Cc=subs.reduce((s,x)=>s+x.c,0);return{subs,weak,A,C:Cc,W:A-Cc,time:subs.reduce((s,x)=>s+x.time,0),done:subs.reduce((s,x)=>s+x.done,0),overall:A?Math.round(Cc/A*100):null}}
function vDash(){if(!DB.profiles.length){app.innerHTML=`<div class="maphead glass"><button class="tbtn" data-act="profiles">${I.back}</button><h2>Dashboard Ibu Bapa / Guru</h2></div><p class="note" style="margin-top:16px">Belum ada profil murid. Cipta profil dahulu.</p>`;return}
 const p=fix(DB.profiles.find(x=>x.id===V.id)||DB.profiles[0]);V.id=p.id;const r=report(p);
 const kpi=(l,v)=>`<div class="glass kpi"><small>${l}</small><b>${v}</b></div>`;
 app.innerHTML=`<div class="maphead glass rise"><button class="tbtn" data-act="${DB.cur?'home':'profiles'}" aria-label="Kembali">${I.back}</button><div style="flex:1"><h1>Dashboard Prestasi</h1><div class="muted">Rekod pembelajaran untuk ibu bapa & guru</div></div>
 ${DB.profiles.length>1?`<label class="field" style="min-width:170px">Murid<select id="dsel">${DB.profiles.map(x=>`<option value="${x.id}" ${x.id===p.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label>`:''}</div>
 <div class="dash"><div class="glass panel row" style="gap:16px"><span style="width:90px">${avatar(ch(p.av))}</span><div style="flex:1"><h2>${esc(p.name)}</h2><div class="muted">Umur ${p.age} tahun • Pangkat ${rank(p).nm} • ${totStars(p)} bintang • ${p.badges.length} lencana</div></div>
 <button class="btn sky" data-act="pdf">⬇ Muat turun laporan PDF</button></div>
 <div class="grid kpis">${kpi('Umur',p.age+' tahun')}${kpi('Permainan diselesaikan',p.sessions||0)}${kpi('Soalan dijawab',r.A)}${kpi('Jawapan betul',r.C)}${kpi('Jawapan salah',r.W)}${kpi('Masa digunakan',fmtT(r.time))}${kpi('Tahap diselesaikan',r.done+'/50')}${kpi('Jumlah mata',p.pts)}</div>
 <div class="glass panel"><h3>Peratus penguasaan setiap subjek</h3><p class="muted" style="margin:4px 0 10px;font-size:15px">Dikira daripada jawapan betul pada cubaan pertama.${r.overall!=null?` Keseluruhan: <b>${r.overall}%</b> (${BAND(r.overall)[0]}).`:''}</p>
  ${r.subs.map(s=>{const b=s.pct!=null?BAND(s.pct):['Belum bermula','#b9b2d6'];return `<div class="subj"><div><b>${s.name}</b><br><small class="muted">${s.done}/10 tahap • ${s.pts} mata • ${fmtT(s.time)}</small></div><div class="bar" style="--c1:${s.m.c1};--c2:${s.m.c2}"><i style="width:${s.pct||0}%"></i></div><div class="pc">${s.pct!=null?s.pct+'%':'—'}<br><span class="tag" style="background:${b[1]}">${b[0]}</span></div></div>`}).join('')}</div>
 <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))"><div class="glass panel"><h3>Laporan automatik</h3><ul style="margin:10px 0 0;padding-left:20px;line-height:1.8">${r.subs.map(s=>`<li><b>${s.name}:</b> ${s.pct!=null?`${s.pct}% – ${BAND(s.pct)[0]}`:'belum dicuba'}</li>`).join('')}</ul>
  <p class="muted" style="font-size:14px;margin-top:10px">90–100% Cemerlang • 75–89% Baik • 50–74% Sedang Menguasai • 0–49% Perlu Bimbingan</p></div>
  <div class="glass panel"><h3>Topik yang masih lemah</h3>${r.weak.length?`<ul style="margin:10px 0 0;padding-left:20px;line-height:1.6">${r.weak.slice(0,8).map(w=>`<li><b>${SUBJ[w.m.id]}</b> – Tahap ${w.l+1}: ${esc(w.t)} (${w.acc}%)<br><small class="muted">Cadangan: ulang kad belajar & latihan tambahan bagi tahap ini.</small></li>`).join('')}</ul>`:`<p class="muted" style="margin-top:10px">Tiada topik lemah dikesan setakat ini (sekurang-kurangnya 3 soalan dijawab dalam satu topik diperlukan).</p>`}</div></div>
 <div class="glass panel"><h3>Tahap & markah setiap modul</h3><div class="scroll" style="margin-top:8px"><table><thead><tr><th>Modul</th>${Array.from({length:10},(_,i)=>`<th class="n">T${i+1}</th>`).join('')}</tr></thead><tbody>${MODS.map(m=>`<tr><td><b>${SUBJ[m.id]}</b></td>${p.best[m.id].map((b,i)=>`<td class="n">${p.stars[m.id][i]?b+'%':(p.tp[m.id][i]?b+'%':'·')}</td>`).join('')}</tr>`).join('')}</tbody></table></div><small class="muted">Markah terbaik bagi setiap tahap (T1–T10).</small></div>
 <div class="glass panel"><h3>Aktiviti terkini</h3>${p.log.length?`<div class="scroll"><table style="margin-top:8px"><thead><tr><th>Tarikh</th><th>Modul</th><th>Tahap</th><th class="n">Betul</th><th class="n">Markah</th><th>Bintang</th></tr></thead><tbody>${p.log.slice(0,15).map(l=>{const m=MODS.find(x=>x.id===l.m);return `<tr><td style="white-space:nowrap">${new Date(l.t).toLocaleString('ms-MY',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</td><td>${SUBJ[l.m]}</td><td>${l.l+1}. ${esc(m.levels[l.l].t)}${l.extra?' (tambahan)':''}</td><td class="n">${l.ok}/${l.n}</td><td class="n">${l.pct}%</td><td>${stars(l.stars)}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="muted">Belum ada permainan diselesaikan.</p>'}</div>
 <div class="glass panel" id="vset"><h3>Tetapan suara</h3><p class="muted" style="font-size:15px;margin:4px 0 12px">Pilih suara yang paling jelas pada peranti ini, kemudian tekan Uji. Suara bertanda ★ biasanya paling tepat. Bacaan al-Quran tidak terlibat kerana ia menggunakan rakaman qari.</p>
 ${['ms','en','ar'].map(l=>{const list=voicesFor(l),cur=voiceFor(l);return `<div class="subj" style="grid-template-columns:minmax(120px,1fr) minmax(0,2fr) auto"><b>${LNAME[l]}</b>${list.length?`<select class="vsel" data-l="${l}" aria-label="Suara ${LNAME[l]}" style="font:inherit;font-size:15px;min-height:44px;border-radius:12px;border:1.5px solid #fff;background:rgba(255,255,255,.75);padding:4px 10px"><option value="">Automatik${cur?' ('+esc(cur.name)+')':''}</option>${list.map(({v,alt})=>`<option value="${esc(v.name)}" ${DB.set.vo&&DB.set.vo[l]===v.name?'selected':''}>${vscore(v)>=3?'★ ':''}${esc(v.name)} (${esc(v.lang)})${alt?' – Indonesia':''}</option>`).join('')}</select>`:`<span class="tag" style="background:#ff6b8b;white-space:normal">Tiada suara ${LNAME[l]} pada peranti ini</span>`}<button class="btn sky sm" data-act="vtest" data-l="${l}">🔊 Uji</button></div>`}).join('')}
 <div class="row" style="margin-top:12px"><label for="vrate"><b>Kelajuan</b></label><input id="vrate" type="range" min="0.6" max="1.1" step="0.05" value="${DB.set.rate||.9}" style="flex:1;max-width:280px"><span id="vrv" class="muted">${Math.round((DB.set.rate||.9)*100)}%</span></div>
 ${(()=>{const noMs=voicesFor('ms').every(x=>x.alt),noAr=!voicesFor('ar').length;return noMs||noAr?`<p class="note" style="margin-top:12px">Peranti ini tiada suara ${noMs?(voicesFor('ms').length?'Bahasa Melayu sebenar (suara Indonesia digunakan)':'Bahasa Melayu'):''}${noMs&&noAr?' dan ':''}${noAr?'Bahasa Arab':''}. Untuk sebutan paling tepat: di komputer Windows, buka aplikasi dengan <b>Microsoft Edge</b> (ada suara Malaysia dan Arab yang jelas). Di telefon Android, buka Tetapan → Output teks-ke-pertuturan → enjin Google, dan muat turun suara Bahasa Melayu &amp; Arab. Di iPhone/iPad: Tetapan → Kebolehcapaian → Kandungan Dituturkan → Suara.</p>`:''})()}</div>
 <div class="row"><button class="btn ghost sm" data-act="delProf">Padam profil ini</button></div></div>`;
 const sel=$('#dsel');if(sel)sel.addEventListener('change',()=>go('dash',{id:sel.value}));
 document.querySelectorAll('.vsel').forEach(s=>s.addEventListener('change',()=>{DB.set.vo=DB.set.vo||{};DB.set.vo[s.dataset.l]=s.value;save();ACT.vtest({l:s.dataset.l})}));
 const vr=$('#vrate');if(vr)vr.addEventListener('input',()=>{DB.set.rate=+vr.value;$('#vrv').textContent=Math.round(vr.value*100)+'%';save()})}
async function makePDF(){const p=DB.profiles.find(x=>x.id===V.id);if(!p)return;if(!window.jspdf){toast('Sedang memuatkan…',true);return}
 const {jsPDF}=window.jspdf,d=new jsPDF({unit:'mm',format:'a4'}),r=report(p),W=210;let y=0;const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];const clean=s=>String(s).replace(/[^\x20-\x7E]/g,'');
 d.setFillColor(124,92,255);d.rect(0,0,W,36,'F');d.setFillColor(255,143,177);d.rect(0,36,W,3,'F');d.setTextColor(255);d.setFont('helvetica','bold');d.setFontSize(20);d.text('Laporan Prestasi Murid',14,16);d.setFontSize(11);d.setFont('helvetica','normal');d.text('Little Muslim Genius - Adventure Learning Game',14,24);d.text('Tarikh laporan: '+new Date().toLocaleDateString('ms-MY',{day:'numeric',month:'long',year:'numeric'}),14,30);
 y=50;d.setTextColor(43,35,80);d.setFont('helvetica','bold');d.setFontSize(14);d.text('Maklumat murid',14,y);y+=8;d.setFont('helvetica','normal');d.setFontSize(11);
 [['Nama',clean(p.name)],['Umur',p.age+' tahun'],['Pangkat',rank(p).nm],['Permainan diselesaikan',p.sessions||0],['Soalan dijawab',r.A],['Jawapan betul / salah',`${r.C} / ${r.W}`],['Masa digunakan',fmtT(r.time)],['Tahap diselesaikan',r.done+' / 50'],['Jumlah mata / bintang',`${p.pts} / ${totStars(p)}`],['Penguasaan keseluruhan',r.overall!=null?`${r.overall}% (${BAND(r.overall)[0]})`:'-']].forEach(([k,v],i)=>{const x=i%2?110:14,yy=y+Math.floor(i/2)*7;d.setTextColor(110,100,150);d.text(k+':',x,yy);d.setTextColor(43,35,80);d.text(String(v),x+48,yy)});
 y+=42;d.setFont('helvetica','bold');d.setFontSize(14);d.text('Peratus penguasaan setiap subjek',14,y);y+=6;d.setFontSize(10);
 r.subs.forEach(s=>{y+=10;d.setFont('helvetica','bold');d.setTextColor(43,35,80);d.text(s.name,14,y);d.setFont('helvetica','normal');d.setFillColor(236,232,250);d.roundedRect(60,y-4,100,6,3,3,'F');if(s.pct){d.setFillColor(...rgb(s.pct!=null?BAND(s.pct)[1]:'#b9b2d6'));d.roundedRect(60,y-4,Math.max(6,s.pct),6,3,3,'F')}d.text(s.pct!=null?`${s.pct}%  ${BAND(s.pct)[0]}`:'Belum dicuba',164,y);d.setTextColor(120,110,160);d.text(`${s.done}/10 tahap, ${s.pts} mata, ${fmtT(s.time)}`,60,y+5);y+=2});
 y+=14;d.setTextColor(43,35,80);d.setFont('helvetica','bold');d.setFontSize(14);d.text('Topik yang masih lemah',14,y);d.setFont('helvetica','normal');d.setFontSize(10);y+=7;
 if(r.weak.length)r.weak.slice(0,6).forEach(w=>{d.text(`- ${SUBJ[w.m.id]}: Tahap ${w.l+1} ${clean(w.t)} (${w.acc}%) - ulang latihan tambahan`,16,y);y+=6});else{d.text('Tiada topik lemah dikesan setakat ini.',16,y);y+=6}
 y+=8;d.setFont('helvetica','bold');d.setFontSize(14);d.text('Aktiviti terkini',14,y);y+=7;d.setFontSize(9);d.setFont('helvetica','bold');['Tarikh','Modul','Tahap','Betul','Markah'].forEach((h,i)=>d.text(h,[14,52,90,160,180][i],y));d.setFont('helvetica','normal');
 p.log.slice(0,Math.max(0,Math.floor((280-y)/5.5))).forEach(l=>{y+=5.5;const m=MODS.find(x=>x.id===l.m);d.text(new Date(l.t).toLocaleDateString('ms-MY'),14,y);d.text(SUBJ[l.m],52,y);d.text(clean(`${l.l+1}. ${m.levels[l.l].t}`).slice(0,38),90,y);d.text(`${l.ok}/${l.n}`,160,y);d.text(l.pct+'%',180,y)});
 d.setFontSize(8);d.setTextColor(140,130,170);d.text('Skala: 90-100% Cemerlang | 75-89% Baik | 50-74% Sedang Menguasai | 0-49% Perlu Bimbingan. Tajwid tidak dinilai secara automatik.',14,290);
 const blob=d.output('blob'),name=`Laporan ${clean(p.name).replace(/[^A-Za-z0-9 ]/g,'')||'Murid'}.pdf`;
 if(DL){try{await DL.save({filename:name,data:blob});toast('Laporan disimpan')}catch(e){if(e&&e.code!=='declined')toast('Tidak dapat simpan',true)}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},3000)}

/* ---------- Tindakan ---------- */
let gest=false;
const ACT={
 home:()=>go('home'),profiles:()=>{DB.cur=null;save();go('profiles')},useProf:d=>{DB.cur=d.id;save();go('home')},newProf:newProfDlg,closeDlg,
 avp:(d,el)=>{pickAv=d.id;el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===el))},
 music:()=>{DB.set.music=!DB.set.music;save();DB.set.music?startMusic():stopMusic();renderTop()},voice:()=>{DB.set.voice=!DB.set.voice;save();if(!DB.set.voice)stopSpeak();renderTop()},
 map:d=>go('map',{m:+d.m}),cont:()=>{const p=P(),l=p.last;go('map',{m:l.m})},
 level:d=>{const m=+d.m,l=+d.l,L=MODS[m].levels[l];if(!unlocked(P(),MODS[m],l))return;if(L.final)startLevel(m,l);else go('learn',{m,l})},
 extra:()=>go('learn',{m:S.m,l:S.l,extra:true}),play:()=>startLevel(V.m,V.l,V.extra),
 sp:(d,el)=>{const x=LEARN[+d.k];speak(x.sp);el.classList.remove('jump');void el.offsetWidth;el.classList.add('jump')},
 replay:()=>{qStop();sayQ()},
 quit:()=>dialog(`<h2>Berhenti main?</h2><p class="muted">Markah yang sudah dikumpul tetap disimpan.</p><div class="row" style="justify-content:center;margin-top:12px"><button class="btn ghost sm" data-act="closeDlg">Teruskan main</button><button class="btn pink" data-act="quitYes">Berhenti</button></div>`),
 quitYes:()=>{closeDlg();const p=P();p.st[MODS[S.m].id].time+=Math.round((Date.now()-S.t0)/1000);save();go('map',{m:S.m})},
 pick:(d,el)=>{if(QS.done)return;const o=Q.opts[+d.i];if(o.v===Q.ans){el.classList.add('right');good(el);finishQ(QS.tries?'half':'ok')}else{el.classList.add('wrong');el.disabled=true;wrongTry(el)}},
 tile:d=>{if(QS.done)return;SFX.tap();QS.pick.push(+d.k);$('#area').innerHTML=area()},untile:d=>{if(QS.done)return;QS.pick.splice(+d.j,1);$('#area').innerHTML=area()},undo:()=>{if(QS.done)return;QS.pick.pop();$('#area').innerHTML=area()},
 check:()=>{if(QS.done)return;const got=QS.pick.map(k=>Q.tiles[k].t),ok=got.length===Q.ans.length&&got.every((t,i)=>t===Q.ans[i]);const sl=$('.slots');
  if(ok){sl.querySelectorAll('.tile').forEach(t=>t.classList.add('right'));good(sl);finishQ(QS.tries?'half':'ok')}else{QS.pick=[];const first=QS.tries<1;wrongTry(sl);if(first)setTimeout(()=>{if(!QS.done)$('#area').innerHTML=area()},450)}},
 mL:(d,el)=>matchTap('L',+d.k,el),mR:(d,el)=>matchTap('R',+d.k,el),
 col:d=>{if(QS.done)return;QS.tree[+d.i]=0;QS.basket.push(1);SFX.tap();$('#area').innerHTML=area()},
 uncol:()=>{if(QS.done)return;QS.basket.pop();const i=QS.tree.indexOf(0);if(i>=0)QS.tree[i]=1;$('#area').innerHTML=area()},
 colDone:(d,el)=>{if(QS.done)return;if(QS.basket.length===Q.n){good($('.basket'));finishQ(QS.tries?'half':'ok')}else{const msg=QS.basket.length<Q.n?'Belum cukup. Tambah lagi!':'Terlebih! Keluarkan sedikit.';if(QS.tries<1){speak(msg)}wrongTry($('.basket'));if(!QS.done){QS.tree=Array(Q.total).fill(1);QS.basket=[];$('#area').innerHTML=area()}}},
 rewards:()=>go('rewards'),library:()=>go('library'),surah:d=>go('surah',{i:+d.i}),
 buy:d=>{const p=P(),c=ch(d.id);if(p.coins<c.price)return;p.coins-=c.price;p.owned.push(c.id);p.av=c.id;save();SFX.coin();burst(innerWidth/2,innerHeight/2,80,true);speak(`Tahniah! ${c.nm} kini kawan baharu kamu.`);render()},
 useAv:d=>{P().av=d.id;save();render()},
 gate,pdf:makePDF,
 vtest:d=>{const v=DB.set.voice;DB.set.voice=true;speak({ms:[['Selamat datang.','ms'],['A','msL'],['ayam','ms'],['B','msL'],['bola','ms'],['ba, bi, bu, be, bo. kereta.','ms']],en:[['A','en'],['B','en'],['C','en'],['apple. How are you?','en']],ar:[['أَلِف','ar'],['بَاء','ar'],['تَاء','ar'],['أَسَدٌ. شُكْرًا','ar']]}[d.l]);DB.set.voice=v},
 delProf:()=>dialog(`<h2>Padam profil?</h2><p class="muted">Semua rekod murid ini akan dipadam dan tidak boleh dikembalikan.</p><div class="row" style="justify-content:center;margin-top:12px"><button class="btn ghost sm" data-act="closeDlg">Batal</button><button class="btn pink" data-act="delYes">Padam</button></div>`),
 delYes:()=>{DB.profiles=DB.profiles.filter(x=>x.id!==V.id);if(DB.cur===V.id)DB.cur=null;save();closeDlg();go(DB.profiles.length?'dash':'profiles',{id:DB.profiles[0]?.id})},
 qone:d=>{QP=null;const s=+d.s,a=+d.a;qPlayList([[s,a]])},
 qall:()=>{if(QP){qStop();return}const list=[];(V.qix||[]).forEach(ix=>{const s=QURAN[ix];if(s.n!==1)list.push([1,1,true,s.n]);s.ayat.forEach((_,i)=>list.push([s.n,i+1]))});qPlayListB(list)}, // basmalah dimainkan daripada audio Al-Fatihah ayat 1
 qrep:d=>{REP=+d.v;document.querySelectorAll('[data-act=qrep]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===d.v))},
 qfollow:()=>{FOLLOW=!FOLLOW;rerenderQ()},qhide:()=>{HIDE=!HIDE;rerenderQ()},qtr:()=>{TR=!TR;rerenderQ()},
 reveal:(d,el)=>{const r=el.closest('.ay');if(r)r.classList.toggle('hide')}
};
function rerenderQ(){qStop();render()}
function qPlayListB(list){qStop();QP={list:list.map(x=>x),pos:0,rep:REP};const b=$('#qplay');if(b)b.innerHTML=I.stop+' Henti';qStepB()}
function qStepB(){if(!QP)return;const tok=qTok;if(QP.pos>=QP.list.length){qStop();return}const [s,a,basm,host]=QP.list[QP.pos];
 document.querySelectorAll('.ay.now,.basm.now').forEach(e=>e.classList.remove('now'));const el=document.getElementById(basm?`b-${host}`:`ay-${s}-${a}`);if(el){el.classList.add('now');el.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'})}
 const st=$('#qstat');if(st)st.textContent=basm?'Bismillah…':'Dengar dengan teliti…';
 playAyah(s,a,()=>{if(tok!==qTok||!QP)return;if(!basm)QP.rep--;const gap=FOLLOW&&!basm?Math.min(9000,(QA.duration||4)*1000+900):500;if(FOLLOW&&!basm&&st)st.textContent='Giliran kamu! Ikut baca ayat ini…';
  if(basm||QP.rep<=0){QP.pos++;QP.rep=REP}setTimeout(()=>{if(tok===qTok)qStepB()},gap)})}
function matchTap(side,k,el){if(QS.done||QS.matched.includes(k))return;SFX.tap();
 if(!QS.sel||QS.sel.side===side){document.querySelectorAll('.match .sel').forEach(b=>b.classList.remove('sel'));QS.sel={side,k,el};el.classList.add('sel');return}
 const o=QS.sel;QS.sel=null;o.el.classList.remove('sel');
 if(o.k===k){QS.matched.push(k);[o.el,el].forEach(b=>{b.classList.add('right');b.disabled=true});SFX.ok();burst(...center(el),18);
  if(QS.matched.length===Q.pairs.length){good($('.match'));finishQ(QS.errs<=1?'ok':QS.errs<=3?'half':'no')}}
 else{QS.errs++;bad(el);bad(o.el);toast(tt('Cuba lagi!','Try again!'),true)}}

document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t||t.disabled)return;if(!gest){gest=true;ac();startMusic()}const f=ACT[t.dataset.act];if(f){e.preventDefault();f(t.dataset,t)}});
modal.addEventListener('click',e=>{if(e.target===modal)closeDlg()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('on'))closeDlg()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopSpeak()}});
/* tanda twinkle latar */
const bg=$('#bg');for(let i=0;i<18;i++){const b=document.createElement('b');b.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${-Math.random()*3}s;transform:scale(${.5+Math.random()})`;bg.appendChild(b)}

if(P())go('home');else go('profiles');
}
