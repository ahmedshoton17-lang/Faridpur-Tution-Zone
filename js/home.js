document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("quickSearch").addEventListener("submit", e => {
  e.preventDefault();
  const p = new URLSearchParams();
  ["subject","level","area"].forEach(id => { const v=document.getElementById(id).value; if(v) p.set(id,v); });
  location.href = "tutors.html?" + p.toString();
});
import("./teaching.js").then(({CLASSES,subjectsOf})=>{
  const level=document.getElementById("level"),subject=document.getElementById("subject");
  const fill=(el,first,list)=>{el.innerHTML="";el.add(new Option(first,""));list.forEach(v=>el.add(new Option(v,v)));};
  fill(level,"Any class",Object.keys(CLASSES));
  const subs=()=>fill(subject,level.value?"Any subject":"আগে ক্লাস বেছে নিন",subjectsOf(level.value));
  subs();level.addEventListener("change",subs);
});
