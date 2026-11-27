"use strict";
const Bridge=(()=>{
const base="https://am5780900-commits.github.io/3d-body-balance-atlas/";
const topics=[
["经络腧穴","LI4","手部","431","从经脉循行与穴名入手，核对传统术语及出处。"],
["头颈观察","GB20","头颈","301","比较传统部位描述与现代解剖术语，不作治疗推断。"],
["肩背观察","BL40","背部","355","研读传统经脉描述，区分部位观察与诊断。"],
["腰腹观察","CV12","躯干","437","梳理传统身体观与日常活动观察的区别。"],
["下肢观察","ST36","下肢","299","核查穴名、编码及传统文献中的描述。"],
["足部观察","LR3","足部","431","比较图谱示意与传统文献描述。"],
["徒手整调研习","","上肢","354","阅读历史按摩文献的背景、术语及安全边界，不作为操作指南。"]];
const $=id=>document.getElementById(id);
const node=(tag,t)=>{const e=document.createElement(tag);e.textContent=t;return e};
function atlasURL(code,region){const u=new URL(base);if(code)u.searchParams.set("point",code);else if(region)u.searchParams.set("region",region);u.hash=code?"atlas-detail":"atlas-library";return u.href}
function link(t,url){const a=node("a",t);a.href=url;a.className="research-link";return a}
function button(t,fn){const b=node("button",t);b.type="button";b.onclick=fn;return b}
const clean=(s)=>String(s||"").slice(0,40).replace(/[^\p{L}\p{N} ·-]/gu,"");
function context(){const q=new URLSearchParams(location.search);const code=(q.get("point")||"").toUpperCase();return {code:/^[A-Z]{1,5}[0-9]{1,3}$/.test(code)?code:"",name:clean(q.get("name")),meridian:clean(q.get("meridian")),region:clean(q.get("region"))}}
function question(t){const f=$("researchQuestion");if(f.value.trim()&&!confirm("将研习主题追加到现有问题，不会清除草稿。继续？"))return;const next=[f.value,t].filter(Boolean).join("\n");if(next.length>f.maxLength){$("bridgeStatus").textContent="研读问题已达长度上限，请先整理现有内容。";return}f.value=next;f.dispatchEvent(new Event("input"));$("research").scrollIntoView({block:"start"})}
function init(items,findBook){const byId=new Map(items.map(b=>[String(b.id),b]));const grid=$("bridgeTopics");grid.replaceChildren();for(const [title,code,region,id,desc] of topics){const card=node("article","");card.className="bridge-card";card.append(node("h3",title),node("p",desc));const b=byId.get(id);if(b)card.append(button("候选书目："+b.title,()=>findBook(b)));card.append(link("查看身体部位 ↗",atlasURL("",region)));if(code)card.append(link("查看示例穴位 "+code+" ↗",atlasURL(code,"")));card.append(button("加入AI研读问题",()=>question(title+"： "+desc+" 请核对原文出处及现代证据。")));grid.append(card)}
const c=context();if(c.code||c.region){const label=[c.name,c.code,c.meridian,c.region].filter(Boolean).join(" · ");$("bridgeContext").hidden=false;$("bridgeContext").replaceChildren(node("h3","来自身体图谱的研习线索"),node("p",label+"（链接参数，需核对图谱）"),link("返回图谱 ↗",atlasURL(c.code,c.region)),button("将当前线索加入AI研读",()=>question("图谱研习线索："+label+"。请核对名称、传统文献出处及现代证据；不推导治疗方案。")));for(const id of ["431","301","299"]){const b=byId.get(id);if(b)$("bridgeContext").append(button("候选书目："+b.title,()=>findBook(b)))}}
$("bridgeStatus").textContent="已加载 "+topics.length+" 个研习主题；候选书目仅依据目录与题名，不代表正文已核验。"}
return {init,atlasURL,context};
})();