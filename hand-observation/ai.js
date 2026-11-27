"use strict";
const HandAI=(()=>{
const $=id=>document.getElementById(id), source="https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb";
const rules=[
["R01","观察规范","形态","只描述可见轮廓、排列与位置；不推断内部结构","项目观察契约 1.1"],
["R02","观察规范","皮肤","描述可见外观；保留光线与色彩误差，不推断内脏状态","项目观察契约 1.1"],
["R03","观察规范","活动","静态照片不能证明活动范围；记录实际动作或自述","项目观察契约 1.1"],
["R04","观察规范","握持","握力数值只来自实测，不由照片估计","项目观察契约 1.1"],
["R05","观察规范","感受","冷热麻痛等必须来自本人自述","项目观察契约 1.1"],
["R06","观察规范","习惯","生活习惯由本人提供，不从外观猜测","项目观察契约 1.1"],
["R07","观察规范","可辨识度","不清或未见时描述留空；部分可见只描述可见部分","项目观察契约 1.1"],
["R08","观察规范","复核","AI草稿不得直接覆盖人工记录；矛盾与未知单列","项目观察契约 1.1"],
["A01","现代解剖教材","腕骨","腕部骨架通常包含8块腕骨",source],
["A02","现代解剖教材","掌骨","手掌骨架通常包含5块掌骨",source],
["A03","现代解剖教材","指骨","通常有14块指骨，拇指2块，其余各3块",source],
["A04","现代解剖教材","关节","掌指关节连接掌骨与近节指骨；指间关节连接相邻指骨",source],
["T01","传统文化待求证","经络与手部","仅作为经典研习主题；需核对原文、版本及语境，不作影像诊断依据","待核实经典原文"],
["T02","传统文化待求证","手部养护","传统养护说法需独立求证，不视为现代临床有效性证据","待核实经典原文"]
];
const states=["清楚","部分","不清","未见"],slots=["左手","右手"].flatMap(s=>["掌面","手背","拇指侧面"].map(v=>s+"-"+v));
let draft=null;
function exact(o,keys){return o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.prototype.hasOwnProperty.call(o,k))}
function str(x,n){return typeof x==="string"&&x.length<=n}
function validate(v,slot){if(!exact(v,["schema","slot","observations","questions","limitations"])||v.schema!=="hand-ai-draft/1.0"||!slots.includes(v.slot)||v.slot!==slot||!Array.isArray(v.observations)||v.observations.length!==2)throw Error("格式或手别视角不匹配");const seen=new Set();for(const e of v.observations){if(!exact(e,["id","visibility","description"])||!["shape","skin"].includes(e.id)||seen.has(e.id)||!states.includes(e.visibility)||!str(e.description,500)||(["未见","不清"].includes(e.visibility)?e.description!=="":!e.description.trim()))throw Error("影像字段无效或不可见内容被补造");seen.add(e.id)}for(const k of ["questions","limitations"])if(!Array.isArray(v[k])||v[k].length>8||!v[k].every(x=>str(x,300)&&x.trim()))throw Error("待确认问题与限制字段无效");return true}
function sample(slot){return {schema:"hand-ai-draft/1.0",slot,observations:["shape","skin"].map(id=>({id,visibility:"未见",description:""})),questions:["请本人确认拍摄方向"],limitations:["虚构示例，无真实照片"]}}
function prompt(slot){return ["你是手部影像观察记录助手，不是诊断工具。仅观察用户另行主动提供并获授权的单张照片，手别视角由用户指定："+slot+"。若未提供照片，两个影像项均为未见。","不识别身份或指纹，不判断掌纹命运、疾病、体质、内脏、疗效或健康指数。只记录形态与皮肤可见外观，光照影响颜色。活动、握力、感受、习惯不从静态照片推测；可列为待本人确认的问题。","清楚/部分需实际可见描述；不清/未见描述必须为空。疑问与限制分列，不虚构来源。只输出以下结构的JSON，不加Markdown围栏，不增加字段：",JSON.stringify(sample(slot),null,2),"以上为结构示例，不是观察结论，请按实际可见情况替换。"].join("\n")}
function say(t){$("aiStatus").textContent=t}
function invalidate(){draft=null;$("aiReviewed").checked=false;$("aiReview").value="";$("aiPreview").textContent="";$("aiExport").disabled=true}
function clear(){invalidate();$("aiInput").value="";$("aiExternal").checked=false;$("aiPrompt").value="";$("aiProvider").value="";say("已清除AI工作台")}
function gate(){const ok=$("captureConsent").checked;$("aiFields").disabled=!ok;if(!ok)clear()}
function renderRules(){const root=$("aiRules"),q=$("aiSearch").value.trim().toLowerCase(),cat=$("aiCategory").value;root.replaceChildren();for(const [id,type,title,body,src] of rules){if(cat&&cat!==type||q&&![id,type,title,body].join(" ").toLowerCase().includes(q))continue;const a=document.createElement("article"),h=document.createElement("h3"),p=document.createElement("p"),s=document.createElement("small");h.textContent=id+" · "+title;p.textContent=body;s.textContent=type+"｜"+(src===source?"OpenStax Anatomy and Physiology 2e §8.2（教材，非疗效证据）":src);a.append(h,p,s);if(src===source){const l=document.createElement("a");l.href=source;l.textContent="查看教材来源";a.append(document.createElement("br"),l)}root.append(a)}}
function init(){for(const s of slots){const o=document.createElement("option");o.value=o.textContent=s;$("aiSlot").append(o)}
$("aiSearch").oninput=renderRules;$("aiCategory").onchange=renderRules;renderRules();
$("aiSlot").onchange=()=>{invalidate();$("aiInput").value="";$("aiPrompt").value=""};
$("aiGenerate").onclick=()=>{$("aiPrompt").value=prompt($("aiSlot").value);say("已生成通用提示词，不包含个人资料")};
$("aiCopy").onclick=async()=>{if(!$("aiExternal").checked){say("请先确认外部AI使用边界");return}try{await navigator.clipboard.writeText($("aiPrompt").value||prompt($("aiSlot").value));say("已复制通用提示词，请自行决定是否使用外部工具")}catch{say("复制不可用，请手动选取提示词")}};
$("aiExample").onclick=()=>{invalidate();$("aiInput").value=JSON.stringify(sample($("aiSlot").value),null,2);say("已载入虚构示例")};
$("aiInput").oninput=invalidate;$("aiProvider").oninput=invalidate;
$("aiValidate").onclick=()=>{invalidate();try{const raw=$("aiInput").value;if(raw.length>20000)throw Error("JSON超过20000字符");const v=JSON.parse(raw);validate(v,$("aiSlot").value);draft=v;$("aiPreview").textContent=JSON.stringify(v,null,2);say("结构校验通过；尚未核实真实性、安全性或医学内容")}catch(e){say(e.message)}};
function review(){ $("aiExport").disabled=!(draft&&$("aiReviewed").checked&&$("aiReview").value.trim()&&$("aiProvider").value.trim()) }
$("aiReview").oninput=()=>{$("aiReviewed").checked=false;review()};$("aiReviewed").onchange=review;
$("aiExport").onclick=()=>{if(!draft||!$("aiReviewed").checked||!$("aiReview").value.trim()||!$("aiProvider").value.trim())return;const v={schema:"hand-ai-reviewed/1.0",source:"外部AI或虚构示例（人工填写）",provider:$("aiProvider").value.trim(),review:$("aiReview").value.trim(),reviewedAt:new Date().toISOString(),draft};const u=URL.createObjectURL(new Blob([JSON.stringify(v,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=u;a.download="掌中有知-AI辅助复核.json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);say("已发起导出独立AI辅助记录，不含图片，不覆盖六维记录")};
$("aiClear").onclick=clear;window.addEventListener("handcapturechange",gate);window.addEventListener("pagehide",clear);gate()}
return {init,validate,sample,prompt,rules,reportReview:()=>{if(!draft||!$('aiReviewed').checked||!$('aiReview').value.trim()||!$('aiProvider').value.trim())return null;return JSON.parse(JSON.stringify({provider:$('aiProvider').value.trim(),review:$('aiReview').value.trim(),draft}));}};
})();HandAI.init();