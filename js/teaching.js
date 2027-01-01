const basic=["Bangla","English","Mathematics","Science","Bangladesh & Global Studies","ICT","Religion"];
const ssc={Common:["Bangla","English","Mathematics","ICT","Religion","General Science","Bangladesh & Global Studies"],Science:["Physics","Chemistry","Biology","Higher Mathematics"],Arts:["History","Geography","Civics","Economics"],Commerce:["Accounting","Finance & Banking","Business Entrepreneurship"]};
const hsc={Common:["Bangla","English","ICT"],Science:["Physics","Chemistry","Biology","Higher Mathematics"],Arts:["History","Civics","Economics","Logic","Sociology","Social Work","Geography","Islamic History"],Commerce:["Accounting","Business Organization","Finance & Insurance","Marketing"]};
export const CLASSES={};
for(let i=1;i<=8;i++) CLASSES["Class "+i]={Subjects:basic};
CLASSES["Class 9"]=ssc; CLASSES["Class 10"]=ssc; CLASSES["HSC"]=hsc;
export const subjectsOf=c=>[...new Set(Object.values(CLASSES[c]||{}).flat())];
const tick=(v,on,attr)=>`<label style="display:inline-flex;gap:6px;align-items:center;margin:4px 12px 4px 0;width:auto"><input type="checkbox" style="width:auto" value="${v}" ${attr}${on?" checked":""}>${v}</label>`;
export const groups=(c,on=[])=>Object.entries(CLASSES[c]||{}).map(([g,list])=>`<div><b>${g}</b><br>${list.map(s=>tick(s,on.includes(s),"data-s")).join("")}</div>`).join("");
export function editor(box,saved={}){
  box.innerHTML=`<p><b>কোন কোন ক্লাস পড়াবেন?</b></p>`+Object.keys(CLASSES).map(c=>tick(c,!!saved[c],"data-c")).join("")+
    Object.keys(CLASSES).map(c=>{const on=saved[c]||[];return `<fieldset data-box="${c}"${saved[c]?"":" hidden"}><legend>${c}</legend>${tick("All subjects",on.includes("All"),"data-all")}${groups(c,on)}</fieldset>`;}).join("");
  box.addEventListener("change",e=>{if(e.target.hasAttribute("data-c"))box.querySelector(`[data-box="${e.target.value}"]`).hidden=!e.target.checked;});
}
export function read(box){
  const teach={};
  for(const c of box.querySelectorAll("[data-c]:checked")){
    const f=box.querySelector(`[data-box="${c.value}"]`);
    teach[c.value]=f.querySelector("[data-all]").checked?["All"]:[...new Set([...f.querySelectorAll("[data-s]:checked")].map(x=>x.value))];
  }
  const list=Object.values(teach);
  const error=!list.length?"অন্তত একটা ক্লাস বেছে নিন।":list.some(a=>!a.length)?"প্রতিটা ক্লাসের সাবজেক্ট অথবা All subjects বেছে নিন।":"";
  const subjects=[...new Set(list.flat())].map(s=>s==="All"?"All subjects":s).join(", ");
  return {error,data:{teach,classes:Object.keys(teach).join(", "),subjects}};
}
export const matches=(p,c,wanted)=>{
  const t=p.teach||{};
  const has=a=>a&&(a.includes("All")||wanted.every(s=>a.includes(s)));
  if(c) return !!has(t[c]);
  return !wanted.length||Object.values(t).some(has);
};
