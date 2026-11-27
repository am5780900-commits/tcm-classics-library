"use strict";
const Seasonal=(()=>{
const terms=[["立春","春","慢慢舒展","头颈","head","早晨留一点时间活动","增加蔬菜种类","散步时留意颈肩放松","春意初生，不必急着奔跑"],["雨水","春","留意湿冷","足踝","foot","雨天及时换下湿衣鞋","规律饮水与进餐","选择干燥安全的步行环境","细雨有声，生活有序"],["惊蛰","春","唤醒日常活动","肩背","back","固定起床时间","三餐均衡","久坐后起身轻柔活动","万物渐醒，身体也有自己的节奏"],["春分","春","动静平衡","腰腹","front","保持规律睡眠","主食与蔬菜搭配","在舒适范围内散步","昼夜平分，给忙碌与休息各留一席"],["清明","春","走向户外","足踝","foot","外出留意天气与花粉","携带饮水","选择平坦路线步行","清风拂面，把日子过得清明"],["谷雨","春","照顾日常节律","髋膝","side","潮湿天气注意衣物干爽","食物妥善保存","雨天可选择室内活动","雨生百谷，成长自有时序"],["立夏","夏","适应渐暖天气","肩背","back","保持卧室舒适通风","按需饮水","避开炎热时段活动","夏日渐长，心不必匆忙"],["小满","夏","适度而行","腰腹","front","忙碌中安排短暂休息","规律进餐，不必过饱","活动量循序渐进","小满即好，凡事留一点余地"],["芒种","夏","忙中有序","头颈","head","给睡眠预留时间","备好简单均衡的餐食","工作间隙改变姿势","忙有所得，闲有所养"],["夏至","夏","避暑与休息","足踝","foot","高温时减少户外暴晒","按需补水，避免过量饮酒","选择清凉时段活动","日长至此，也别忘了休息"],["小暑","夏","清凉生活","腰腹","front","保持室内适宜温度","注意食物卫生","炎热时降低运动强度","暑气渐浓，日子可以慢一点"],["大暑","夏","安全度夏","髋膝","side","关注高温预警","按需补水，有限水医嘱者遵医嘱","避开酷热，必要时室内活动","盛夏有热烈，也需要清凉"],["立秋","秋","调整作息","肩背","back","逐步恢复规律作息","保持饮食多样","根据实际气温安排活动","秋意初至，不急着告别夏天"],["处暑","秋","温差中的照顾","头颈","head","早晚按需增减衣物","规律饮水","选择舒适时段散步","暑气渐退，给自己一点从容"],["白露","秋","关注舒适与保暖","足踝","foot","根据温度选择衣被","三餐搭配适量蛋白质","穿合脚鞋出门","露白风清，照顾好每一个清晨"],["秋分","秋","平衡生活","腰腹","front","保持稳定睡眠时间","均衡饮食","安排适量活动与休息","秋色平分，生活不必偏向忙碌"],["寒露","秋","适应转凉","髋膝","side","外出注意保暖","选择自己喜欢的温热餐食","活动前逐渐热身","寒意渐深，温暖从日常开始"],["霜降","秋","稳稳入冬","足踝","foot","注意湿滑路面","保持规律进餐","在安全环境练习日常步行","霜落有序，步履从容"],["立冬","冬","向内安顿","肩背","back","保持卧室温暖舒适","均衡饮食，不盲目进补","适量活动，避免久坐","冬日开启，把自己照顾好"],["小雪","冬","清寒入序","头颈","head","留意室内温湿度与睡眠","按需饮水，保持饮食多样","舒适范围内活动肩颈","清寒入序，向内安顿"],["大雪","冬","温暖与安全","足踝","foot","寒冷天气注意防滑保暖","规律进餐","选择安全的室内或户外活动","雪意渐浓，温暖不必声张"],["冬至","冬","给休息留位置","腰腹","front","保持规律睡眠","节日饮食适量","餐后适时轻松走动","长夜有尽，日光渐长"],["小寒","冬","稳步过冬","髋膝","side","关注寒潮与室内温度","均衡摄入各类食物","活动前充分热身","小寒虽冷，生活仍有暖意"],["大寒","冬","收整与准备","肩背","back","安排休息与生活整理","保持三餐规律","根据天气与能力适量活动","岁寒将尽，慢慢迎接新的春天"]];
const $=id=>document.getElementById(id), DAY=86400000, rad=Math.PI/180;
const norm=x=>((x%360)+360)%360;
function longitude(ms){const T=(ms/DAY+2440587.5-2451545)/36525;const L=280.46646+36000.76983*T+0.0003032*T*T;const M=(357.52911+35999.05029*T-0.0001537*T*T)*rad;return norm(L+(1.914602-0.004817*T-0.000014*T*T)*Math.sin(M)+(0.019993-0.000101*T)*Math.sin(2*M)+0.000289*Math.sin(3*M)-0.00569-0.00478*Math.sin((125.04-1934.136*T)*rad));}
function dateOf(y,i){const guess=Date.UTC(y,1,4)+i*365.2422/24*DAY;let lo=guess-4*DAY,hi=guess+4*DAY,target=norm(315+i*15);for(let j=0;j<36;j++){const mid=(lo+hi)/2;if(norm(longitude(mid)-target+180)-180<0)lo=mid;else hi=mid;}return Math.floor(((lo+hi)/2+8*3600000)/DAY);}
function today(){return Math.floor((Date.now()+8*3600000)/DAY);}
const fmt=d=>new Date(d*DAY).toISOString().slice(0,10);
const short=d=>fmt(d).slice(5).replace('-','/');
function schedule(y){return Array.from({length:24},(_,i)=>({y,i,d:dateOf(y,i)}));}
function context(d){const y=new Date(d*DAY).getUTCFullYear(),all=[...schedule(y-1),...schedule(y),...schedule(y+1)];let current=all.filter(t=>t.d<=d).pop(),near=all.find(t=>Math.abs(t.d-d)<=3);return {current,near};}

const phases=["提前准备","整理节奏","留意身体","节气当天","温和实践","保持规律","回顾与延续"];
const regions={"头颈":"头颈","肩背":"背部","腰腹":"躯干","髋膝":"下肢","足踝":"足部"};
const key="tcm-seasonal-assets-v1";
let selected,offset=0,records={},dirty=false,books,find;
const node=(tag,t)=>{const e=document.createElement(tag);e.textContent=t;return e};
const button=(t,fn)=>{const b=node("button",t);b.type="button";b.onclick=fn;return b};
const say=t=>$("seasonStatus").textContent=t;
const recordKey=()=>selected.y+"-"+selected.i+"-"+offset;
function action(t,o){return [t[5],t[6],t[7],t[5]+"；"+t[7],t[7],t[6],"回顾这几天的睡眠、活动与舒适感，保留一个适合自己的习惯"][o+3]}
function draft(){const t=terms[selected.i];return t[0]+"｜"+t[8]+"\n\n"+action(t,offset)+"\n\n今天，你想给自己的生活留一点怎样的空间？\n\n顺着节气养身体，自由自在\n#放轻松·乐自在 #顺时而活"}
function canMove(){return !dirty||confirm("当前编辑尚未保存，切换将放弃未保存修改。继续？")}
function choose(y,i,o=0){if(!canMove())return;selected={y,i,d:dateOf(y,i)};offset=o;render()}
function reset(){const c=context(today());const s=c.near||c.current;choose(s.y,s.i,c.near?today()-s.d:0)}
function move(n){let i=selected.i+n,y=selected.y;if(i<0){i=23;y--}if(i>23){i=0;y++}choose(y,i)}
function render(){const t=terms[selected.i];$("seasonYear").value=selected.y;$("seasonTitle").textContent=t[0]+" · "+t[2];$("seasonDate").textContent=fmt(selected.d)+"（北京时间参考日，非官方历书）";$("seasonMotto").textContent=t[8];
const grid=$("seasonCalendar");grid.replaceChildren();for(let k=0;k<4;k++){grid.append(node("h3",["春","夏","秋","冬"][k]));const row=node("div","");row.className="season-grid";for(let j=0;j<6;j++){const i=k*6+j,b=button(terms[i][0]+" "+short(dateOf(selected.y,i)),()=>choose(selected.y,i));b.setAttribute("aria-pressed",String(i===selected.i));row.append(b)}grid.append(row)}
const days=$("seasonDays");days.replaceChildren();for(let o=-3;o<=3;o++){const b=button((o===0?"当天":o<0?"前"+(-o)+"天":"后"+o+"天")+" "+short(selected.d+o),()=>choose(selected.y,selected.i,o));b.setAttribute("aria-pressed",String(o===offset));days.append(b)}
$("seasonAction").textContent=phases[offset+3]+"｜"+action(t,offset);$("seasonHabits").textContent="起居："+t[5]+"；饮食："+t[6]+"；活动："+t[7]+"。";
const list=$("seasonBooks");list.replaceChildren();for(const id of ["437",offset===-2||offset===2?"009":"554"]){const b=books.get(id);if(b)list.append(button("候选书目："+b.title,()=>find(b)))}
const u=new URL("https://am5780900-commits.github.io/3d-body-balance-atlas/");u.searchParams.set("region",regions[t[3]]);u.hash="atlas-library";$("seasonAtlas").href=u.href;$("seasonAtlas").textContent="3D身体观察 · "+t[3]+" ↗";
const v=records[recordKey()];$("seasonCopyText").value=v?.copy??draft();$("seasonNote").value=v?.note??"";$("seasonState").value=v?.state??"草稿";dirty=false;stats();say("当前："+fmt(selected.d+offset)+" · "+(v?"已保存":"尚未保存"));
}
function stats(){const all=Object.entries(records).filter(([k])=>k.startsWith(selected.y+"-"));$("seasonProgress").textContent=selected.y+" 立春年度 · 已保存 "+all.length+"/168 日 · 手动标记已发布 "+all.filter(([,v])=>v.state==="已发布").length+" 日"}
function save(){const v={copy:$("seasonCopyText").value,note:$("seasonNote").value,state:$("seasonState").value,updated:new Date().toISOString()};const next={...records,[recordKey()]:v};try{localStorage.setItem(key,JSON.stringify(next));records=next;dirty=false;stats();say("已保存到当前浏览器。")}catch(e){say("保存失败，请复制文案或导出当前卡片。")}}
function download(name,body,type){const u=URL.createObjectURL(new Blob([body],{type}));const a=node("a","");a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000)}
function card(){const t=terms[selected.i];return ["# "+t[0]+" · "+phases[offset+3],fmt(selected.d+offset),"原创生活提示（非古籍引文、非诊疗建议）","## 朋友圈文案",$("seasonCopyText").value,"## 研读与复核",$("seasonNote").value||"待复核","## 发布状态（手动记录）",$("seasonState").value].join("\n\n")}
function init(items,findBook){books=new Map(items.map(b=>[String(b.id),b]));find=findBook;try{const raw=JSON.parse(localStorage.getItem(key)||"{}");if(raw&&typeof raw==="object"&&!Array.isArray(raw))for(const [k,v] of Object.entries(raw))if(valid(k,v))records[k]=v}catch(e){say("本机记录读取失败")}
$("seasonPrev").onclick=()=>move(-1);$("seasonNext").onclick=()=>move(1);$("seasonToday").onclick=reset;$("seasonYear").onchange=()=>{const y=Number($("seasonYear").value);if(Number.isInteger(y)&&y>=1900&&y<=2100)choose(y,selected.i);$("seasonYear").value=selected.y};
for(const id of ["seasonCopyText","seasonNote","seasonState"])$(id).addEventListener("input",()=>{dirty=true;say("有未保存修改")});
$("seasonSave").onclick=save;$("seasonCopy").onclick=async()=>{try{await navigator.clipboard.writeText($("seasonCopyText").value);say("已复制，尚未发布。")}catch(e){$("seasonCopyText").focus();$("seasonCopyText").select();say("请手动复制选中的文案。")}};
$("seasonCard").onclick=()=>download("节气-"+fmt(selected.d+offset)+".md",card(),"text/markdown;charset=utf-8");
$("seasonBackup").onclick=()=>download("顺时而活-备份.json",JSON.stringify({version:1,records},null,2),"application/json");
$("seasonRestore").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;try{if(f.size>10000000)throw Error();const d=JSON.parse(await f.text());if(d.version!==1||!d.records||typeof d.records!=="object"||Array.isArray(d.records)||!Object.entries(d.records).every(([k,v])=>valid(k,v)))throw Error();if(!confirm("恢复将合并备份，同一日期以导入记录为准。未保存编辑会丢失，继续？"))return;const next={...records,...d.records};localStorage.setItem(key,JSON.stringify(next));records=next;render();say("备份恢复成功。")}catch(e){say("恢复失败：文件格式或存储空间异常。")}};
$("seasonResearch").onclick=()=>{const f=$("researchQuestion"),t=terms[selected.i];const q=t[0]+" · "+phases[offset+3]+"：围绕"+t[2]+"，核对《黄帝内经素问》等候选书目的具体篇章、版本与原文，区分传统观念和现代证据；结合当地实际天气提出非诊疗生活科普，不虚构引文。";if(f.value.trim()&&!confirm("追加到现有研读问题？"))return;const next=[f.value,q].filter(Boolean).join("\n");if(next.length>f.maxLength){say("研读问题已达长度上限。");return}f.value=next;f.dispatchEvent(new Event("input"));$("research").scrollIntoView({block:"start"})};
const p=new URLSearchParams(location.search),i=terms.findIndex(t=>t[0]===p.get("term")),y=Number(p.get("year")),o=Number(p.get("day"));if(i>=0&&Number.isInteger(y)&&y>=1900&&y<=2100)choose(y,i,Number.isInteger(o)&&o>=-3&&o<=3?o:0);else reset();
}
function valid(k,v){const m=/^(\d{4})-(\d{1,2})-(-?[0-3])$/.exec(k);return !!m&&+m[1]>=1900&&+m[1]<=2100&&+m[2]>=0&&+m[2]<24&&v&&typeof v.copy==="string"&&v.copy.length<=6000&&typeof v.note==="string"&&v.note.length<=12000&&["草稿","已复核","已发布"].includes(v.state)}
return {init,dateOf,terms,action,valid};
})();