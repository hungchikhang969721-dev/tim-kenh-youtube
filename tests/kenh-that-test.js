/* Đo trên số liệu thật của 8 kênh mẫu: tiêu chí có giữ được kênh tốt không, tool có nhận đúng chủ đề không */
const fs=require('fs'),path=require('path'),R=require('./kenh-that.js'),G=require('./kenh-gia.js');
const h=fs.readFileSync(path.join(__dirname,'../tim-kenh-youtube.html'),'utf8'),src=h.match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const d=k=>+h.match(new RegExp('id="'+k+'"[^>]*value="(\\d+)"'))[1];
const L=new Function(src+';return{judge,toRow,buildProfile,setTheme,themeHit,themeOf,similarity,searchWords,objects,usual}')();
const c={};for(const k of['durMin','durMax','days','spike','hits','rate','lastHit','vHigh','vMid','early','quiet','pace','ageMin','ageMax'])c[k]=d(k);
const now=Date.now();let bad=0;const ok=(n,x,e='')=>{if(!x)bad++;console.log((x?'DUNG ':'SAI  ')+n+' :: '+e)};
const V=(n,l)=>l.map((x,i)=>({id:n+i,title:x.title,sec:x.min*60,views:x.views,published:new Date(now-x.days*864e5).toISOString(),tags:[],hashtags:[],desc:'',cat:'',live:false}));
const ch=(n,s)=>({id:n,title:n,handle:'@'+n,desc:'',topics:[],subs:s,created:'2020-01-01'});
const prof=(n,l,key)=>{const p=L.buildProfile([{ch:ch(n,1),videos:l}],[]),w=L.setTheme(p,key);return{p,w}};
const all={};for(const n in R)all[n]={ch:ch(n,R[n].subs),v:V(n,R[n].v)};
console.log('--- 1. Kênh tốt phải qua tiêu chí');
for(const n in R){const j=L.judge(all[n].ch,all[n].v,c,now),r=L.toRow(j);ok(n,j.pass,`${j.group} · tính ${r.recent} · đột biến ${r.count} · sao ${r.stars} · view thường ${r.usual} · nổ ${r.rate}% · ${r.pace} ngày/video · điểm view ${r.vscore} ${j.why}`)}
const mk=(n,d0,g,f)=>V('x',Array.from({length:n},(_,i)=>({days:d0+i*g,min:15,views:f(i),title:'x'})));
for(const[n,l,want]of[['ăn may 1/40',mk(40,3,7,i=>i==20?9e5:4e3),0],['nghỉ 90 ngày',mk(20,90,10,()=>4e5),0],['2 tháng 1 video',mk(6,10,61,()=>2e6),0],['chỉ nổ 11 tháng trước',mk(30,3,12,i=>i>25?8e5:3e3),0],['nổ 3%',mk(120,1,3,i=>i%33==5?3e5:5e3),0],['đều 30k',mk(20,3,10,()=>3e4),0],['đều 120k',mk(20,3,10,()=>12e4),1],['chớm nổi',mk(15,2,4,i=>i%5==3?4e4:3e3),1]])for(const subs of[500,3e7,null])ok(n+' · sub '+subs,L.judge(ch('x',subs),l,c,now).pass===!!want,L.judge(ch('x',subs),l,c,now).why)
console.log('--- 2. Nhận đúng chủ đề (tiêu đề), và học nửa này nhận nửa kia');
for(const n in R){const{p,w}=prof(n,all[n].v,R[n].key),hit=all[n].v.filter(v=>L.themeHit(v,p.theme||L.themeOf(R[n].key))===1).length;
  const A=all[n].v.filter((_,i)=>i%2===0),B=all[n].v.filter((_,i)=>i%2),q=prof(n,A,R[n].key).p,s=q.theme?L.similarity(ch('khac',1),B,q):{score:0,n:0,of:B.length};
  console.log(`${n} [${R[n].key}] ${hit}/${all[n].v.length} ${w}| nửa kia: ${s.score} điểm, ${s.n}/${s.of} | tìm: ${p.theme?L.searchWords(p,R[n].lang).join(' | '):''}`);
  ok(n+' tự nhận ra chính mình',s.score>=d('sim')&&s.n>=Math.min(d('tMin'),Math.ceil(s.of/2)),s.score)}
console.log('--- 3. Kênh khác chủ đề phải bị loại');
const near={Yarnhub:['NikStories','OlvidoAbsoluto'],vicesat:['KenyiNakamura','WellDoneTips'],KenyiNakamura:['vicesat','WellDoneTips'],WellDoneTips:['vicesat','KenyiNakamura','maker1','maker2','maker3'],OlvidoAbsoluto:['NikStories','Robertico'],NikStories:['OlvidoAbsoluto','Yarnhub'],Robertico:['OlvidoAbsoluto'],ABISMO:[],ProfessorMomento:['Yarnhub','NikStories','OlvidoAbsoluto','ManuscritoOculto'],ManuscritoOculto:['OlvidoAbsoluto']};for(const n of['Yarnhub','NikStories','OlvidoAbsoluto'])near[n].push('ProfessorMomento');for(const n of['OlvidoAbsoluto','NikStories'])near[n].push('ManuscritoOculto');
for(const g in G)all[g]={ch:ch(g,1e4),v:V(g,G[g][3].split('|').map((title,i)=>({title,min:12,views:1,days:i})))};
for(const n in R){const{p}=prof(n,all[n].v,R[n].key);if(!p.theme){ok(n+' có chủ đề',false);continue}const s=Object.keys(all).filter(x=>x!==n).map(x=>[x,L.similarity(all[x].ch,all[x].v,p)]).filter(([,m])=>m.n>=Math.min(d('tMin'),Math.ceil(m.of/2))&&m.score>=d('sim')).map(([x,m])=>[x,m.score]);
  const sai=s.filter(([x])=>!near[n].includes(x));ok(n+' không nhận nhầm',!sai.length,'nhận: '+(s.map(x=>x.join(' ')).join(', ')||'(không)')+(sai.length?' · NHẦM: '+sai.join('; '):''))}
console.log('--- 4. Tiêu đề tự đặt: khác chủ đề phải loại; cùng chủ đề chỉ đo để biết');
const Q=require('./kenh-la.js');let fp=0,tot=0;for(const n in R){const{p}=prof(n,all[n].v,R[n].key),S=l=>L.similarity(ch('q',1),V('q',l.map((title,i)=>({title,min:12,views:1,days:i}))),p),pass=m=>m.n>=d('tMin')&&m.score>=d('sim');
  const w=Object.entries(Q.B).filter(([b])=>!(b==='bible'&&['ManuscritoOculto','OlvidoAbsoluto'].includes(n))&&!(b==='gamerWar'&&0)).map(([b,l])=>[b,S(l)]);tot+=w.length;const x=w.filter(([,m])=>pass(m));fp+=x.length;
  console.log(n,'nhận nhầm:',x.map(([b,m])=>b+' '+m.score).join(', ')||'không','| cùng chủ đề:',Q.G[n]?(m=>m.score+' ('+m.n+'/10)'+(pass(m)?' nhận':' BỎ SÓT'))(S(Q.G[n])):'-')}
ok('nhận nhầm tối đa 2',fp<=2,fp+'/'+tot);
console.log('So loi that:',bad);process.exit(bad?1:0);
