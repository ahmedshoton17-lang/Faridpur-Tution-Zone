import {db} from "./firebase.js";
import {collection,getDocs,query,where} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {eduText} from "./education.js";
import {CLASSES,groups,matches} from "./teaching.js";
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search);
Object.keys(CLASSES).forEach(c=>$("level").add(new Option(c,c)));
["level","area"].forEach(k=>{if(params.has(k))$(k).value=params.get(k);});
const show=on=>{$("subjectBox").innerHTML=$("level").value?groups($("level").value,on):"";};
show(params.getAll("subject"));$("level").addEventListener("change",()=>show([]));
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function load(){
 const status=$("status"),results=$("results");status.textContent="Loading approved tutors…";results.innerHTML="";
 try{
  const q=query(collection(db,"users"),where("role","==","tutor"),where("status","==","approved"));
  const snap=await getDocs(q);let items=snap.docs.map(d=>d.data());
  const level=$("level").value,area=$("area").value,wanted=[...$("subjectBox").querySelectorAll("[data-s]:checked")].map(x=>x.value);
  items=items.filter(p=>matches(p,level,wanted)&&(!area||p.upazila===area));
  if(!items.length){status.textContent="এখনো কোনো matching approved tutor পাওয়া যায়নি। পরে আবার দেখো।";return;}
  status.textContent=`${items.length} জন approved tutor পাওয়া গেছে।`;
  results.innerHTML=items.map(p=>`<details class="card tutor-card"><summary style="cursor:pointer"><h3>${safe(p.name)}</h3><p><b>Subjects:</b> ${safe(p.subjects)}</p><p><b>Classes:</b> ${safe(p.classes)}</p><p style="color:#1668dc"><b>সম্পূর্ণ প্রোফাইল দেখুন / বন্ধ করুন</b></p></summary>${p.photo?`<img class="avatar" alt="" src="${safe(p.photo)}">`:""}<p><b>Area:</b> ${safe(p.upazila)}</p><p><b>Fee:</b> ৳${Number(p.fee||0).toLocaleString("en-BD")}</p><p><b>Mode:</b> ${safe(p.mode)}</p>${eduText(p)}</details>`).join("");
 }catch(err){status.classList.add("error");status.textContent="Tutor load error: "+err.message+" (Firebase index/Rules check করো)।";}
}
$("searchBtn").addEventListener("click",load);load();