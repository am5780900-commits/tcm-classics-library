"use strict";
const Study=(()=>{
const key="tcm-classics-study-v1", states=["未开始","研读中","已研读"], $=id=>document.getElementById(id);
const node=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
const empty=()=>({version:1,books:[]});
let data=empty(), ready=false, active=null;
function validate(v){
 if(!v||v.version!==1||!Array.isArray(v.books)||v.books.length>10000)throw Error("格式不支持");
 const seen=new Set();
 return {version:1,books:v.books.map(b=>{
 if(!b||typeof b.path!=="string"||!b.path||b.path.length>2000||seen.has(b.path)||typeof b.title!=="string"||b.title.length>500||typeof b.favorite!=="boolean"||!states.includes(b.state)||typeof b.note!=="string"||b.note.length>20000||!Array.isArray(b.logs)||b.logs.length>5000)throw Error("记录格式错误");
 seen.add(b.path);
 const logs=b.logs.map(l=>{if(!l||typeof l.date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(l.date)||!Number.isInteger(l.minutes)||l.minutes<1||l.minutes>1440)throw Error("学习记录格式错误");return {date:l.date,minutes:l.minutes}});
 return {path:b.path,title:b.title,favorite:b.favorite,state:b.state,note:b.note,logs};
 })};
}
function say(t){$("studyMessage").textContent=t}
function load(){try{const raw=localStorage.getItem(key);data=raw?validate(JSON.parse(raw)):empty();ready=true}catch(e){ready=false;say("无法读取本机记录，已停止写入。请勿清除浏览器数据；可尝试导出原始备份。")}}
function commit(next){if(!ready){say("本机存储不可用，未保存。");return false}try{const clean=validate(next);localStorage.setItem(key,JSON.stringify(clean));data=clean;draw();say("已保存到当前浏览器");return true}catch(e){say("保存失败，原记录未覆盖。请先备份或检查浏览器存储。");return false}}
function get(b){return data.books.find(x=>x.path===b.path)||{path:b.path,title:b.title,favorite:false,state:"未开始",note:"",logs:[]}}
function change(b,patch){const old=get(b);return commit({version:1,books:[...data.books.filter(x=>x.path!==b.path),{...old,...patch,title:b.title}]})}
function button(t,fn){const b=node("button",t);b.type="button";b.addEventListener("click",fn);return b}
function actions(book,body){const row=node("div");row.className="study-actions";const fav=button(get(book).favorite?"取消收藏":"收藏",()=>{if(change(book,{favorite:!get(book).favorite})){fav.textContent=get(book).favorite?"取消收藏":"收藏";fav.setAttribute("aria-pressed",String(get(book).favorite))}});fav.setAttribute("aria-pressed",String(get(book).favorite));row.append(fav,button("研读笔记",()=>edit(book)));body.append(row)}
function edit(b){if(active&&$("studyNote").value!==get(active).note&&!confirm("当前笔记尚未保存，是否放弃修改？"))return;active=b;const x=get(b);$("studyEditor").hidden=false;$("studyTitle").textContent=b.title;$("studyPath").textContent=b.path;$("studyNote").value=x.note;$("studyState").value=x.state;$("studyMinutes").value="";$("studyDate").value=localDate();$("studyEditor").scrollIntoView({block:"start"});$("studyNote").focus()}
function localDate(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")}
function draw(){const list=$("studyList");list.replaceChildren();const mode=$("studyFilter").value;const records=data.books.filter(b=>mode==="all"||(mode==="favorite"&&b.favorite)||(mode==="note"&&b.note)||(mode==="log"&&b.logs.length));$("studyStats").textContent="收藏 "+data.books.filter(b=>b.favorite).length+" 本 · 笔记 "+data.books.filter(b=>b.note.trim()).length+" 本 · 学习 "+data.books.reduce((n,b)=>n+b.logs.reduce((m,l)=>m+l.minutes,0),0)+" 分钟";if(!records.length)list.append(node("p","暂无记录，请从经典书架开始。"));for(const b of records){const card=node("article");card.className="study-card";card.append(node("strong",b.title),node("small",(b.favorite?"已收藏 · ":"")+b.state+" · "+b.logs.length+" 次学习"));if(b.note)card.append(node("p",b.note.slice(0,120)));for(const l of b.logs.slice(-5).reverse())card.append(node("small",l.date+" · "+l.minutes+" 分钟"));const row=node("div");row.className="study-actions";row.append(button("打开记录",()=>edit(b)),button("删除记录",()=>{if(confirm("删除这本书的全部个人记录？")&&commit({version:1,books:data.books.filter(x=>x.path!==b.path)})){if(active?.path===b.path){active=null;$("studyEditor").hidden=true}if(typeof render==="function")render()}}));card.append(row);list.append(card)}}
function download(raw){const a=node("a");const u=URL.createObjectURL(new Blob([raw],{type:"application/json"}));a.href=u;a.download="tcm-study-"+localDate()+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000)}
function init(){load();draw();$("studyFilter").addEventListener("change",draw);
$("studySave").addEventListener("click",()=>{if(active)change(active,{note:$("studyNote").value,state:$("studyState").value})});
$("studyLog").addEventListener("click",()=>{if(!active)return;const m=Number($("studyMinutes").value),date=$("studyDate").value;if(!Number.isInteger(m)||m<1||m>1440||!date||date>localDate()){say("请输入有效日期及1–1440分钟。");return}const old=get(active);if(change(active,{note:$("studyNote").value,state:$("studyState").value,logs:[...old.logs,{date,minutes:m}]}))$("studyMinutes").value=""});
$("studyExport").addEventListener("click",()=>{try{download(ready?JSON.stringify(data,null,2):localStorage.getItem(key)||"");say("已发起备份下载，请妥善保存文件。")}catch(e){say("备份失败。")}});
$("studyImport").addEventListener("change",async e=>{const f=e.target.files[0];try{if(!f)return;if(f.size>10000000)throw Error("文件过大");const next=validate(JSON.parse(await f.text()));if(!ready){say("存储读取异常，暂不允许覆盖。");return}if(confirm("恢复备份将替换本机全部学习记录。请先导出当前记录。确认替换？")&&commit(next)){active=null;$("studyEditor").hidden=true;if(typeof render==="function")render()}}catch(err){say("导入失败："+err.message)}finally{e.target.value=""}});
window.addEventListener("storage",e=>{if(e.key===key||e.key===null){load();active=null;$("studyEditor").hidden=true;draw();if(typeof render==="function")render();say("其他页面修改了本机记录，已重新读取；未保存编辑已关闭。")}});
}
return {init,actions,validate};
})();
Study.init();
