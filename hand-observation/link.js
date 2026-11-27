"use strict";
const HandLink=(()=>{
const $=id=>document.getElementById(id), atlas="https://am5780900-commits.github.io/3d-body-balance-atlas/", regions=[["BODY-HAND","手部"],["BODY-UPPER","上肢"],["BODY-HEAD","头颈"],["BODY-BACK","背部"],["BODY-TRUNK","躯干"],["BODY-LOWER","下肢"],["BODY-FOOT","足部"]];
function url(code){const r=regions.find(x=>x[0]===code);if(!r)throw Error("未知部位");return atlas+"?region="+encodeURIComponent(r[1])+"#atlas-library"}
function say(t){$("linkStatus").textContent=t}
function gate(){const ok=$("captureConsent").checked;$("linkFields").disabled=!ok;if(!ok){$("linkConfirm").checked=false;say("已撤回授权")}}
function exportRef(){try{if(!$("captureConsent").checked||!$("linkConfirm").checked)throw Error("请先确认归档授权");const v=HandCompare.selectedReference();const u=URL.createObjectURL(new Blob([JSON.stringify(v,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=u;a.download="掌中有知-阶段索引.json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);say("已发起索引下载；请在家庭手册中选择成员并手动导入。完整报告与影像仍需自行保管。")}catch(e){say(e.message)}}
function init(){for(const [code,label] of regions){const o=document.createElement("option");o.value=code;o.textContent=label+" · "+code;$("linkRegion").append(o)}const change=()=>{$("linkAtlas").href=url($("linkRegion").value)};$("linkRegion").onchange=change;change();$("linkExport").onclick=exportRef;window.addEventListener("handcapturechange",gate);window.addEventListener("pagehide",()=>{$("linkConfirm").checked=false});gate()}
return {init,url,regions};
})();HandLink.init();