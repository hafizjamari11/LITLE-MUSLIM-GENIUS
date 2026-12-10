/* =========================================================
   LITTLE MUSLIM GENIUS – KANDUNGAN PEMBELAJARAN
   Semua soalan dijana daripada data di bawah. Ubah/tambah
   perkataan di sini tanpa menyentuh enjin permainan (app.js).
   ========================================================= */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R = {
  sh(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},
  pick:a=>a[Math.random()*a.length|0],
  int:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),
  take(a,n,ex=[]){return R.sh(a.filter(x=>!ex.includes(x))).slice(0,n)},
  uniq(a){return [...new Set(a)]}
};

/* ---------- Pembina soalan ---------- */
// say: arahan suara (string BM atau [[teks,bahasa],...]); speak: bunyi yang boleh diulang
function C(say,prompt,ans,dis,o={}){
  const f=o.f||(v=>esc(v)); const vals=R.sh([ans,...R.uniq(dis.filter(d=>String(d)!==String(ans)))]);
  return {type:'choice',say,prompt,ans:String(ans),opts:vals.map(v=>({v:String(v),h:f(v)})),oc:o.oc||'',n:o.n||(vals.length>=4?4:vals.length),speak:o.speak,timer:o.timer};
}
function B(say,prompt,items,o={}){ // susun
  const tiles=items.map((t,i)=>({t,i})).concat((o.extra||[]).map((t,j)=>({t,i:100+j})));
  return {type:'build',say,prompt,ans:items,tiles:R.sh(tiles),qr:!!o.qr,sep:o.sep??'',speak:o.speak};
}
function M(say,pairs,o={}){return {type:'match',say,pairs:pairs.map((p,k)=>({a:p[0],b:p[1],k})),lc:o.lc||'',rc:o.rc||''}}
function K(say,item,n,total,word){return {type:'collect',say,item,n,total,word}}

/* ---------- Visual kecil ---------- */
const EAR='<div class="emoji" aria-hidden="true">🎧</div>';
const big=(t,c='')=>`<div class="bigt ${c}">${esc(t)}</div>`;
const mid=(t,c='')=>`<div class="mid ${c}">${t}</div>`;
const emo=e=>`<div class="emoji">${e}</div>`;
const objs=(e,n,gone=0,fs)=>`<div class="objs"${fs?` style="font-size:${fs}px"`:''}>${Array.from({length:n},(_,i)=>`<span class="${i>=n-gone?'gone':''}" style="animation-delay:${i*40}ms">${e}</span>`).join('')}</div>`;
const pic=(e,w)=>`<span class="em">${e}</span><small>${esc(w)}</small>`;
const sw=c=>`<span class="swatch" style="background:${c}"></span>`;
function near(n,lo,hi,k=3){const s=new Set();let g=0;while(s.size<k&&g++<200){const d=n+R.pick([-3,-2,-1,1,2,3,10,-10]);if(d>=lo&&d<=hi&&d!==n)s.add(d)}return [...s]}

/* =================== BAHASA MELAYU =================== */
const BM_ABC=[['A','Ayam','🐔'],['B','Bola','⚽'],['C','Cawan','☕'],['D','Dadu','🎲'],['E','Epal','🍎'],['F','Feri','⛴️'],['G','Gajah','🐘'],['H','Harimau','🐯'],['I','Ikan','🐟'],['J','Jam','⏰'],['K','Kereta','🚗'],['L','Lampu','💡'],['M','Mata','👁️'],['N','Nanas','🍍'],['O','Oren','🍊'],['P','Pisang','🍌'],['Q','Quran','📖'],['R','Rumah','🏠'],['S','Susu','🥛'],['T','Topi','🧢'],['U','Ular','🐍'],['V','Van','🚐'],['W','Wau','🪁'],['X','Xilofon','🎶'],['Y','Yoyo','🪀'],['Z','Zirafah','🦒']];
// Nama huruf A–Z disebut dengan suara Bahasa Inggeris (sebutan sekolah Malaysia: ei, bi, si…)
const LN={A:'ei',B:'bi',C:'si',D:'di',E:'i',F:'ef',G:'ji',H:'eic',I:'ai',J:'je',K:'ke',L:'el',M:'em',N:'en',O:'o',P:'pi',Q:'kiu',R:'ar',S:'es',T:'ti',U:'yu',V:'vi',W:'dabel yu',X:'eks',Y:'wai',Z:'zed'};
const VOW=['A','E','I','O','U'], CONS=BM_ABC.map(x=>x[0]).filter(x=>!VOW.includes(x));
const SK={B:['BA','BI','BU','BE','BO'],C:['CA','CI','CU','CE','CO'],D:['DA','DI','DU','DE','DO']};
const ALLSK=[...SK.B,...SK.C,...SK.D];
const BMW=[{w:'BUKU',s:['BU','KU'],e:'📚'},{w:'BOLA',s:['BO','LA'],e:'⚽'},{w:'AYAM',s:['A','YAM'],e:'🐔'},{w:'MATA',s:['MA','TA'],e:'👁️'},{w:'SUSU',s:['SU','SU'],e:'🥛'},{w:'KERETA',s:['KE','RE','TA'],e:'🚗'},{w:'IKAN',s:['I','KAN'],e:'🐟'},{w:'BAJU',s:['BA','JU'],e:'👕'},{w:'KUDA',s:['KU','DA'],e:'🐴'},{w:'TOPI',s:['TO','PI'],e:'🧢'},{w:'RUMAH',s:['RU','MAH'],e:'🏠'},{w:'EPAL',s:['E','PAL'],e:'🍎'}];
const CORE6=BMW.slice(0,6);
const BM_CLOZE=[['Adik minum','SUSU',''],['Ali membaca','BUKU',''],['Abang menendang','BOLA',''],['Ayah memandu','KERETA',''],['Kucing makan','IKAN',''],['Saya melihat dengan','MATA',''],['Adik memakai','BAJU','baharu'],['Ibu memberi makan','AYAM','']];
const BM_SENT=[['Ini','bola','saya'],['Adik','minum','susu'],['Ali','membaca','buku'],['Ayam','makan','jagung'],['Ayah','memandu','kereta'],['Saya','suka','membaca']];
const sylSay=s=>s.toLowerCase();
const wpic=w=>{const o=BMW.find(z=>z.w===w);return pic(o.e,o.w)};

const BM={id:'bm',name:'Dunia Membaca',sub:'Bahasa Melayu',badge:'Reading Star',c1:'#ffa0c4',c2:'#ff7a8a',glyph:'Aa',levels:[
 {t:'Huruf A hingga Z',learn:()=>BM_ABC.map(([L,w,e])=>({big:L,emo:e,sub:`${L} untuk ${w}`,sp:[[L,'en'],[w.toLowerCase(),'ms']]})),
  gen:()=>R.sh(BM_ABC.filter(x=>x[0]!=='X')).slice(0,8).map((x,i)=>{const [L,w,e]=x,o=R.take(BM_ABC.filter(z=>z[0]!=='X'),3,[x]);
   if(i%3===0)return C([['Dengar dan tekan huruf yang betul.','ms'],[L,'en']],EAR,L,o.map(z=>z[0]),{speak:[[L,'en']]});
   if(i%3===1)return C([['Gambar manakah bermula dengan huruf','ms'],[L,'en']],big(L),w,o.map(z=>z[1]),{f:v=>{const z=BM_ABC.find(q=>q[1]===v);return pic(z[2],z[1])}});
   return C(`${w.toLowerCase()} bermula dengan huruf apa?`,emo(e),L,o.map(z=>z[0]),{speak:[[w.toLowerCase(),'ms']]});})},
 {t:'Huruf vokal & konsonan',learn:()=>[...VOW.map(L=>({big:L,sub:'Vokal',sp:[[L,'en'],['huruf vokal','ms']]})),...R.take(CONS,5).map(L=>({big:L,sub:'Konsonan',sp:[[L,'en'],['huruf konsonan','ms']]}))],
  gen:()=>Array.from({length:8},(_,i)=>{
   if(i%3===0)return C('Tekan huruf vokal.',mid('Huruf vokal: A E I O U ✨'),R.pick(VOW),R.take(CONS,3),{});
   if(i%3===1){const L=R.pick([...VOW,...CONS]);return C([['Huruf','ms'],[L,'en'],['ini huruf vokal atau konsonan?','ms']],big(L),VOW.includes(L)?'Vokal':'Konsonan',[VOW.includes(L)?'Konsonan':'Vokal'],{oc:'txt'})}
   return C('Tekan huruf konsonan.',mid('Cari yang bukan A E I O U'),R.pick(CONS),R.take(VOW,3),{});})},
 {t:'Suku kata BA BI BU BE BO',learn:()=>SK.B.map(s=>({big:s,sub:`B + ${s[1]}`,sp:[[sylSay(s),'ms']]})),
  gen:()=>Array.from({length:8},(_,i)=>{const s=R.pick(SK.B),o=R.take(SK.B,3,[s]);
   if(i%2===0)return C([['Dengar dan pilih suku kata.','ms'],[sylSay(s),'ms']],EAR,s,o,{speak:[[sylSay(s),'ms']]});
   return C('Gabungkan huruf ini. Apakah bunyinya?',`<div class="eq">B + ${s[1]} = ?</div>`,s,o,{});})},
 {t:'Suku kata CA–CO & DA–DO',learn:()=>[...SK.C,...SK.D].map(s=>({big:s,sub:`${s[0]} + ${s[1]}`,sp:[[sylSay(s),'ms']]})),
  gen:()=>Array.from({length:8},(_,i)=>{const L=i%2?'C':'D',s=R.pick(SK[L]),o=R.take(ALLSK,3,[s]);
   if(i%3===2)return C('Gabungkan huruf ini. Apakah bunyinya?',`<div class="eq">${L} + ${s[1]} = ?</div>`,s,o,{});
   return C([['Dengar dan pilih suku kata.','ms'],[sylSay(s),'ms']],EAR,s,o,{speak:[[sylSay(s),'ms']]});})},
 {t:'Padankan huruf & gambar',learn:()=>BM_ABC.slice(0,10).map(([L,w,e])=>({big:L,emo:e,sub:w,sp:[[L,'en'],[w.toLowerCase(),'ms']]})),
  gen:()=>Array.from({length:5},()=>M('Padankan huruf dengan gambar yang bermula dengan huruf itu.',R.take(BM_ABC.filter(x=>x[0]!=='X'),4).map(([L,w,e])=>[`<span>${L}</span>`,pic(e,w)])))},
 {t:'Dengar & pilih perkataan',learn:()=>BMW.slice(0,8).map(x=>({emo:x.e,big:x.w,small:1,sub:x.s.join(' - '),sp:[[x.w.toLowerCase(),'ms']]})),
  gen:()=>[...R.sh(CORE6),...R.take(BMW.slice(6),2)].map((x,i)=>{const o=R.take(BMW,3,[x]).map(z=>z.w);
   if(i%2===0)return C([['Dengar dan pilih perkataan yang betul.','ms'],[x.w.toLowerCase(),'ms']],EAR,x.w,o,{oc:'txt',speak:[[x.w.toLowerCase(),'ms']]});
   return C('Apakah nama gambar ini? Baca dan pilih.',emo(x.e),x.w,o,{oc:'txt'});})},
 {t:'Susun huruf jadi perkataan',learn:()=>CORE6.map(x=>({emo:x.e,big:x.w,small:1,sub:x.w.split('').join(' '),sp:[[x.w.toLowerCase(),'ms']]})),
  gen:()=>[...R.sh(CORE6),R.pick(BMW.slice(6))].map(x=>B([['Susun huruf menjadi perkataan','ms'],[x.w.toLowerCase(),'ms']],emo(x.e),x.w.split(''),{speak:[[x.w.toLowerCase(),'ms']]}))},
 {t:'Pilih suku kata yang betul',learn:()=>BMW.slice(0,8).map(x=>({emo:x.e,big:x.s.join('-'),small:1,sub:x.w,sp:[[x.s.map(sylSay).join(', ')+'. '+x.w.toLowerCase(),'ms']]})),
  gen:()=>R.sh(BMW).slice(0,8).map(x=>{const k=R.int(0,x.s.length-1),ans=x.s[k];const shown=x.s.map((s,j)=>j===k?'<span class="blank">?</span>':esc(s)).join(' - ');
   const pool=R.uniq([...ALLSK,...BMW.flatMap(z=>z.s)]).filter(s=>s!==ans);
   return C(`Lengkapkan perkataan ${x.w.toLowerCase()}. Pilih suku kata yang hilang.`,emo(x.e)+mid(shown),ans,R.take(pool,3),{speak:[[x.w.toLowerCase(),'ms']]});})},
 {t:'Lengkap & bina ayat',learn:()=>BM_CLOZE.slice(0,6).map(([a,w,b])=>({emo:BMW.find(z=>z.w===w).e,big:`${a} ${w.toLowerCase()} ${b}`.trim()+'.',small:1,sub:'Baca ayat',sp:[[`${a} ${w.toLowerCase()} ${b}`,'ms']]})),
  gen:()=>[...R.take(BM_CLOZE,4).map(([a,w,b])=>C('Lengkapkan ayat ini.',`${emo(BMW.find(z=>z.w===w).e)}${mid(`${esc(a)} <span class="blank">?</span> ${esc(b)}.`)}`,w,R.take(BMW.map(z=>z.w),2,[w]),{f:v=>wpic(v)})),
    ...R.take(BM_SENT,3).map(s=>B([['Susun perkataan menjadi ayat.','ms'],[s.join(' '),'ms']],EAR,s,{sep:' ',speak:[[s.join(' '),'ms']]}))]},
 {t:'Ujian Akhir Dunia Membaca',final:true}
]};

/* =================== MATEMATIK =================== */
const NW1=['','satu','dua','tiga','empat','lima','enam','tujuh','lapan','sembilan'];
function NW(n){if(n===100)return'seratus';if(n<10)return NW1[n];if(n===10)return'sepuluh';if(n===11)return'sebelas';if(n<20)return NW1[n-10]+' belas';const t=Math.floor(n/10),u=n%10;return(t===1?'sepuluh':NW1[t]+' puluh')+(u?' '+NW1[u]:'')}
const CNT=['🍎','🍌','⭐','🐟','🎈','🍓','🐤','🌸','🍊','⚽','🧁','🦋'];
const CNTN={'🍎':'epal','🍌':'pisang','⭐':'bintang','🐟':'ikan','🎈':'belon','🍓':'strawberi','🐤':'anak ayam','🌸':'bunga','🍊':'oren','⚽':'bola','🧁':'kek cawan','🦋':'rama-rama'};
const SHP={'bulatan':'<svg class="shape" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#ff8fb1"/><ellipse cx="36" cy="30" rx="16" ry="8" fill="#fff" opacity=".55" transform="rotate(-30 36 30)"/></svg>',
 'segi tiga':'<svg class="shape" viewBox="0 0 100 100"><polygon points="50,10 92,88 8,88" fill="#ffc861" stroke="#ffc861" stroke-width="10" stroke-linejoin="round"/><ellipse cx="44" cy="40" rx="10" ry="5" fill="#fff" opacity=".55" transform="rotate(-60 44 40)"/></svg>',
 'segi empat sama':'<svg class="shape" viewBox="0 0 100 100"><rect x="8" y="8" width="84" height="84" rx="10" fill="#6ec8ff"/><ellipse cx="32" cy="24" rx="18" ry="7" fill="#fff" opacity=".55"/></svg>',
 'segi empat tepat':'<svg class="shape" viewBox="0 0 140 100"><rect x="6" y="18" width="128" height="64" rx="10" fill="#7ee0b0"/><ellipse cx="36" cy="32" rx="22" ry="6" fill="#fff" opacity=".55"/></svg>'};
const SHN=Object.keys(SHP);
const SHO=[['🕰️','Jam dinding','bulatan'],['🍕','Sepotong piza','segi tiga'],['📺','Televisyen','segi empat tepat'],['🎲','Dadu','segi empat sama'],['🍪','Biskut','bulatan'],['🚪','Pintu','segi empat tepat'],['⚽','Bola','bulatan'],['🧀','Sepotong keju','segi tiga']];
const SHOP=[['⚽','bola',4],['📚','buku',3],['🍎','epal',2],['🧃','jus',2],['🧸','teddy',5],['✏️','pensel',1],['🍌','pisang',1],['🎈','belon',2]];
const grp=(e,n)=>`<span class="objs" style="font-size:24px;gap:2px 4px">${Array(n).fill(`<span>${e}</span>`).join('')}</span>`;
function mCount(lo,hi,timer){const n=R.int(lo,hi),e=R.pick(CNT);return C(`Berapakah bilangan ${CNTN[e]} dalam gambar?${timer?' Cepat, kira sebelum masa tamat!':''}`,objs(e,n),n,near(n,1,Math.max(hi+3,10)),{timer})}
function mAdd(max){const a=R.int(1,max-1),b=R.int(1,max-a),e=R.pick(CNT);return C(`${NW(a)} tambah ${NW(b)}, sama dengan berapa?`,`<div class="groups">${objs(e,a,0,34)}<div class="eq">+</div>${objs(e,b,0,34)}</div><div class="eq">${a} + ${b} = ?</div>`,a+b,near(a+b,0,20))}
function mSub(max){const a=R.int(3,max),b=R.int(1,a-1),e=R.pick(CNT);return C(`${NW(a)} tolak ${NW(b)}, tinggal berapa?`,`${objs(e,a,b,34)}<div class="eq">${a} − ${b} = ?</div>`,a-b,near(a-b,0,20))}
function mShop(){if(Math.random()<.5){const [e,nm,p]=R.pick(SHOP),have=R.pick([5,10]);return C(`Adam ada ${NW(have)} ringgit. Dia membeli ${nm} berharga ${NW(p)} ringgit. Berapakah baki duitnya?`,`${emo(e)}<div class="eq">RM${have} − RM${p} = ?</div>`,have-p,near(have-p,0,10),{f:v=>'RM'+v})}
 const [a,b]=R.take(SHOP,2);return C(`Aisyah membeli ${a[1]} dan ${b[1]}. Berapakah jumlah harganya?`,`<div class="groups"><div>${emo(a[0])}<div class="count">RM${a[2]}</div></div><div class="eq">+</div><div>${emo(b[0])}<div class="count">RM${b[2]}</div></div></div>`,a[2]+b[2],near(a[2]+b[2],1,12),{f:v=>'RM'+v})}
function mPat(){const st=R.pick([1,2,5,10]),s=R.int(1,st===10?3:9)*st,arr=[0,1,2,3,4].map(i=>s+i*st),k=R.int(2,4);return C('Lengkapkan pola nombor ini.',mid(arr.map((v,i)=>i===k?'<span class="blank">?</span>':v).join(' , ')),arr[k],near(arr[k],0,120))}
const MT={id:'mt',name:'Dunia Nombor',sub:'Matematik',badge:'Math Genius',c1:'#8fd8ff',c2:'#6f7dff',glyph:'123',levels:[
 {t:'Nombor 1 hingga 10',learn:()=>Array.from({length:10},(_,i)=>({big:String(i+1),sub:NW(i+1),objs:['⭐',i+1],sp:[[NW(i+1),'ms']]})),
  gen:()=>Array.from({length:8},(_,i)=>{const n=R.int(1,10);
   if(i%3===0)return mCount(1,10);
   if(i%3===1)return C([['Dengar dan tekan nombor','ms'],[NW(n),'ms']],EAR,n,near(n,1,10),{speak:[[NW(n),'ms']]});
   const e=R.pick(CNT);return C(`Kumpulan manakah ada ${NW(n)} ${CNTN[e]}?`,big(String(n)),n,near(n,1,10,2),{f:v=>grp(e,+v),n:3});})},
 {t:'Membilang objek',learn:()=>[3,5,7,8,10].map(n=>{const e=R.pick(CNT);return{objs:[e,n],big:String(n),small:1,sub:`${NW(n)} ${CNTN[e]}`,sp:[[`${NW(n)} ${CNTN[e]}`,'ms']]}}),
  gen:()=>[mCount(5,12),mCount(4,12,15),{...K('',...(()=>{const n=R.int(3,6);return['🍎',n,n+R.int(2,4),'epal']})())},mCount(6,15,15),mCount(3,9),K('','🍊',R.int(4,7),9,'oren'),mCount(8,15,20),mCount(5,10)].map(q=>{if(q.type==='collect')q.say=`Masukkan ${NW(q.n)} ${q.word} ke dalam bakul, kemudian tekan Siap.`;return q})},
 {t:'Nombor 11 hingga 100',learn:()=>[10,20,30,40,50,60,70,80,90,100].map(n=>({big:String(n),sub:NW(n),sp:[[NW(n),'ms']]})),
  gen:()=>Array.from({length:8},(_,i)=>{const n=R.int(11,99),rev=+String(n).split('').reverse().join('');const dis=R.uniq([rev,n+10>99?n-10:n+10,n+1,n-1].filter(v=>v!==n&&v>0&&v<=100)).slice(0,3);
   if(i%4===0)return C([['Dengar dan tekan nombor','ms'],[NW(n),'ms']],EAR,n,dis,{speak:[[NW(n),'ms']]});
   if(i%4===1)return C('Baca perkataan ini. Nombor manakah ia?',mid(NW(n)),n,dis);
   if(i%4===2)return C(`Apakah nombor selepas ${NW(n)}?`,mid(`${n} , <span class="blank">?</span>`),n+1,[n-1,n+2,n+10].filter(v=>v<=100));
   return C(`Apakah nombor sebelum ${NW(n)}?`,mid(`<span class="blank">?</span> , ${n}`),n-1,[n+1,n-2,n-10].filter(v=>v>0));})},
 {t:'Nilai nombor & perbandingan',learn:()=>[[12,15],[8,3],[20,9]].map(([a,b])=>({big:`${Math.max(a,b)} > ${Math.min(a,b)}`,small:1,sub:`${Math.max(a,b)} lebih besar daripada ${Math.min(a,b)}`,sp:[[`${NW(Math.max(a,b))} lebih besar daripada ${NW(Math.min(a,b))}`,'ms']]})),
  gen:()=>Array.from({length:8},(_,i)=>{let a=R.int(1,30),b=R.int(1,30);while(b===a)b=R.int(1,30);
   if(i===0){a=12;b=15}
   if(i%3===0)return C(`Nombor manakah lebih besar: ${NW(a)} atau ${NW(b)}?`,mid(`${a} &nbsp;atau&nbsp; ${b}`),Math.max(a,b),[Math.min(a,b)]);
   if(i%3===1)return C(`Nombor manakah lebih kecil: ${NW(a)} atau ${NW(b)}?`,mid(`${a} &nbsp;atau&nbsp; ${b}`),Math.min(a,b),[Math.max(a,b)]);
   const e=R.pick(CNT),x=R.int(2,9);let y=R.int(2,9);while(y===x)y=R.int(2,9);const more=Math.random()<.5;
   return C(`Kumpulan manakah lebih ${more?'banyak':'sedikit'}?`,mid(more?'Lebih banyak?':'Lebih sedikit?'),'g'+(more?Math.max(x,y):Math.min(x,y)),['g'+(more?Math.min(x,y):Math.max(x,y))],{f:v=>grp(e,+v.slice(1))});})},
 {t:'Operasi tambah',learn:()=>[[1,1],[2,3],[5,3],[4,4]].map(([a,b])=>({big:`${a} + ${b} = ${a+b}`,small:1,objs:['🍎',a+b],sub:`${NW(a)} tambah ${NW(b)} sama dengan ${NW(a+b)}`,sp:[[`${NW(a)} tambah ${NW(b)} sama dengan ${NW(a+b)}`,'ms']]})),
  gen:()=>[C('Lima tambah tiga, sama dengan berapa?',`<div class="groups">${objs('🍎',5,0,34)}<div class="eq">+</div>${objs('🍎',3,0,34)}</div><div class="eq">5 + 3 = ?</div>`,8,[7,9,6]),...Array.from({length:7},(_,i)=>mAdd(i<4?10:20))]},
 {t:'Operasi tolak',learn:()=>[[5,2],[9,4],[7,3]].map(([a,b])=>({big:`${a} − ${b} = ${a-b}`,small:1,objs:['🎈',a-b],sub:`${NW(a)} tolak ${NW(b)} tinggal ${NW(a-b)}`,sp:[[`${NW(a)} tolak ${NW(b)} tinggal ${NW(a-b)}`,'ms']]})),
  gen:()=>[C('Sembilan tolak empat, tinggal berapa?',`${objs('🎈',9,4,34)}<div class="eq">9 − 4 = ?</div>`,5,[4,6,3]),...Array.from({length:7},(_,i)=>mSub(i<4?10:15))]},
 {t:'Bentuk asas',learn:()=>SHN.map(s=>({shape:s,sub:s,sp:[[s,'ms']]})),
  gen:()=>Array.from({length:8},(_,i)=>{const s=R.pick(SHN);
   if(i%3===0)return C('Apakah nama bentuk ini?',SHP[s],s,R.take(SHN,3,[s]),{oc:'txt'});
   if(i%3===1)return C(`Tekan bentuk ${s}.`,mid(esc(s)),s,R.take(SHN,3,[s]),{f:v=>SHP[v],speak:[[s,'ms']]});
   const o=R.pick(SHO);return C(`${o[1]}. Apakah bentuknya?`,emo(o[0])+`<div class="count">${o[1]}</div>`,o[2],R.take(SHN,2,[o[2]]),{f:v=>SHP[v]+`<small>${v}</small>`});})},
 {t:'Pola & urutan nombor',learn:()=>[[2,4,6,8],[5,10,15,20],[10,20,30,40]].map(a=>({big:a.join(', '),small:1,sub:`Tambah ${a[1]-a[0]} setiap kali`,sp:[[a.map(NW).join(', '),'ms']]})),
  gen:()=>[mPat(),mPat(),B('Susun nombor daripada yang paling kecil kepada yang paling besar.',mid('Kecil ➜ Besar'),R.take(Array.from({length:20},(_,i)=>i+1),4).sort((a,b)=>a-b).map(String),{sep:' '}),mPat(),
    (()=>{const [x,y]=R.take(['🍎','🍌','⭐','🌸','🐟'],2);const seq=[x,y,x,y,x];return C('Apakah gambar seterusnya dalam pola ini?',`<div class="objs">${seq.map(s=>`<span>${s}</span>`).join('')}<span class="blank">?</span></div>`,y,[x,R.pick(['🎈','🍓'])],{f:v=>`<span class="em">${v}</span>`})})(),
    B('Susun nombor mengikut urutan.',mid('Kecil ➜ Besar'),R.take(Array.from({length:50},(_,i)=>i+1),5).sort((a,b)=>a-b).map(String),{sep:' '}),mPat()]},
 {t:'Kedai & cabaran masa',learn:()=>SHOP.slice(0,5).map(([e,nm,p])=>({emo:e,big:'RM'+p,small:1,sub:nm,sp:[[`${nm}, ${NW(p)} ringgit`,'ms']]})),
  gen:()=>[mShop(),mShop(),K('','🍓',R.int(5,8),10,'strawberi'),mCount(6,14,12),mShop(),mAdd(10),mSub(10),mCount(8,15,15)].map(q=>{if(q.type==='collect')q.say=`Bantu Aisyah! Masukkan ${NW(q.n)} ${q.word} ke dalam bakul.`;return q})},
 {t:'Ujian Akhir Dunia Nombor',final:true}
]};

/* =================== BAHASA INGGERIS =================== */
const EN_ABC=[['A','apple','🍎'],['B','ball','⚽'],['C','cat','🐱'],['D','dog','🐶'],['E','egg','🥚'],['F','fish','🐟'],['G','grapes','🍇'],['H','hat','🎩'],['I','ice cream','🍦'],['J','juice','🧃'],['K','kite','🪁'],['L','lion','🦁'],['M','moon','🌙'],['N','nest','🪺'],['O','orange','🍊'],['P','pen','🖊️'],['Q','queen','👸'],['R','rabbit','🐰'],['S','sun','☀️'],['T','tree','🌳'],['U','umbrella','☂️'],['V','van','🚐'],['W','watch','⌚'],['X','fox','🦊'],['Y','yo-yo','🪀'],['Z','zebra','🦓']];
const EN_NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const EN_COL=[['red','#ff4d5e'],['blue','#3d8bff'],['yellow','#ffd23f'],['green','#2fc26b'],['orange','#ff9a3d'],['purple','#9b5cff'],['pink','#ff8fc8'],['brown','#9a6234'],['black','#2a2a2a'],['white','#ffffff']];
const EN_ANI=[['cat','🐱'],['dog','🐶'],['cow','🐄'],['chicken','🐔'],['duck','🦆'],['fish','🐟'],['bird','🐦'],['elephant','🐘'],['lion','🦁'],['monkey','🐒'],['rabbit','🐰'],['horse','🐴']];
const EN_FRU=[['apple','🍎'],['banana','🍌'],['orange','🍊'],['grapes','🍇'],['mango','🥭'],['watermelon','🍉'],['pineapple','🍍'],['strawberry','🍓'],['pear','🍐'],['coconut','🥥']];
const EN_BODY=[['eye','👁️'],['ear','👂'],['nose','👃'],['mouth','👄'],['hand','✋'],['foot','🦶'],['tooth','🦷'],['leg','🦵']];
const EN_FAM=[['mother','👩'],['father','👨'],['brother','👦'],['sister','👧'],['grandmother','👵'],['grandfather','👴'],['baby','👶']];
const EN_QA=[['How are you?','I am fine, thank you.',['I am six years old.','Goodbye!','It is red.']],['What is your name?','My name is Aisyah.',['I am fine.','This is my father.','Good night!']],['How old are you?','I am six years old.',['My name is Adam.','It is a cat.','Thank you!']],['What is this? 🍎','It is an apple.',['It is a dog.','I am fine.','It is blue.']],['What colour is this? 🔴','It is red.',['It is green.','It is a ball.','I am six years old.']],['Who is she? 👩','This is my mother.',['This is my father.','It is a cat.','Good morning!']]];
const EN_SIT=[['☀️','Pagi-pagi bertemu cikgu. Kita ucapkan?','Good morning!'],['🌙','Sebelum tidur. Kita ucapkan?','Good night!'],['🎁','Kawan beri hadiah. Kita ucapkan?','Thank you!'],['👋','Mahu pulang ke rumah. Kita ucapkan?','Goodbye!']];
const EN_SPELL=[['CAT','🐱'],['DOG','🐶'],['SUN','☀️'],['PEN','🖊️'],['HAT','🎩'],['EGG','🥚'],['FISH','🐟'],['BALL','⚽'],['COW','🐄'],['BUS','🚌']];
const EN_CL=[['This is my','👩','mother',['father','cat','red']],['This is my','👨','father',['mother','fish','blue']],['The apple is','🍎','red',['blue','green','black']],['The banana is','🍌','yellow',['red','purple','black']],['I see with my','👁️','eyes',['ears','nose','hands']],['I hear with my','👂','ears',['eyes','feet','mouth']],['It is a','🐶','dog',['cat','cow','duck']],['I have two','✋✋','hands',['eyes','dogs','apples']]];
function enVocab(list,label){return {learn:()=>list.map(([w,e])=>({emo:e,big:w,small:1,sp:[[w,'en']]})),
  gen:()=>R.take(list,8).map((x,i)=>{const [w,e]=x,o=R.take(list,3,[x]);
   if(i%2===0)return C([['Dengar dan pilih gambar.','ms'],[w,'en']],EAR,w,o.map(z=>z[0]),{f:v=>`<span class="em">${list.find(z=>z[0]===v)[1]}</span>`,speak:[[w,'en']]});
   return C([['Apakah ini dalam Bahasa Inggeris?','ms'],['What is this?','en']],emo(e),w,o.map(z=>z[0]),{oc:'txt',speak:[[w,'en']]});})}}
const EN={id:'en',name:'English World',sub:'Bahasa Inggeris',badge:'English Hero',c1:'#7ff0c8',c2:'#2fbfd6',glyph:'ABC',levels:[
 {t:'Alphabet A–Z',learn:()=>EN_ABC.map(([L,w,e])=>({big:L,emo:e,sub:L==='X'?'fox (x di hujung)':`${L} for ${w}`,sp:[[L==='X'?'X, as in fox':`${L}. ${L} for ${w}`,'en']]})),
  gen:()=>R.take(EN_ABC.filter(x=>x[0]!=='X'),8).map((x,i)=>{const [L,w,e]=x,o=R.take(EN_ABC.filter(z=>z[0]!=='X'),3,[x]);
   if(i%3===0)return C([['Dengar dan tekan huruf.','ms'],[L,'en']],EAR,L,o.map(z=>z[0]),{speak:[[L,'en']]});
   if(i%3===1)return C([['Huruf ini untuk gambar apa?','ms'],[`${L} is for?`,'en']],big(L),w,o.map(z=>z[1]),{f:v=>`<span class="em">${EN_ABC.find(z=>z[1]===v)[2]}</span>`});
   return C([['Apakah huruf pertama perkataan ini?','ms'],[w,'en']],emo(e),L,o.map(z=>z[0]),{speak:[[w,'en']]});})},
 {t:'Numbers 1–20',learn:()=>Array.from({length:20},(_,i)=>({big:String(i+1),sub:EN_NUM[i+1],sp:[[EN_NUM[i+1],'en']]})),
  gen:()=>Array.from({length:8},(_,i)=>{const n=R.int(1,20),o=near(n,1,20);
   if(i%3===0)return C([['Dengar dan tekan nombor.','ms'],[EN_NUM[n],'en']],EAR,n,o,{speak:[[EN_NUM[n],'en']]});
   if(i%3===1)return C([['Pilih perkataan yang betul.','ms'],['What number is this?','en']],big(String(n)),EN_NUM[n],o.map(v=>EN_NUM[v]),{oc:'txt'});
   const m=R.int(1,10),e=R.pick(CNT);return C([['Kira dan pilih.','ms'],['How many?','en']],objs(e,m),EN_NUM[m],near(m,1,12).map(v=>EN_NUM[v]),{oc:'txt'});})},
 {t:'Colours',learn:()=>EN_COL.map(([w,c])=>({sw:c,sub:w,sp:[[w,'en']]})),
  gen:()=>R.take(EN_COL,8).map((x,i)=>{const o=R.take(EN_COL,3,[x]);
   if(i%2===0)return C([['Apakah warna ini?','ms'],['What colour is this?','en']],sw(x[1]),x[0],o.map(z=>z[0]),{oc:'txt'});
   return C([['Dengar dan tekan warna.','ms'],[x[0],'en']],EAR,x[0],o.map(z=>z[0]),{f:v=>sw(EN_COL.find(z=>z[0]===v)[1]),speak:[[x[0],'en']]});})},
 {t:'Animals',...enVocab(EN_ANI)},
 {t:'Fruits',...enVocab(EN_FRU)},
 {t:'Body parts',...enVocab(EN_BODY)},
 {t:'Family members',learn:()=>EN_FAM.map(([w,e])=>({emo:e,big:`my ${w}`,small:1,sub:`This is my ${w}.`,sp:[[`This is my ${w}.`,'en']]})),
  gen:()=>R.take(EN_FAM,7).map((x,i)=>{const o=R.take(EN_FAM,3,[x]);
   if(i%2===0)return C([['Siapakah ini?','ms'],['Who is this?','en']],emo(x[1]),x[0],o.map(z=>z[0]),{oc:'txt',speak:[[x[0],'en']]});
   return C([['Lengkapkan ayat.','ms'],[`This is my ${x[0]}.`,'en']],emo(x[1])+mid('This is my <span class="blank">?</span>'),x[0],o.map(z=>z[0]),{oc:'txt'});}).concat([C([['Dengar dan pilih.','ms'],['This is my mother.','en']],EAR,'mother',['father','sister'],{f:v=>`<span class="em">${EN_FAM.find(z=>z[0]===v)[1]}</span>`,speak:[['This is my mother.','en']]})])},
 {t:'Greetings & sentences',learn:()=>[...EN_SIT.map(([e,,a])=>({emo:e,big:a,small:1,sp:[[a,'en']]})),...EN_QA.slice(0,3).map(([q,a])=>({big:q,small:1,sub:a,sp:[[q,'en'],[a,'en']]}))],
  gen:()=>[...R.sh(EN_QA).slice(0,5).map(([q,a,d])=>C([['Pilih jawapan yang betul.','ms'],[q.replace(/[^\x00-\x7F]/g,''),'en']],mid(esc(q)),a,R.take(d,2),{oc:'txt',n:3,speak:[[q.replace(/[^\x00-\x7F]/g,''),'en']]})),
    ...R.take(EN_SIT,3).map(([e,s,a])=>C(s,emo(e),a,R.take(EN_SIT.map(z=>z[2]),2,[a]),{oc:'txt',n:3}))]},
 {t:'Spell & complete',learn:()=>EN_SPELL.slice(0,6).map(([w,e])=>({emo:e,big:w,small:1,sub:w.split('').join(' - '),sp:[[w.toLowerCase()+'. '+w.split('').join(', ')+'.','en']]})),
  gen:()=>[...R.take(EN_SPELL,4).map(([w,e])=>B([['Eja perkataan ini.','ms'],['Spell '+w.toLowerCase(),'en']],emo(e),w.split(''),{speak:[[w.toLowerCase(),'en']]})),
    ...R.take(EN_CL,4).map(([s,e,a,d])=>C([['Lengkapkan ayat.','ms'],['Complete the sentence.','en']],emo(e)+mid(`${esc(s)} <span class="blank">?</span>.`),a,R.take(d,2),{oc:'txt',n:3}))]},
 {t:'Final Test English World',final:true}
]};

/* =================== BAHASA ARAB =================== */
const HIJ=[['ا','Alif','أَلِف'],['ب','Ba','بَاء'],['ت','Ta','تَاء'],['ث','Tsa','ثَاء'],['ج','Jim','جِيم'],['ح','Ha (ح)','حَاء'],['خ','Kho','خَاء'],['د','Dal','دَال'],['ذ','Zal','ذَال'],['ر','Ro','رَاء'],
 ['ز','Zai','زَاي'],['س','Sin','سِين'],['ش','Syin','شِين'],['ص','Sod','صَاد'],['ض','Dhod','ضَاد'],['ط','Tho','طَاء'],['ظ','Zho','ظَاء'],['ع','Ain','عَيْن'],['غ','Ghin','غَيْن'],
 ['ف','Fa','فَاء'],['ق','Qof','قَاف'],['ك','Kaf','كَاف'],['ل','Lam','لَام'],['م','Mim','مِيم'],['ن','Nun','نُون'],['و','Wau','وَاو'],['ه','Ha (ه)','هَاء'],['ي','Ya','يَاء']];
const NOJOIN='اددذرزو';
const AR_HAR=[['ب','b'],['ت','t'],['ج','j'],['د','d'],['ر','r'],['س','s'],['ك','k'],['ل','l'],['م','m'],['ن','n']];
const AR_MARK=[['َ','a','Baris atas'],['ِ','i','Baris bawah'],['ُ','u','Baris hadapan']];
const AR_NUM=[[1,'١','وَاحِدٌ','Wahid'],[2,'٢','اِثْنَانِ','Ithnan'],[3,'٣','ثَلَاثَةٌ','Thalathah'],[4,'٤','أَرْبَعَةٌ','Arba‘ah'],[5,'٥','خَمْسَةٌ','Khamsah'],[6,'٦','سِتَّةٌ','Sittah'],[7,'٧','سَبْعَةٌ','Sab‘ah'],[8,'٨','ثَمَانِيَةٌ','Thamaniyah'],[9,'٩','تِسْعَةٌ','Tis‘ah'],[10,'١٠','عَشَرَةٌ','‘Asyarah']];
const AR_COL=[['أَحْمَرُ','Merah','#ff4d5e'],['أَزْرَقُ','Biru','#3d8bff'],['أَخْضَرُ','Hijau','#2fc26b'],['أَصْفَرُ','Kuning','#ffd23f'],['أَبْيَضُ','Putih','#ffffff'],['أَسْوَدُ','Hitam','#2a2a2a']];
const AR_BODY=[['رَأْسٌ','Kepala','🧒'],['عَيْنٌ','Mata','👁️'],['أُذُنٌ','Telinga','👂'],['أَنْفٌ','Hidung','👃'],['فَمٌ','Mulut','👄'],['يَدٌ','Tangan','✋'],['رِجْلٌ','Kaki','🦵'],['سِنٌّ','Gigi','🦷']];
const AR_ANI=[['أَسَدٌ','Singa','🦁'],['قِطٌّ','Kucing','🐱'],['جَمَلٌ','Unta','🐪'],['فِيلٌ','Gajah','🐘'],['سَمَكٌ','Ikan','🐟'],['طَائِرٌ','Burung','🐦'],['أَرْنَبٌ','Arnab','🐰'],['بَقَرَةٌ','Lembu','🐄']];
const AR_FAM=[['أُمٌّ','Ibu','👩'],['أَبٌ','Ayah','👨'],['بَيْتٌ','Rumah','🏠'],['كِتَابٌ','Buku','📕'],['بَابٌ','Pintu','🚪'],['قَلَمٌ','Pen','🖊️']];
const AR_GREET=[['السَّلَامُ عَلَيْكُمْ','Assalamualaikum (salam sejahtera ke atas kamu)'],['وَعَلَيْكُمُ السَّلَامُ','Waalaikumussalam (jawapan salam)'],['صَبَاحُ الْخَيْرِ','Selamat pagi'],['مَسَاءُ الْخَيْرِ','Selamat petang'],['شُكْرًا','Terima kasih'],['عَفْوًا','Sama-sama'],['مَعَ السَّلَامَةِ','Selamat jalan']];
const arp=(w,e)=>`<span class="em">${e}</span>`;
function arLetters(set){return{learn:()=>set.map(([c,n,an])=>({big:c,cls:'ar',sub:n,sp:[[an,'ar']]})),
  gen:()=>R.take(set,8).map((x,i)=>{const o=R.take(HIJ,3,[x]).filter(z=>z[1].slice(0,2)!==x[1].slice(0,2)||z===x);
   if(i%2===0)return C([['Dengar dan tekan huruf yang betul.','ms'],[x[2],'ar']],EAR,x[0],o.map(z=>z[0]),{oc:'ar',speak:[[x[2],'ar']]});
   return C('Apakah nama huruf ini?',big(x[0],'ar'),x[1],o.map(z=>z[1]),{oc:'txt'});})}}
function arVocab(list){return{learn:()=>list.map(([a,m,e])=>({emo:e,big:a,cls:'ar',small:1,sub:m,sp:[[a,'ar']]})),
  gen:()=>R.take(list,8).map((x,i)=>{const o=R.take(list,3,[x]);
   if(i%2===0)return C(`Apakah ${x[1].toLowerCase()} dalam Bahasa Arab?`,emo(x[2]),x[0],o.map(z=>z[0]),{oc:'ar',speak:[[x[0],'ar']]});
   return C([['Dengar dan pilih gambar.','ms'],[x[0],'ar']],big(x[0],'ar'),x[0],o.map(z=>z[0]),{f:v=>arp(v,list.find(z=>z[0]===v)[2]),speak:[[x[0],'ar']]});})}}
const AR={id:'ar',name:'Alam Bahasa Arab',sub:'Bahasa Arab',badge:'Arabic Explorer',c1:'#ffd27a',c2:'#ff9466',glyph:'أ ب',levels:[
 {t:'Hijaiyah: Alif – Ro',...arLetters(HIJ.slice(0,10))},
 {t:'Hijaiyah: Zai – Ghin',...arLetters(HIJ.slice(10,19))},
 {t:'Hijaiyah: Fa – Ya',...arLetters(HIJ.slice(19))},
 {t:'Bentuk huruf bersambung',learn:()=>HIJ.filter(h=>!NOJOIN.includes(h[0])).slice(0,8).map(([c,n,an])=>({big:`${c}ـ  ـ${c}ـ  ـ${c}`,cls:'ar',small:1,sub:`${n}: awal • tengah • akhir`,sp:[[an,'ar']]})),
  gen:()=>R.take(HIJ.filter(h=>!NOJOIN.includes(h[0])),8).map((x,i)=>{const c=x[0],form=[`${c}ـ`,`ـ${c}ـ`,`ـ${c}`][i%3];
   return C('Bentuk huruf berubah bila bersambung. Ini huruf apa?',big(form,'ar')+`<div class="count">${['Di awal','Di tengah','Di akhir'][i%3]}</div>`,c,R.take(HIJ,3,[x]).map(z=>z[0]),{oc:'ar'});})},
 {t:'Baris atas, bawah & hadapan',learn:()=>R.take(AR_HAR,3).flatMap(([c,r])=>AR_MARK.map(([m,v,nm])=>({big:c+m,cls:'ar',sub:`${r}${v} – ${nm}`,sp:[[r+v,'ms']]}))),
  gen:()=>Array.from({length:8},(_,i)=>{const [c,r]=R.pick(AR_HAR),k=R.int(0,2),[m,v,nm]=AR_MARK[k];
   if(i%3===0)return C('Baris apakah ini?',big(c+m,'ar'),nm,AR_MARK.filter((_,j)=>j!==k).map(z=>z[2]),{oc:'txt',n:3});
   if(i%3===1)return C('Bagaimana bunyi huruf ini?',big(c+m,'ar'),r+v,AR_MARK.filter((_,j)=>j!==k).map(z=>r+z[1]),{oc:'txt',n:3});
   return C([['Cari bunyi','ms'],[r+v,'ms']],mid(`“${r+v}”`),c+m,AR_MARK.filter((_,j)=>j!==k).map(z=>c+z[0]),{oc:'ar',n:3,speak:[[r+v,'ms']]});})},
 {t:'Nombor Arab 1–10',learn:()=>AR_NUM.map(([n,d,w,t])=>({big:d,cls:'ar',sub:`${n} • ${t}`,word:w,sp:[[w,'ar']]})),
  gen:()=>Array.from({length:8},(_,i)=>{const x=R.pick(AR_NUM),o=R.take(AR_NUM,3,[x]);
   if(i%3===0)return C('Kira objek. Pilih nombor dalam Bahasa Arab.',objs(R.pick(CNT),x[0]),x[2],o.map(z=>z[2]),{oc:'ar',speak:[[x[2],'ar']]});
   if(i%3===1)return C([['Dengar dan tekan nombor.','ms'],[x[2],'ar']],EAR,x[1],o.map(z=>z[1]),{oc:'ar',speak:[[x[2],'ar']]});
   return C('Nombor berapakah ini?',big(x[2],'ar'),String(x[0]),o.map(z=>String(z[0])));})},
 {t:'Warna',learn:()=>AR_COL.map(([a,m,c])=>({sw:c,big:a,cls:'ar',small:1,sub:m,sp:[[a,'ar']]})),
  gen:()=>Array.from({length:8},(_,i)=>{const x=AR_COL[i%AR_COL.length],o=R.take(AR_COL,3,[x]);
   if(i%2===0)return C(`Apakah warna ${x[1].toLowerCase()} dalam Bahasa Arab?`,sw(x[2]),x[0],o.map(z=>z[0]),{oc:'ar',speak:[[x[0],'ar']]});
   return C([['Dengar dan tekan warna.','ms'],[x[0],'ar']],big(x[0],'ar'),x[0],o.map(z=>z[0]),{f:v=>sw(AR_COL.find(z=>z[0]===v)[2]),speak:[[x[0],'ar']]});}).slice(0,8)},
 {t:'Anggota badan & haiwan',...(()=>{const L=[...AR_BODY,...AR_ANI];const v=arVocab(L);return{learn:v.learn,gen:()=>[...arVocab(AR_BODY).gen().slice(0,4),...arVocab(AR_ANI).gen().slice(0,4)]}})()},
 {t:'Keluarga, benda & ucapan',learn:()=>[...AR_FAM.map(([a,m,e])=>({emo:e,big:a,cls:'ar',small:1,sub:m,sp:[[a,'ar']]})),...AR_GREET.map(([a,m])=>({big:a,cls:'ar',small:1,sub:m,sp:[[a,'ar']]}))],
  gen:()=>[...arVocab(AR_FAM).gen().slice(0,4),
    C('Kawan memberi salam: Assalamualaikum. Bagaimana kita menjawab?',mid('السَّلَامُ عَلَيْكُمْ','ar'),'وَعَلَيْكُمُ السَّلَامُ',['شُكْرًا','صَبَاحُ الْخَيْرِ'],{oc:'ar',n:3,speak:[['السَّلَامُ عَلَيْكُمْ','ar']]}),
    ...R.take(AR_GREET.slice(2),3).map(([a,m])=>C('Apakah maksud ucapan ini?',mid(a,'ar'),m,R.take(AR_GREET.map(z=>z[1]),2,[m]),{oc:'txt',n:3,speak:[[a,'ar']]}))]},
 {t:'Ujian Akhir Bahasa Arab',final:true}
]};

/* =================== AL-QURAN (teks dari quran-data.js sahaja) =================== */
const QN=()=>window.QURAN||[];
const ayahH=t=>`<div class="ayah">${esc(t)}</div>`;
function qArr(si){const s=QN()[si],n=s.ayat.length,len=Math.min(4,n),st=R.int(0,n-len),items=s.ayat.slice(st,st+len);
 return {...B(`Susun ayat Surah ${s.name} mengikut urutan. Mula dengan ayat ${st+1}.`,mid(`Surah ${esc(s.name)} • ayat ${st+1}–${st+len}`),items,{qr:true}),qref:[s.n,st+1]}}
function qNext(si){const s=QN()[si],k=R.int(0,s.ayat.length-2),pool=QN().flatMap(z=>z.ayat).filter(a=>a!==s.ayat[k]&&a!==s.ayat[k+1]);
 return C(`Dengar ayat ini. Apakah sambungan ayat yang betul?`,`<div class="count">Surah ${esc(s.name)} • ayat ${k+1}</div>${ayahH(s.ayat[k])}`,s.ayat[k+1],R.take(R.uniq(pool),2),{oc:'qr',n:1,speak:{qari:[s.n,k+1]}})}
function qMiss(si){const s=QN()[si],cands=s.ayat.map((a,i)=>[a,i]).filter(([a])=>a.split(' ').length>=3),[a,i]=R.pick(cands.length?cands:s.ayat.map((a,i)=>[a,i])),w=a.split(' '),k=R.int(0,w.length-1),ans=w[k];
 const pool=R.uniq(QN().flatMap(z=>z.ayat).flatMap(x=>x.split(' '))).filter(x=>x!==ans&&x.length>2);
 return C('Hafazan! Pilih perkataan yang hilang dalam ayat ini.',`<div class="count">Surah ${esc(s.name)} • ayat ${i+1}</div><div class="ayah">${w.map((x,j)=>j===k?'<span class="blank">؟</span>':esc(x)).join(' ')}</div>`,ans,R.take(pool,2),{oc:'qr',n:3,speak:{qari:[s.n,i+1]}})}
function qName(si){const s=QN()[si],i=R.int(s.n===1?1:0,s.ayat.length-1);
 return C('Ayat ini daripada surah apa?',ayahH(s.ayat[i]),s.name,R.take(QN().map(z=>z.name),3,[s.name]),{oc:'txt',speak:{qari:[s.n,i+1]}})}
function qFirst(si){const s=QN()[si];return C(`Apakah ayat pertama Surah ${s.name}?`,mid(`Surah ${esc(s.name)}`)+`<div class="qr" style="font-size:30px">${esc(s.ar)}</div>`,s.ayat[0],R.take(QN().filter(z=>z!==s).map(z=>z.ayat[0]),2),{oc:'qr',n:1,speak:{qari:[s.n,1]}})}
const QLV=[[0],[1],[2],[3],[4],[5],[6],[7],[8,9]];
const QR={id:'qr',name:'Dunia Al-Quran',sub:'Hafazan Surah Lazim',badge:'Little Hafiz',c1:'#6fe3b8',c2:'#14937e',glyph:'۝',quran:true,levels:[
 ...QLV.map(ix=>({t:'Surah '+ix.map(i=>(window.QURAN||[])[i]?.name).join(' & '),learn:()=>({quran:ix}),
   gen:()=>ix.length===1?[qArr(ix[0]),qNext(ix[0]),qMiss(ix[0]),qFirst(ix[0]),qNext(ix[0]),qMiss(ix[0]),qName(ix[0])]
     :R.sh([qArr(ix[0]),qArr(ix[1]),qNext(ix[0]),qNext(ix[1]),qMiss(ix[0]),qMiss(ix[1]),qName(ix[0]),qName(ix[1])])})),
 {t:'Ujian Akhir Hafazan',final:true,gen:()=>R.sh(Array.from({length:10},(_,i)=>[qNext,qMiss,qName,qFirst,qArr][i%5](i)))}
]};

const MODS=[BM,MT,EN,AR,QR];
const STAGES=l=>l<3?'Pengenalan':l<6?'Pengukuhan':l<9?'Kuiz':'Ujian Akhir';
// Ujian akhir: satu soalan daripada setiap tahap 1–9 + satu tambahan
MODS.forEach(m=>{const f=m.levels[9];if(!f.gen)f.gen=()=>{const g=m.levels.slice(0,9).map(l=>R.pick(l.gen()));g.push(R.pick(m.levels[R.int(4,8)].gen()));return R.sh(g)}});
