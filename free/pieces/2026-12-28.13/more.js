/* Gnomework 2026-12-28.13, piece "more". Start over, ideas for Gnomework, kept chats, reading PDFs, briefs by themselves, taking things out of the notes, tidying past dates. */
async function pdfText(file){
 if(!window.pdfjsLib){await new Promise((ok,no)=>{const sc=document.createElement("script");sc.src="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js";sc.onload=ok;sc.onerror=()=>no(new Error("pdfjs"));document.head.appendChild(sc);});
  try{const w=await(await fetch("https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js")).text();pdfjsLib.GlobalWorkerOptions.workerSrc=URL.createObjectURL(new Blob([w],{type:"text/javascript"}));}catch(e){pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";}}
 const doc=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;let out="";
 for(let i=1;i<=Math.min(doc.numPages,30);i++){const pg=await doc.getPage(i),c=await pg.getTextContent();out+=c.items.map(x=>x.str).join(" ")+"\n";if(out.length>30000)break;}
 file.gwPages=[];if(!file.gwNoPic)try{for(let i=1;i<=Math.min(doc.numPages,3);i++){const pg=await doc.getPage(i),v1=pg.getViewport({scale:1}),vp=pg.getViewport({scale:Math.min(3,1500/Math.max(v1.width,v1.height))}),c=document.createElement("canvas");c.width=Math.round(vp.width);c.height=Math.round(vp.height);await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;const b=await new Promise(z=>c.toBlob(z,"image/jpeg",.85));if(b)file.gwPages.push(new File([b],file.name+" page "+i+".jpg",{type:"image/jpeg"}));}}catch(e){}
 return out.trim();
}
function autoStep(T){const n=T.hq.length+1,b=addH("head","("+n+" of "+(n+(0))+") Want your briefs ready when you open this page? You get the morning brief the first time you open it each morning, the evening brief after 7 PM, and on Sunday evening the plan for your week instead."),r=mk("div","kpr"),bs=[];
 [["Yes, all three",["morning","evening","week"]],["Just the morning brief",["morning"]],["No, I'll ask",[]]].forEach((x,i)=>{const c=mk("button",i?"alt":null,x[0]);c.type="button";c.onclick=()=>{if(c.disabled)return;bs.forEach(y=>y.disabled=true);add("me",x[0]);gwAutoSet(x[1]);setupFinish(T);};bs.push(c);r.append(c);});b.append(r);pendingTask=T;}
let GWREC=/\b(?:every|each|yearly|annual\w*|always|usual\w*|bought|since|born|last|serviced|inspected|installed|started|joined|moved|expire[sd]?|valid|warranty|paid|receipt|shots?|vaccin\w*|treated|married|anniversary|birthday|died)\b/i;
function gwIsOver(q){if(GWSTAYSEC.test(q.sec)||GWREC.test(q.l)||gwStarts(q.l)||/^(?:My name|Head Gnome|Adults|Kids|Children|Pets|Home)\b/i.test(q.l))return null;const d0=gwDay0(),z=gwLastDay(q.l);if(!z)return null;if(z<d0)return {z,to:""};
 /* two things in one line. */
 const c=q.l.match(/^([^:.]{1,40}): (.+)$/),S=(c?c[2]:q.l).split(/(?<=[a-z0-9)]{2}[.!])\s+(?=\p{Lu})/u);if(S.length<2)return {z,to:null};const K=S.filter(x=>{const e=gwLastDay(x);return !(e&&e<d0);});return K.length&&K.length<S.length&&K.some(x=>new RegExp(GWDT,"i").test(x))?{z:new Date(d0-864e5),to:(c?c[1]+": ":"")+K.join(" ")}:{z,to:null};}
function gwGone(t){const S=me.once=me.once||{},left=[],ask=[],d0=gwDay0(),L=String(t||"").split("\n"),seen={};let ch=false;gwNoteLines(t).forEach(q=>{const r=gwIsOver(q);if(!r)return;const k=gwKey(q.l);if(r.z>=d0){seen[k]=1;if(!S[k])ch=true;return;}
  if(S[k]||(me.keepL||[]).includes(k)){if(!S[k])return;left.push({l:q.l,sec:q.sec,to:r.to});L[q.i]=r.to?(L[q.i].match(/^\s*[-\u2022*]\s+/)||[""])[0]+r.to:null;if(r.to)seen[gwKey(r.to)]=1;}else ask.push({l:q.l,sec:q.sec,to:r.to});});
 me.once=seen;const o=(me.out||[]).length;me.out=(me.out||[]).filter(x=>gwDate(x.d)>=d0);if(!me.out.length)delete me.out;const g0=(me.gone||[]).length;me.gone=(me.gone||[]).filter(x=>Date.now()-Date.parse(x.at)<30*864e5).concat(left.map(x=>Object.assign({at:gwIso(d0)},x))).slice(-60);if(!me.gone.length)delete me.gone;
 return {text:left.length?gwNoEmpty(L.filter(x=>x!==null).join("\n")):t,left,ask,ch:ch||left.length>0||o!==(me.out||[]).length||g0!==(me.gone||[]).length};}
let gwNoEmpty=t=>t.replace(/(^|\n\n)[A-Z][A-Z0-9 -]+[ \t]*\n(?=\s*(?:\n[A-Z][A-Z0-9 -]+\n|$))/g,"$1").replace(/\n{3,}/g,"\n\n").replace(/\s+$/,"");
/* the same thing written twice in one list. */
function gwDoubles(t){const by={},out=[];gwNoteLines(t).forEach(q=>{if(!GWLISTSEC.test(q.sec)&&!/^(?:BILLS|ALLOWANCES|SUBSCRIPTIONS|FOR NOW|FEEDING|TOOLS)$|\bPETS?\b/.test(q.sec)&&q.sec)(by[q.sec]=by[q.sec]||[]).push(q);});Object.values(by).forEach(Q=>Q.forEach((a,i)=>{if((me.keepL||[]).includes(gwKey(a.l)))return;const pt=x=>x.replace(/[()]/g," "),W=[...new Set(gwTok(pt(a.l)))];if(W.length<4)return;const b=Q.find((x,j)=>{if(j===i||out.some(o=>o.l===x.l))return false;const N=new Set(gwTok(pt(x.l))),near=w=>N.has(w)||(w.length>5&&[...N].some(n=>n.slice(0,5)===w.slice(0,5)));return W.every(w=>/\d/.test(w)?N.has(w):true)&&W.filter(near).length>=W.length*.88&&(N.size>W.length||(N.size===W.length&&j<i)||(N.size<W.length&&j<i&&[...N].every(n=>W.includes(n))));});if(b)out.push({l:a.l,sec:a.sec,to:"",same:b.l});}));return out;}
/* what is over or stands there twice and was never asked about. */
function gwTidyAsk(){if(busy||mode!=="daily"||!notes||pendingTask||document.querySelector(".gwTidy,#msgs .row.me")||el("askInput").value.trim())return;const P=gwGone(notes).ask,T=gwDoubles(notes).filter(x=>!P.some(q=>q.l===x.l)),A=P.concat(T).slice(0,14);if(!A.length)return;
 const b=gwAdd("head","A few lines in your notes look finished. Take them out?"),go=mk("button","alt","Take out the ticked ones"),no=mk("button","alt","Keep them all"),C=[],bar=mk("div");b.classList.add("gwTidy");const head=x=>{const d=mk("div",null,x);d.style.cssText="font-weight:700;margin-top:10px";b.append(d);};
 A.forEach((q,i)=>{if(i===0&&P.length)head("The day has passed");if(q.same&&(i===0||!A[i-1].same))head("Written twice");const w=document.createElement("label"),c=document.createElement("input");c.type="checkbox";c.checked=true;w.style.cssText="display:flex;gap:10px;align-items:flex-start;padding:8px 0;cursor:pointer";c.style.cssText="width:20px;height:20px;flex:none;margin:2px 0 0";c.onchange=()=>go.disabled=!C.some(x=>x[0].checked);w.append(c,mk("span",null,q.l+(q.to?" (stays: "+q.to+")":"")));C.push([c,q]);b.append(w);});
 const keep=L=>{me.keepL=[...new Set((me.keepL||[]).concat(L.map(q=>gwKey(q.l))))].slice(-200);};bar.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px";go.type=no.type="button";bar.append(go,no);b.append(bar);const done=()=>[go,no].concat(C.map(x=>x[0])).forEach(x=>x.disabled=true);
 no.onclick=async()=>{if(busy)return;done();keep(A);no.textContent=await persist()===false?"That didn't save":"OK, they stay";};
 go.onclick=async()=>{if(busy)return;const out=C.filter(x=>x[0].checked).map(x=>x[1]),prev=notes,mw=JSON.stringify([me.keepL||[],me.gone||[]]);if(!out.length)return;done();keep(A.filter(q=>!out.includes(q)));gwTakeLines(out);syncHg();
  if(await persist()===false){notes=prev;const w=JSON.parse(mw);me.keepL=w[0];me.gone=w[1];syncHg();[go,no].concat(C.map(x=>x[0])).forEach(x=>x.disabled=false);go.textContent="That didn't save. Try again";return;}
  go.textContent="Taken out: "+out.length;no.remove();gwGoneUI();};}
function gwTakeLines(Q){const L=notes.split("\n");Q.forEach(q=>{const x=gwNoteLines(L.map(y=>y===null?"\u0000":y).join("\n")).find(y=>y.l===q.l&&y.sec===q.sec);if(x)L[x.i]=q.to?(L[x.i].match(/^\s*[-\u2022*]\s+/)||[""])[0]+q.to:null;});notes=gwNoEmpty(L.filter(x=>x!==null).join("\n"));me.gone=(me.gone||[]).concat(Q.map(q=>({at:gwIso(new Date()),l:q.l,sec:q.sec,to:q.to||""}))).slice(-60);}
/* Settings. */
function gwGoneUI(){const h=document.getElementById("setHome");if(!h)return;let d=document.getElementById("gwGoneBox");const G=(me.gone||[]).slice().reverse();if(!G.length){if(d)d.remove();return;}if(!d){d=document.createElement("details");d.id="gwGoneBox";h.append(d);}d.textContent="";const u=document.createElement("summary");u.textContent="Left your notes ("+G.length+")";u.style.cssText="cursor:pointer;font-weight:700;margin:10px 0 6px;min-height:28px";d.append(u,mk("p","note","Things whose day has passed go out of your notes by themselves. They stay here for 30 days."));
 G.forEach(q=>{const r=mk("div","sgrow"),b=mk("button","alt","Put back");b.type="button";r.append(mk("span",null,q.l),b);b.onclick=async()=>{if(busy)return;b.disabled=true;const prev=notes,g=me.gone,k=me.keepL;const L=notes.split("\n"),x=q.to&&gwNoteLines(notes).find(y=>y.l===q.to&&y.sec===q.sec);if(x){L[x.i]=(L[x.i].match(/^\s*[-\u2022*]\s+/)||[""])[0]+q.l;notes=L.join("\n");}else upsertSec(q.sec||"OTHER NOTES",[q.l]);me.keepL=(me.keepL||[]).concat(gwKey(q.l)).slice(-200);if(me.once)delete me.once[gwKey(q.l)];me.gone=me.gone.filter(y=>y!==q);
   if(await persist()===false){notes=prev;me.gone=g;me.keepL=k;b.disabled=false;b.textContent="That didn't save. Try again";return;}gwGoneUI();};d.append(r);});}
let gwAskedL=new Set();
function gwLeftOver(tk,sb){const F=[];document.querySelectorAll("#msgs .gwKeepB,#msgs .gwPutB").forEach(x=>{if(x===sb||x.gwDone||x.gwRev||x.disabled||!(x.compareDocumentPosition(sb)&4))return;const L=x.gwL?gwNotIn("NEW FACTS THEY GAVE:\n"+x.gwL.join("\n"),null):gwNotIn("",x.gwHx);if(!L.length&&x.gwHx&&/not pressed yet, so this is not in the notes: /.test(String(x.gwHx.content))){x.gwDone=true;x.disabled=true;x.textContent="Saved";x.gwKept();}L.forEach(l=>{if(!gwAskedL.has(l)&&!F.includes(l))F.push(l);});});if(!F.length)return;F.forEach(l=>gwAskedL.add(l));
 const b=gwAdd(tk,"Earlier in this chat, and not saved. Tick what you want to keep:"),go=mk("button","alt","Save the ticked ones"),C=[];b.classList.add("gwLeft");F.slice(0,10).forEach(l=>{const w=document.createElement("label"),c=document.createElement("input");c.type="checkbox";w.style.cssText="display:flex;gap:10px;align-items:flex-start;padding:8px 0;cursor:pointer";c.style.cssText="width:20px;height:20px;flex:none;margin:2px 0 0";c.onchange=()=>go.disabled=!C.some(x=>x[0].checked);w.append(c,mk("span",null,l));C.push([c,l]);b.append(w);});
 go.type="button";go.disabled=true;go.onclick=()=>{if(busy)return;const L=C.filter(x=>x[0].checked).map(x=>x[1]);if(!L.length)return;go.disabled=true;C.forEach(x=>x[0].disabled=true);go.textContent="Saving below";const t=mk("div");gwSaveBtn(t,tk,"NEW FACTS THEY GAVE:\n"+L.join("\n"),false,null);t.querySelector("button").onclick();};b.append(go);}
/* the lines of the notes a person clearly asks to take out. */
function gwTakeOut(v){v=String(v||"");if(/\?\s*$/.test(v)||!/\b(?:take|get)\b[^.!?\n]*\b(?:out of|off)\b[^.!?\n]*\b(?:notes?|dates|list|calendar|it)\b|\btake (?:it|that|this|them|those) out\b|\b(?:remove|delete|erase|cross out)\b/i.test(v)||/\b(?:don.t|do not|never|not) (?:take|remove|delete|erase)\b|\bto-?dos?\b|\bgrocer|\bshopping\b|\brecipe|\bunless\b|\binstead\b|\bfrom now on\b/i.test(v))return [];
 const PN=gwPeople().map(p=>gwPlain(p.n).split(" ")[0]),mon=x=>gwPlain(x).replace(/'s\b/g,"").replace(/\b(jan|feb|mar|apr|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/g,"$1"),skip=/^(?:take|taken|remove|delete|erase|cross|please|notes?|also|test|just|only|from|dates?|list|with|that|this|them|those|these|your|have|does|will|school|anymore|longer|made|calendar|it's|line|lines|about|there|thing|things|household|been|were|done)$/,W=[...new Set(mon(v).split(" ").filter(w=>(w.length>3||PN.includes(w)||/^\d+$/.test(w)||/^(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)$/.test(w))&&!skip.test(w)))];if(W.filter(w=>!/^\d+$/.test(w)).length<2)return [];
 const L=gwCleanNotes(notes).split("\n"),out=[],P=gwPeople().map(p=>gwPlain(p.n).split(" ")[0]);let sec="";L.forEach((x,i)=>{if(gwCaps(x)&&(i===0||!L[i-1].trim())){sec=x.trim();return;}const l=gwLine(x);if(!l||/^(?:TO-DO|SETUP DONE)$/.test(sec)||/^(?:My name|Head Gnome|Adults|Kids|Children)\b/i.test(l))return;const w=mon(l).split(" "),own=[...new Set(w.filter(y=>(y.length>3||/^\d+$/.test(y))&&!/^(?:19|20)\d\d$/.test(y)&&!skip.test(y)))],hit=W.filter(y=>w.includes(y)).length;if(hit>=Math.max(2,W.length*.6)&&own.filter(y=>W.includes(y)).length>=own.length*.6&&P.filter(n=>w.includes(n)).every(n=>W.includes(n)))out.push({sec,l});});
 if(GWMSG.test(v)&&GWFORGET.test(v))gwMsgLines().forEach(z=>{const Z=mon(z).split(" ").filter(y=>y.length>3&&!skip.test(y));let s2="";L.forEach((x,i)=>{if(gwCaps(x)&&(i===0||!L[i-1].trim())){s2=x.trim();return;}const l=gwLine(x);if(s2==="SCHOOL DATES"&&Z.length&&!out.some(q=>q.l===l)&&Z.every(y=>mon(l).split(" ").includes(y)))out.push({sec:s2,l});});});
 return out.length>(GWMSG.test(v)?8:3)?[]:out;}
/* a kept chat comes back without its gift talk */
function gwGiftOld(M){const out=[];let hid=false;M.forEach(x=>{const t=String(x.t||"");if(x.w==="me")hid=gwGiftJob(t.slice(0,60))||gwGiftAsk0(t);const card=/^[^\n]{0,60}gift tracker(?:\n|$)/i.test(t);
 if(hid||card){if(!out.length||!out[out.length-1].gq)out.push({w:x.w==="me"?"me":"party",t:"About gifts. Ask Party for the gift list.",gq:1});return;}const c=x.w==="kitchen"||/^Ingredients\b/im.test(t)?t:gwGiftCut(t);if(c.trim())out.push(Object.assign({},x,{t:c}));});return out;}
let GWCHKEEP=7*864e5;
let gwChDoc=()=>db.doc("data/users/"+uid+"/chats");
let gwChNew=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* what a bubble or card says, line by line, without its buttons and boxes */
function gwChText(n){let o="";const go=x=>{if(x.nodeType===3){o+=x.data;return;}if(x.nodeType!==1||/^(BUTTON|INPUT|SELECT|TEXTAREA|IMG|SVG|STYLE|SCRIPT)$/i.test(x.tagName))return;if(x.tagName==="BR"){o+="\n";return;}const d=getComputedStyle(x).display;if(d==="none")return;const nl=()=>{if(!/^inline|contents/.test(d)&&o&&!o.endsWith("\n"))o+="\n";};nl();x.childNodes.forEach(go);nl();};go(n);
 return o.replace(/[ \t]+\n/g,"\n").replace(/\n[ \t]+/g,"\n").replace(/^Press (?:Remove|Add|Yes|Save)\b.*$/gm,"").replace(/\n{3,}/g,"\n\n").trim().slice(0,4000);}
let GWCDT=/^(?:div|span|b|strong|em|i|p|label|ul|ol|li|h[1-6]|br|img)$/;
let GWCDS=/^(?!.*(?:url|expression|javascript|@import|position\s*:\s*fixed))[^<>]{0,300}$/i;
function gwCdRead(n){let z=0;const go=x=>{if(x.nodeType===3){z+=x.data.length;return x.data;}if(x.nodeType!==1)return null;const t=x.tagName.toLowerCase();if(!GWCDT.test(t)||(t!=="br"&&getComputedStyle(x).display==="none"))return null;z+=20+x.className.length;
  if(t==="img"){const k=Object.keys(HELP).find(k=>HELP[k].img===x.src||HELP[k].img===x.getAttribute("src"));return k?[t,x.className,"",k]:null;}
  return [t,x.className,(x.getAttribute("style")||"").slice(0,300),[...x.childNodes].map(go).filter(y=>y!==null)];};const o=go(n);return z>9000?null:o;}
function gwCdMake(a,n){if(typeof a==="string")return document.createTextNode(a);if(!Array.isArray(a)||!GWCDT.test(a[0])||(n||0)>14)return null;const e=document.createElement(a[0]);e.className=String(a[1]||"").replace(/\b(?:rv|gwLive|gwBl|gone)\b/g," ").trim();if(a[2]&&GWCDS.test(a[2]))e.style.cssText=a[2];
 if(a[0]==="img"){e.alt="";e.src=(HELP[a[3]]||HELP.head).img;return e;}(Array.isArray(a[3])?a[3]:[]).forEach(x=>{const c=gwCdMake(x,(n||0)+1);if(c)e.append(c);});return e;}
function gwCdOld(d){try{const e=gwCdMake(d);if(!e||!e.classList||!e.classList.contains("card"))return null;e.dataset.done="1";e.style.opacity="";e.querySelectorAll(".hand").forEach(x=>{if(/^Press (?:Remove|Add|Yes|Save)\b/.test(x.textContent))x.remove();});return e;}catch(e){return null;}}
function gwChRead(){const out=[];[...el("msgs").children].forEach(r=>{if(r.classList.contains("gwOld")||r.classList.contains("gwHello")||r.querySelector(".think"))return;const t=gwChText(r);if(!t)return;const i=r.classList.contains("row")&&r.querySelector("img"),w=r.classList.contains("me")?"me":i?(Object.keys(HELP).find(k=>HELP[k].img===i.src)||"head"):"card";
 const l=[...r.querySelectorAll("a[href]")].filter(a=>/^https?:/.test(a.href)).slice(0,6).map(a=>[a.textContent.trim().slice(0,120),a.href]);const d=w==="card"&&r.classList.contains("card")?gwCdRead(r):null;out.push(Object.assign({w,t},l.length?{l}:{},d?{d}:{}));});return out;}
async function gwChAll(){const d=await gwChDoc().get(),x=d.exists?JSON.parse(JSON.stringify(d.data()||{})):{};return (Array.isArray(x.s)?x.s:[]).filter(c=>c&&c.id&&Array.isArray(c.m)&&c.m.length&&Date.now()-Date.parse(c.at)<GWCHKEEP);}
let gwChBusy=Promise.resolve();
function gwChSave(){if(!gwCh.on||!db||!uid||mode==="setup")return;const now=gwChRead();if(!now.some(x=>x.w==="me"))return;
 const m=gwCh.old.concat(now).slice(-60),h=history.slice(-30).map(x=>({role:x.role,content:String(x.content).slice(0,3000)})),key=JSON.stringify([m,h]);if(key===gwCh.last)return;gwCh.last=key;const me1={id:gwCh.id,at:new Date().toISOString(),k:gwTo,m,h};
 gwChBusy=gwChBusy.then(async()=>{if(!gwCh.on||me1.id!==gwCh.id)return;const s=(await gwChAll()).filter(c=>c.id!==me1.id).concat(me1).slice(-20);/* too much to keep. */for(const c of s){if(JSON.stringify(s).length<=200000)break;if(c!==me1)c.m=c.m.map(x=>{const y=Object.assign({},x);delete y.d;return y;});}while(s.length>1&&JSON.stringify(s).length>200000)s.shift();await gwChDoc().set({v:1,s});}).catch(()=>{gwCh.last="";});}
function gwChSoon(){clearTimeout(gwCh.t);gwCh.t=setTimeout(()=>busy?gwChSoon():gwChSave(),1200);}
/* a kept chat, back as bubbles. */
function gwChShow(c){const w=mk("div","gwOld");w.append(mk("p","gwOldH",gwChWhen(c.at)));const cd=new Map(c.m.filter(x=>x&&x.d&&x.w==="card").map(x=>[x.t,x.d]));gwGiftOld(c.m).forEach(x=>{const cc=x.w==="card"&&cd.has(x.t)?gwCdOld(cd.get(x.t)):null;const r=cc?mk("div","gwOldC"):mk("div","row"+(x.w==="me"?" me":"")),b=cc||mk("div","bub",x.t);if(x.w!=="me"&&!cc){const i=mk("img");i.alt="";i.onerror=()=>{i.onerror=null;i.src=FACE;};i.src=(HELP[x.w]||HELP[c.k]||HELP.head).img;r.append(i);}
  (Array.isArray(x.l)?x.l:[]).forEach(([t,u])=>{if(!/^https?:\/\//.test(u))return;const a=mk("a","clink",t||u);a.href=u;a.target="_blank";a.rel="noopener noreferrer";a.style.cssText="display:block;white-space:normal;margin-top:6px";b.append(a);});{const li=x.w==="card"&&(String(x.t).match(/^[^\n]{1,30} \u00b7 (Grocery list|To-do list)(?:\n|$)/)||[])[1];if(li){const q=mk("button","alt gwReal",li==="To-do list"?"Open my to-do list":"Open my grocery list");q.type="button";q.style.cssText="display:block;margin-top:10px";q.onclick=async()=>{if(busy)return;if(!await gwListCard(li==="To-do list"?"todo":"grocery"))gwAdd(li==="To-do list"?"head":"kitchen","That list is empty now.");else keepInView(el("msgs").lastElementChild);};b.append(q);}}r.append(b);w.append(r);});
 const fresh=!gwChRead().some(x=>x.w==="me");if(fresh){gwCh.id=c.id;gwCh.old=c.m;}
 history=(Array.isArray(c.h)?c.h:[]).concat({role:"assistant",content:"(The person left the page and came back. The cards and buttons from before are gone: a change that was still waiting for a Yes was not made.)"},history);
 if(HELP[c.k]&&gwCanTalk(c.k))gwTalk(c.k);return w;}
function gwChWhen(at){const d=new Date(at),t=d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}),day=x=>x.toDateString(),y=new Date();y.setDate(y.getDate()-1);return (day(d)===day(new Date())?"Today":day(d)===day(y)?"Yesterday":d.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}))+", "+t;}
async function gwChatBack(){gwCh.on=false;gwCh.id=gwChNew();if(!db||!uid)return;const hi=el("msgs").firstElementChild;if(hi)hi.classList.add("gwHello");let S=[];try{S=await gwChAll();}catch(e){}gwCh.on=true;
 if(!gwCh.ob){gwCh.ob=new MutationObserver(gwChSoon);gwCh.ob.observe(el("msgs"),{childList:true,subtree:true,characterData:true});const off=()=>{if(document.visibilityState==="hidden")gwChSave();};document.addEventListener("visibilitychange",off);window.addEventListener("pagehide",gwChSave);}
 if(!S.length||mode==="setup")return;const L=S[S.length-1];let back=null;
 if(!gwCh.away&&Date.now()-Date.parse(L.at)<GWCHOPEN&&!gwChRead().some(x=>x.w==="me")){back=gwChShow(L);S.pop();}
 if(back)el("msgs").prepend(back);
 if(S.length){const qt=(q,c)=>{const t=String(q?q.t:c.m[0].t);return gwGiftJob(t)||gwGiftAsk0(t)?"About gifts":t;};const d=mk("details","gwOld gwOldL");d.append(mk("summary",null,"Earlier chats"));S.reverse().forEach(c=>{const q=c.m.find(x=>x.w==="me"),b=mk("button","alt",(c.k&&HELP[c.k]?gwName(c.k)+": ":"")+qt(q,c).replace(/\s+/g," ").slice(0,60)+" ("+gwChWhen(c.at)+")");b.type="button";b.onclick=()=>{if(busy)return;const w=gwChShow(c);b.remove();d.open=false;if(!d.querySelector("button.alt"))d.remove();const at=el("msgs").querySelector(".gwHello");at?at.before(w):el("msgs").prepend(w);w.scrollIntoView({block:"start"});};d.append(b);});
  const x=mk("button","linkb","Clear earlier chats");x.type="button";x.onclick=async()=>{d.remove();const keep=gwCh.id;gwChBusy=gwChBusy.then(async()=>{const s=(await gwChAll()).filter(c=>c.id===keep);await gwChDoc().set({v:1,s});}).catch(()=>{});};d.append(x);el("msgs").prepend(d);}
 if(back)keepInView(el("msgs").lastElementChild);}
/* a page that was just set up keeps its chats from here on */
function gwChatStart(){[...el("msgs").children].forEach(r=>r.classList.add("gwHello"));gwCh.old=[];gwCh.last="";return gwChatBack();}
/*gwAway: after 2 quiet hours with the page open the chat goes under Earlier chats. Never while they type, while a gnome answers, or while a question or a button waits for them */
gwCh.seen=Date.now();
function gwChWaits(){const p=pendingTask;return busy||mode!=="daily"||!!attach||!!el("askInput").value.trim()||!el("notesBox").classList.contains("hide")||el("settings").open||!!(p&&!p.done)||pendingTodo||pendingWeek||pendingEvening||[()=>pendingTrip,()=>pendingEat,()=>pendingDin,()=>pendingShop,()=>pendingEats,()=>pendingHob,()=>pendingStock,()=>pendingVet,()=>pendingTell,()=>pendingFood,()=>pendingChore].some(f=>{try{return !!f();}catch(e){return false;}})||!!el("gwCall")&&el("gwCall").getClientRects().length>0
 ||[...el("msgs").querySelectorAll("button,textarea,input[type=text]")].some(b=>!b.closest(".gwOld")&&b.getClientRects().length&&!b.disabled&&(b.tagName==="BUTTON"?b.classList.contains("gwPutB")&&!b.gwDone||/^(?:Yes|Save|OK)\b/.test(b.textContent):!!b.value.trim()));}
async function gwChAway(){if(Date.now()-gwCh.seen<GWCHOPEN||!gwCh.on||!db||!uid||gwChWaits()||!gwChRead().some(x=>x.w==="me"))return;busy=true;try{
  clearTimeout(gwCh.t);gwChSave();const id=gwCh.id;await gwChBusy;if(!gwCh.last||!(await gwChAll()).some(c=>c.id===id)||Date.now()-gwCh.seen<GWCHOPEN||el("askInput").value.trim())return;
  gwCh.on=false;gwCh.old=[];gwCh.last="";gwCh.away=true;history=[];pendingTask=null;gwPark=null;el("msgs").replaceChildren();add("hg","Your last chat is under Earlier chats. What do you need?");await gwChatBack();
 }catch(e){}finally{gwCh.away=false;gwCh.seen=Date.now();busy=false;}setTimeout(()=>{try{gwAutoCheck();}catch(e){}},300);}
{const s=()=>{gwCh.seen=Date.now();};["pointerdown","keydown","input","wheel","touchmove"].forEach(t=>addEventListener(t,s,{passive:true,capture:true}));new MutationObserver(s).observe(el("msgs"),{childList:true,subtree:true,characterData:true});
setInterval(gwChAway,60000);document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")gwChAway();});}
async function gwChatClear(){gwCh.on=false;gwCh.old=[];gwCh.last="";clearTimeout(gwCh.t);if(db&&uid)try{await gwChBusy;await gwChDoc().delete();}catch(e){}}
let gwEraseN=(n,one,many)=>n+" "+(n===1?one:many);
/* what is saved. */
async function gwEraseHas(){const L=[],add=(id,n,x,parts,keys)=>L.push({id,n,x,parts:parts||[],keys:keys||[]}),W=t=>gwPart(notes,t).t,cnt=t=>W(t)?W(t).split("\n").length:0,rec=(me.recent||[]);
 if(notes)add("notes","Household notes","Who is at home, your week, pets, bills, trips, and each gnome's setup");
 if(cnt("TO-DO"))add("todo","To-do list",gwEraseN(cnt("TO-DO"),"to-do","to-dos"),["TO-DO"],["todoDone","remImported"]);
 if(cnt("BIRTHDAYS"))add("bdays","Birthdays",gwEraseN(cnt("BIRTHDAYS"),"birthday","birthdays"),["BIRTHDAYS"]);
 if(gwPan().length)add("pantry","Pantry list",gwEraseN(gwPan().length,"item","items"),[],["pantry"]);
 const gr=gwGro().length,dn=Object.keys(gwDin()).length||rec.some(x=>x&&/dinner plan/i.test(x.job));if(gr||dn)add("dinners",dn&&gr?"Dinner plan and grocery list":dn?"Dinner plan":"Grocery list",gr?gwEraseN(gr,"thing","things")+" to buy":"",[],["dinners","grocery"]);
 if(rec.some(x=>x&&/Chore chart/.test(x.job)))add("chores","Chore chart","");
 if(cnt("GIFT IDEAS"))add("gifts","Gift list",gwEraseN(cnt("GIFT IDEAS"),"idea","ideas"),["GIFT IDEAS"]);
 if((me.holidays||[]).length||me.bday)add("hols","Your holidays and birthday","For the garden picture",[],["holidays","bday","holAt"]);
 return L;}
/* the household as it will be. */
function gwErasePlan(L,K){const on=id=>K.has(id),m2={},cp=k=>{if(me[k]!==undefined)m2[k]=JSON.parse(JSON.stringify(me[k]));};let n2="";
 if(on("notes")){n2=notes;const off=new Set(["recent","pendingAsk","pendingImport","setupDraft","startKept"]);L.forEach(x=>{if(!on(x.id)){x.keys.forEach(k=>off.add(k));x.parts.forEach(t=>{n2=gwPart(n2,t).n;});}});Object.keys(me).forEach(k=>{if(!off.has(k))cp(k);});}
 else{GWSTAY.forEach(cp);const P={};L.forEach(x=>{if(on(x.id)){x.keys.forEach(cp);x.parts.forEach(t=>{const b=gwPart(notes,t).t;if(b)P[t]=b;});}});if(Object.keys(P).length)m2.startKept=P;if(on("recipes")&&(me.kept||[]).some(x=>x.h==="kitchen"))m2.kept=me.kept.filter(x=>x.h==="kitchen");}
 const r=(me.recent||[]).filter(x=>x&&(on("dinners")&&/dinner plan/i.test(x.job)||on("chores")&&/Chore chart/.test(x.job)));if(r.length)m2.recent=JSON.parse(JSON.stringify(r));
 return {notes:n2,me:m2};}
/* true = done, "some" = the page is clean but something could not be deleted, false = nothing was touched */
async function gwEraseDo(L,K){if(await persist()===false)return false;const S=gwErasePlan(L,K),H=db&&uid?db.doc("data/users/"+uid+"/household"):null,some=[];
 if(H)try{if(S.notes||Object.keys(S.me).length)await H.set(S);else await H.delete();}catch(e){return false;}
 await gwChatClear();runLog.length=0;if(H)for(const f of [()=>db.doc("data/users/"+uid+"/runs").delete(),()=>db.doc("data/users/"+uid+"/fetched").delete(),()=>null])try{await f();}catch(e){some.push(1);}
 try{(S.notes?["gw-cc"]:["gw-cc","gw-cc-cal","gw-cc-mail"]).forEach(n=>{const k=lk(n);if(k)localStorage.removeItem(k)});}catch(e){}
 notes=S.notes;gwBase=notes||null;gwEditBase=null;me=JSON.parse(JSON.stringify(S.me));history=[];gwFiles=[];attClear();pendingTask=null;pendingWeek=false;pendingTodo=false;gwPark=null;pendingKit=false;gwTalk("head");hgPill();
 if(!notes){CONN.cal=false;CONN.mail=false;["bar","askForm","settings","notesBox","holBox"].forEach(i=>el(i).classList.add("hide"));el("greet").textContent="Your home's AI assistant";startBasics();}
 else{el("notesBox").classList.add("hide");el("settings").open=false;el("msgs").textContent="";add("hg","Done. This page is cleared, and I kept what you ticked. What do you need?");try{refreshChips();}catch(e){}gwChatStart();}
 const k=L.filter(x=>K.has(x.id)).map(x=>x.n.toLowerCase());if(!notes&&k.length)add("hg","I kept: "+k.join(", ")+". They will be here when you have set up again.");
 gwHolUI();gwScene();window.gwPlanUI&&gwPlanUI();return some.length?"some":true;}
gwPiece("more",()=>{
el("bReset").onclick=async()=>{const B=el("gwErase");if(!B.classList.contains("hide")){B.classList.add("hide");return;}if(busy)return;B.replaceChildren(mk("p","note","Looking at what is saved\u2026"));B.classList.remove("hide");
 try{await gwGroFresh();}catch(e){}const L=await gwEraseHas(),K=new Set();B.replaceChildren();let armed=0;
 const go=mk("button","gwEraseGo"),no=mk("button","alt","Cancel"),er=mk("p","note"),name=()=>{armed=0;go.classList.remove("on");go.textContent=K.size?"Delete everything else":"Delete everything";};go.type=no.type="button";er.setAttribute("aria-live","polite");
 if(L.length){B.append(mk("p","gwEraseQ","What do you want to keep?"));L.forEach(x=>{const l=mk("label","gwEraseR"),c=mk("input"),t=mk("span");c.type="checkbox";c.value=x.id;c.onchange=()=>{c.checked?K.add(x.id):K.delete(x.id);name();};t.append(mk("b",null,x.n));if(x.x)t.append(mk("small",null,x.x));l.append(c,t);B.append(l);});
  const all=mk("button","linkb","Tick all");all.type="button";all.onclick=()=>{const v=K.size<L.length;B.querySelectorAll("input").forEach(c=>{c.checked=v;v?K.add(c.value):K.delete(c.value);});all.textContent=v?"Untick all":"Tick all";name();};B.append(all);}
 B.append(mk("p","note","Everything you don't tick is deleted, with your saved chats and the gnomes' earlier answers."+(gwPaid()?" Your Gnomework key always stays.":"")),er);
 go.onclick=async()=>{if(busy)return;if(!armed){armed=1;go.classList.add("on");go.textContent="Press again to delete. This can't be undone";return;}
  busy=true;go.disabled=no.disabled=true;B.querySelectorAll("input").forEach(c=>c.disabled=true);go.textContent="Deleting\u2026";let r=false;try{r=await gwEraseDo(L,K);}catch(e){}busy=false;
  if(r===false){go.disabled=no.disabled=false;B.querySelectorAll("input").forEach(c=>c.disabled=false);name();er.textContent="That didn't work, and nothing was deleted. Try again in a minute.";return;}
  B.classList.add("hide");B.replaceChildren();if(r==="some")showErr("The page is cleared, but something could not be deleted. Press Start over again in a minute.");};
 no.onclick=()=>{B.classList.add("hide");};name();const w=mk("div","bar");w.append(go,no);B.append(w);B.scrollIntoView({block:"nearest"});};
(function(){
const SG_RE=/\b(i wish (it|you|this|gnomework|the gnomes?|[a-z]+ gnome) (could|would|did|had|was|were|knew|let)|it would be (nice|great|good|helpful|cool) if (it|you|gnomework|the gnomes?|this)|i wish there (was|were) a)\b/i;
function sgNow(){try{if(typeof pendingTask!=="undefined"&&pendingTask&&pendingTask.h&&HELP[pendingTask.h])return pendingTask.h;}catch(e){}const c=document.querySelector("#helpers .hchip.on");return c&&c.dataset.h&&HELP[c.dataset.h]?c.dataset.h:"head";}
function sgName(k){return k==="head"?"Head Gnome":(HELP[k]?HELP[k].n:"Head Gnome");}
function sgClean(t){return String(t||"").replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g,"[email]").replace(/\+?\d[\d ()-]{7,}\d/g,"[number]").replace(/\s+/g," ").trim().slice(0,600);}
async function sgDb(){try{if(typeof db!=="undefined"&&db)return db;return await claude.use("db");}catch(e){return null;}}
async function sgUid(){try{if(typeof uid!=="undefined"&&uid)return uid;const u=await claude.use("user");return u&&u.id?await u.id():null;}catch(e){return null;}}
async function sgSave(text,k){const d=await sgDb(),id=await sgUid();if(!d||!id)return "off";const ref=d.doc("suggestions/"+id);
 const s=await ref.get();const old=s.exists&&s.data()&&Array.isArray(s.data().items)?s.data().items:[];
 const items=JSON.parse(JSON.stringify(old)).concat([{t:sgClean(text),g:k,d:new Date().toISOString().slice(0,10)}]).slice(-200);
 await ref.set({items});return "ok";}
function sgCard(k,pre){const msgs=el("msgs"),c=mk("div","sgcard");
 c.append(mk("b",null,"Suggest an idea for Gnomework"),mk("p",null,"Something you'd like every household's gnomes to do. It goes to the Gnomework team. Only your idea and the gnome are saved, never your name or notes, so please leave out names and personal details."));
 const sel=document.createElement("select");sel.setAttribute("aria-label","Which gnome is this for?");["head"].concat(Object.keys(HELP).filter(x=>x!=="head"&&!gwHid(x))).forEach(x=>{const o=document.createElement("option");o.value=x;o.textContent=sgName(x);sel.append(o);});sel.value=HELP[k]||k==="head"?k:"head";
 const ta=document.createElement("textarea");ta.maxLength=600;ta.placeholder="I wish my gnome could\u2026";ta.setAttribute("aria-label","Your idea");if(pre)ta.value=pre;
 const bar=mk("div","bar"),go=mk("button",null,"Send idea"),no=mk("button","alt","Cancel");go.type=no.type="button";bar.append(go,no);
 const msg=mk("p");msg.className="hide";
 no.onclick=()=>c.remove();
 go.onclick=async()=>{const v=ta.value.trim();if(v.length<4){ta.focus();return;}go.disabled=true;go.textContent="Sending\u2026";
  let r="err";try{r=await sgSave(v,sel.value);}catch(e){r="err";}
  if(r==="ok"){c.replaceChildren(mk("b",null,"Thank you"),mk("p",null,"Your idea is with the Gnomework team."));}
  else{go.disabled=false;go.textContent="Send idea";msg.textContent=r==="off"?"Ideas can't be sent from this view. Please sign in to Claude and open the page again.":"That didn't send. Please try again in a moment.";msg.classList.remove("hide");}};
 const lab=mk("label",null,"Which gnome is it for?");lab.style.marginBottom="-4px";
 c.append(lab,sel,ta,bar,msg);msgs.append(c);c.scrollIntoView({block:"nearest"});(pre?go:ta).focus();return c;}
window.gwSuggestOpen=(k,pre)=>sgCard(k||sgNow(),pre);
/* link under the chat box */
const SG_URL="https://www.gnomework.ai/suggest";function sgHref(k,idea){return SG_URL+"?gnome="+encodeURIComponent(k||"head")+(idea?"&idea="+encodeURIComponent(sgClean(idea).slice(0,500)):"");}
const af=el("askForm"),line=mk("div","sgline");line.id="sgLine";const lb=mk("a",null,"Suggest an idea");lb.href=sgHref("head");lb.target="_blank";lb.rel="noopener";const upd=()=>{lb.href=sgHref(sgNow());};["pointerdown","focus","mouseenter","touchstart"].forEach(x=>lb.addEventListener(x,upd));line.append(lb);line.style.textAlign="left";line.style.margin="0 0 10px";{const st0=el("settings"),nt=st0.querySelector("p.note");(nt||st0.querySelector("summary")).after(line);}
/* "I wish it could..." in chat. */
document.addEventListener("submit",ev=>{if(ev.target!==af)return;const v=(el("askInput").value||"").trim();try{if(typeof mode!=="undefined"&&mode==="setup")return;}catch(e){}if(!v||!SG_RE.test(v))return;const k=sgNow();let n=0;const t=setInterval(()=>{n++;let b=false;try{b=busy;}catch(e){}if(b&&n<240)return;clearInterval(t);
 const bb=addH(k,"That sounds like an idea for every household. Want me to send it to the Gnomework team?");const w=mk("div","bar");w.style.margin="8px 0 0";const y=mk("a","alt","Send as an idea"),x=mk("button","alt","No thanks");x.type="button";y.href=sgHref(k,v);y.target="_blank";y.rel="noopener";y.style.cssText="display:inline-block;padding:10px 18px;border-radius:999px;border:2px solid var(--green);color:var(--green);background:#fff;font:600 15px system-ui,sans-serif;text-decoration:none";y.onclick=()=>{setTimeout(()=>w.remove(),300);};x.onclick=()=>w.remove();w.append(y,x);bb.append(w);},500);},true);
/* owner-only review, grouped by gnome */
(async()=>{const sheet=()=>{try{return /^https:\/\/docs\.google\.com\/spreadsheets\//.test(me.ideasSheet||"")?me.ideasSheet:"";}catch(e){return "";}};for(let i=0;i<40&&!sheet();i++)await new Promise(r=>setTimeout(r,500));if(!sheet())return;
 const st=el("settings"),bar=mk("div","bar");bar.style.marginTop="10px";const rb=mk("button","alt","Older ideas saved in this page");rb.type="button";const sl=mk("a","clink","Read everyone's ideas (only you see this)");sl.href=sheet();sl.target="_blank";sl.rel="noopener";sl.style.alignSelf="center";bar.append(sl);{const ob=el("setOwner");if(ob){bar.style.marginTop="0";ob.append(bar);ob.classList.remove("hide");}else st.append(bar);}
 rb.onclick=async()=>{st.open=false;const c=mk("div","sgcard");c.append(mk("b",null,"Ideas from users"),mk("p",null,"Only you see this. Grouped by gnome, newest first."));const body=mk("p",null,"Loading\u2026");c.append(body);el("msgs").append(c);c.scrollIntoView({block:"nearest"});
  const tm=setTimeout(()=>{body.textContent="Can't reach the ideas yet. Try again in a moment.";},10000);
  try{const d=await sgDb();if(!d)throw 0;const q=await d.collection("suggestions").get();clearTimeout(tm);const all=[];q.docs.forEach(s=>{const it=(s.data()||{}).items;if(Array.isArray(it))it.forEach(i=>all.push({t:String(i.t||""),g:String(i.g||"head"),d:String(i.d||""),u:s.id}));});
   body.remove();if(!all.length){c.append(mk("p",null,"No ideas yet."));return;}
   const people=new Set(all.map(x=>x.u)).size;c.append(mk("p",null,all.length+" idea"+(all.length>1?"s":"")+" from "+people+" "+(people>1?"people":"person")+"."));
   ["head"].concat(Object.keys(HELP).filter(x=>x!=="head")).concat(["other"]).forEach(k=>{const rows=all.filter(x=>k==="other"?!(x.g==="head"||HELP[x.g]):x.g===k).sort((a,b)=>b.d.localeCompare(a.d));if(!rows.length)return;const g=mk("div","sgg"),ul=document.createElement("ul");g.append(mk("h4",null,(k==="other"?"Other":sgName(k))+" ("+rows.length+")"));rows.forEach(r=>{const li=mk("li",null,r.t+" ");li.append(mk("small",null,r.d));ul.append(li);});g.append(ul);c.append(g);});
   const cp=mk("button","alt","Copy all");cp.type="button";cp.onclick=async()=>{try{await navigator.clipboard.writeText(all.map(r=>sgName(r.g)+" | "+r.d+" | "+r.t).join("\n"));cp.textContent="Copied";}catch(e){cp.textContent="Copy failed";}};c.append(cp);
  }catch(e){clearTimeout(tm);body.textContent="Couldn't load the ideas. Try again in a moment.";}};})();
})();
{{
const K=["morning","evening","week"],L={morning:"Morning brief",evening:"Evening brief",week:"Plan my week"},W={morning:"first time you open it each morning",evening:"first time you open it after 7 PM",week:"first time you open it on Sunday after 7 PM, in place of the evening brief"};
const p2d=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const key=k=>{const d=new Date();if(k==="week")d.setDate(d.getDate()-d.getDay());return p2d(d);};
const due=k=>{const d=new Date(),h=d.getHours(),w=d.getDay();return k==="morning"?h>=4&&h<12:k==="evening"?h>=19:w===0?h>=19:w===1&&h>=4&&h<12&&!on().includes("morning");};
const on=()=>(me&&me.auto&&Array.isArray(me.auto.on)?me.auto.on:[]).filter(k=>K.includes(k));
const shown={};let going=false;
/* one at a time: on Sunday evening the week takes the evening brief's place; a missed week is a button under Monday's morning brief */
const seen=k=>shown[k+key(k)]||((me.autoSeen||{})[k]||{}).k===key(k);
const todo=()=>{const L=on().filter(k=>due(k)&&!seen(k));return L.includes("week")?["week"]:L;};
const last=()=>{const c=el("msgs").lastElementChild;return c&&c.classList.contains("card")?c:null;};
async function week(){shown["week"+key("week")]=1;gwQ=true;try{await press("week");}finally{gwQ=false;}
 const c=last();if(!c)return;const b=mk("button","alt","Something's different "+(gwSun()?"next":"this")+" week");b.type="button";b.style.marginTop="8px";b.onclick=()=>{if(!busy)el("bWeek").onclick();};c.append(b);}
function weekBtn(){const d=new Date(),c=last();if(!c||d.getDay()!==1||!on().includes("week")||seen("week"))return;
 const b=mk("button","alt","Plan my week");b.type="button";b.style.marginTop="8px";b.onclick=async()=>{if(busy||going)return;b.remove();going=true;try{await week();}finally{going=false;}};c.append(b);}
window.gwAutoMerge=sm=>{if(!sm)return;const cp=x=>JSON.parse(JSON.stringify(x));if(sm.auto&&String(sm.auto.at||"")>String((me.auto||{}).at||""))me.auto=cp(sm.auto);
 const a=sm.autoSeen||{},b=Object.assign({},me.autoSeen||{});K.forEach(k=>{if(a[k]&&String(a[k].t||"")>String((b[k]||{}).t||""))b[k]=cp(a[k]);});if(Object.keys(b).length)me.autoSeen=b;};
window.gwKeep=(k,o)=>{if(!K.includes(k)||!on().includes(k))return;shown[k+key(k)]=1;me.autoSeen=Object.assign({},me.autoSeen||{},{[k]:{k:key(k),t:new Date().toISOString()}});
 if(k==="week"&&gwSun()&&due("evening")){shown["evening"+key("evening")]=1;me.autoSeen.evening={k:key("evening"),t:new Date().toISOString()};}persist();};
window.gwAutoFail=k=>{add("hg","I couldn't get your "+(k==="week"?"week":L[k].toLowerCase())+" ready just now. To try again, press "+hg()+" above, then "+L[k]+".");};
window.gwAutoSet=list=>{me.auto={on:K.filter(k=>list.includes(k)),at:new Date().toISOString()};
 rows();return persist();};
function rows(){const R=document.getElementById("autoRows");if(!R)return;R.replaceChildren();K.forEach(k=>{const r=mk("div","sgrow"),is=on().includes(k),t=mk("span",null,L[k]+": "+(is?W[k]:"off")),b=mk("button","alt",is?"Turn off":"Turn on");b.type="button";b.setAttribute("aria-label",(is?"Turn off ":"Turn on ")+L[k]);b.onclick=()=>gwAutoSet(is?on().filter(x=>x!==k):on().concat(k));r.append(t,b);R.append(r);});}
function press(k){return k==="week"?runWeek(""):el(k==="morning"?"bMorning":"bEvening").onclick();}
const free=()=>{const v=document.getElementById("gwCall");return mode==="daily"&&sample&&notes&&isSet("head")&&!busy&&!(pendingTask&&!pendingTask.done)&&!pendingWeek&&!pendingEvening&&!pendingTodo&&!attach&&!el("askInput").value.trim()&&el("notesBox").classList.contains("hide")&&!(v&&v.offsetParent)&&!(v&&v.getClientRects().length)&&document.visibilityState!=="hidden";};
window.gwAutoCheck=async()=>{
 if(going||!free()||!todo().length)return;going=true;
 try{
  if(db&&uid){try{const s0=await db.doc("data/users/"+uid+"/household").get();if(s0.exists)gwAutoMerge((s0.data()||{}).me);}catch(e){}}
  for(const k of todo()){
   if(!free()||!on().includes(k))break;
   if(k==="week"){await week();continue;}
   shown[k+key(k)]=1;gwQ=true;try{await press(k);}finally{gwQ=false;}
   if(k==="morning")weekBtn();
  }
 }finally{gwQ=false;going=false;}
};
window.gwAutoAsk=v=>{
 const t=v.toLowerCase(),wk=/plan my week|week(ly)? plan|plan (for )?(the|my) week/.test(t),br=/\bbriefs?\b|\bbriefing\b/.test(t);if(!wk&&!br)return false;
 const rep=/\b(every|each) (single )?(morning|day|evening|night|week|monday|sunday|weekday)|\bdaily\b|\bautomatic(ally)?\b|\bby (itself|themselves)\b|\bschedule\b/.test(t),stop=/\b(stop|turn off|cancel|don'?t|no more)\b/.test(t);if(!rep&&!(stop&&on().length))return false;
 const ks=wk?["week"]:/evening|night/.test(t)&&!/morning/.test(t)?["evening"]:/evening|night/.test(t)||/\bbriefs\b/.test(t)?["morning","evening"]:["morning"];
 add("me",v);const nm=ks.map(k=>k==="week"?"weekly plan":L[k].toLowerCase()).join(" and "),many=ks.length>1;
 if(stop){gwAutoSet(on().filter(k=>!ks.includes(k)));add("hg","Done. Your "+nm+(many?" are":" is")+" off. When you want one, press "+hg()+" above, or just ask.");return true;}
 if(ks.every(k=>on().includes(k))){add("hg","Already on: your "+nm+(many?" are":" is")+" ready the "+(many?"first time you open this page each morning, and again after 7 PM":W[ks[0]].replace("open it","open this page"))+". You can turn it off in Settings, under Your briefs.");return true;}
 const b=add("hg","I can have your "+nm+" ready the "+(many?"first time you open this page each morning, and again after 7 PM":W[ks[0]].replace("open it","open this page"))+". I can't send it while the page is closed. Want that?"),r=mk("div","kpr"),y=mk("button",null,"Yes, turn it on"),n=mk("button","alt","No");y.type=n.type="button";
 y.onclick=()=>{if(y.disabled)return;y.disabled=n.disabled=true;gwAutoSet(on().concat(ks));add("hg","Done. You can turn it off in Settings, under Your briefs.");setTimeout(gwAutoCheck,400);};n.onclick=()=>{if(y.disabled)return;y.disabled=n.disabled=true;add("hg","OK. When you want one, press "+hg()+" above, or just ask.");};r.append(y,n);b.append(r);return true;};
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")setTimeout(gwAutoCheck,1500);});
el("settings").addEventListener("toggle",rows);rows();
}}
});
