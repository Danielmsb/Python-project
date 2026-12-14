'use strict';
(function(){
const G=()=>S.game||(S.game={xp:0,done:{},days:{},best:0});
const RANKS=[[0,'Curieux'],[100,'Apprenti'],[300,'Codeur'],[700,'Pratiquant'],[1400,'Artisan'],[2500,'Expert'],[4000,'Maître Python']];
const rk=xp=>RANKS.reduce((r,x,i)=>xp>=x[0]?i:r,0);
const dkey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const back=n=>{const d=new Date();d.setDate(d.getDate()-n);return dkey(d)};
const slot=()=>{const h=new Date().getHours();return h>=5&&h<12?'m':h>=18?'s':''};
function streak(){const D=G().days;let n=0,i=D[back(0)]?0:1;while(D[back(i)]){n++;i++}return n}
const cnt=p=>Object.keys(G().done).filter(k=>k.startsWith(p)).length;
const dayCnt=f=>Object.values(G().days).filter(f).length;
const BADGES=[
['first','🚀','Premier pas','Gagner ses premiers XP.',()=>G().xp>0],
['s3','🔥','3 jours d’affilée','Travailler 3 jours de suite.',()=>G().best>=3],
['s7','⚡','Semaine de feu','7 jours de suite.',()=>G().best>=7],
['s14','🌋','Deux semaines','14 jours de suite.',()=>G().best>=14],
['s30','👑','Python 30','30 jours de suite.',()=>G().best>=30],
['early','🌅','Lève-tôt','Travailler le matin (5 h – 12 h) sur 3 jours différents.',()=>dayCnt(x=>x.m)>=3],
['night','🌙','Oiseau de nuit','Travailler le soir (dès 18 h) sur 3 jours différents.',()=>dayCnt(x=>x.s)>=3],
['both','☯️','Matin et soir','Travailler le matin et le soir le même jour.',()=>dayCnt(x=>x.m&&x.s)>=1],
['q25','🎯','Tireur d’élite','25 bonnes réponses aux QCM.',()=>cnt('q:')>=25],
['ex5','🧩','Bricoleur','Valider 5 exercices.',()=>cnt('ex:')>=5],
['ex20','🛠️','Artisan du code','Valider 20 exercices.',()=>cnt('ex:')>=20],
['d1','✅','Première journée','Valider une journée.',()=>cnt('day:')>=1],
['d7','🏁','Semaine 1 bouclée','Valider 7 journées.',()=>cnt('day:')>=7],
['xp500','🥈','500 XP','Atteindre 500 XP.',()=>G().xp>=500],
['xp1000','🥇','1 000 XP','Atteindre 1 000 XP.',()=>G().xp>=1000]];
function toast(html,cls=''){const t=document.createElement('div');t.className='toast '+cls;t.innerHTML=html;document.body.append(t);setTimeout(()=>t.remove(),2600)}
function award(id,xp,why){const g=G();if(g.done[id])return;g.done[id]=1;const k=back(0),day=g.days[k]||(g.days[k]={n:0});let gain=xp,msg=[why];
if(!day.n){gain+=10;msg.push('bonus du jour')}
const s=slot();if(s&&!day[s]){day[s]=1;gain+=15;msg.push(s==='m'?'séance du matin':'séance du soir')}
day.n++;g.xp+=gain;g.best=Math.max(g.best||0,streak());
toast(`<i>+${gain} XP</i> · ${msg.join(' · ')}`);
BADGES.forEach(b=>{if(!g.done['b:'+b[0]]&&b[4]()){g.done['b:'+b[0]]=1;setTimeout(()=>toast(`${b[1]} Badge débloqué : <i>${b[2]}</i>`,'badge'),900)}});
save();hud()}
function hud(){const g=G(),r=rk(g.xp),lo=RANKS[r][0],hi=RANKS[r+1]?RANKS[r+1][0]:lo;
$('#hud').innerHTML=`<div class="chip fire" onclick="go(6)" title="Jours consécutifs">🔥 <b>${streak()}</b> jour${streak()>1?'s':''}</div><div class="chip xp" onclick="go(6)">⭐ <b>${g.xp}</b> XP</div><div class="xpbar" onclick="go(6)"><small><span>${RANKS[r][1]}</span><span>${hi>lo?(hi-g.xp)+' XP pour '+RANKS[r+1][1]:'Rang maximal'}</span></small>${progressBar(g.xp-lo,Math.max(1,hi-lo))}</div>`}
function tick(){const n=new Date(),h=n.getHours();$('#clock').innerHTML=`<div class="d">${n.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</div><div class="t">${n.toLocaleTimeString('fr-FR')}</div><div class="d">${h<5?'Bonne nuit':h<12?'Bon matin':h<18?'Bon après-midi':'Bonsoir'}</div>`}
function rewards(){const g=G(),r=rk(g.xp),got=BADGES.filter(b=>g.done['b:'+b[0]]).length;let strip='';for(let i=13;i>=0;i--){const d=g.days[back(i)];strip+=`<div class="${d?'on':''} ${i===0?'today':''}" title="${back(i)}">${d?(d.m&&d.s?'☯️':d.m?'🌅':d.s?'🌙':'✓'):''}</div>`}
$('#app').innerHTML=`<h1>Récompenses</h1><div class="grid"><div class="card"><div class="tag">EXPÉRIENCE</div><div class="stat">${g.xp} XP</div><p class="muted">Rang : ${RANKS[r][1]}</p></div><div class="card"><div class="tag">SÉRIE EN COURS</div><div class="stat">🔥 ${streak()}</div><p class="muted">Record : ${Math.max(g.best||0,streak())} jour(s)</p></div><div class="card"><div class="tag">BADGES</div><div class="stat">${got}/${BADGES.length}</div>${progressBar(got,BADGES.length)}</div></div>
<section class="card"><h3>14 derniers jours</h3><div class="strip">${strip}</div><p class="muted">🌅 matin · 🌙 soir · ☯️ les deux. Chaque jour travaillé donne +10 XP, et la première activité du matin (5 h – 12 h) ou du soir (dès 18 h) +15 XP de plus.</p></section>
<section class="card"><h3>Gagner des XP</h3><p class="muted">Lire une leçon : 3 · bonne réponse au QCM : 5 · exercice vérifié : 20 · exercice déclaré : 5 · journée validée : 50 · exécuter du code (une fois par jour) : 2.</p></section>
<h2>Badges</h2><div class="grid">${BADGES.map(b=>`<div class="card bdg ${g.done['b:'+b[0]]?'':'lock'}"><div class="ic">${g.done['b:'+b[0]]?b[1]:'🔒'}</div><div><b>${b[2]}</b><small class="muted">${b[3]}</small></div></div>`).join('')}</div>`}
const _go=go;go=function(i,d=0){if(i===6){active=6;selectedDay=0;nav();rewards();window.scrollTo(0,0)}else _go(i,d)};
const _ans=answer;answer=function(d,i,j){const first=S.qcm[d]?.[i]===undefined;_ans(d,i,j);if(first&&LES[d].qcm[i].a===j)award('q:'+d+':'+i,5,'bonne réponse')};
const _mark=markExercise;markExercise=function(d,i,v){_mark(d,i,v);if(v)award('ex:'+d+':'+i,LES[d].ex[i].t?20:5,LES[d].ex[i].t?'exercice vérifié':'exercice déclaré')};
const _comp=completeDay;completeDay=function(d){_comp(d);if(S.completed[d])award('day:'+d,50,'journée validée')};
const _les=lesson;lesson=function(d){_les(d);award('see:'+d,3,'leçon lue')};
const _run=executeEditor;executeEditor=function(id){award('run:'+back(0),2,'code exécuté');return _run(id)};
const _rl=runLab;runLab=function(){award('run:'+back(0),2,'code exécuté');return _rl()};
TABS.push('Récompenses');G();g_fix();nav();hud();tick();setInterval(tick,1000);
function g_fix(){const g=G();g.best=Math.max(g.best||0,streak())}
})();
