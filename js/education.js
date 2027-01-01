// SSC/HSC তথ্য
const boards=["Dhaka","Rajshahi","Cumilla","Jashore","Chattogram","Barishal","Sylhet","Dinajpur","Mymensingh","Madrasah","Technical"];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const exams=[["ssc","SSC"],["hsc","HSC"]];
export const eduKeys=exams.flatMap(([k])=>[k+"Result",k+"Year",k+"Board"]);
export const eduFields=(p={},required=true)=>exams.map(([k,n])=>{
  const r=required?" required":"";
  return `<label>${n} Result (GPA)<input name="${k}Result" type="number" min="1" max="5" step="0.01" value="${esc(p[k+"Result"])}"${r}></label>
<label>${n} Passing year<input name="${k}Year" type="number" min="1980" max="${new Date().getFullYear()}" value="${esc(p[k+"Year"])}"${r}></label>
<label>${n} Board<select name="${k}Board"${r}><option value="">Select board</option>${boards.map(b=>`<option${p[k+"Board"]===b?" selected":""}>${b}</option>`).join("")}</select></label>`;
}).join("");
export function eduError(d){
  for(const [k,n] of exams){
    const g=Number(d[k+"Result"]), y=Number(d[k+"Year"]);
    if(!(g>=1&&g<=5)) return n+" রেজাল্ট (GPA 1 থেকে 5) দাও।";
    if(!(Number.isInteger(y)&&y>=1980&&y<=new Date().getFullYear())) return n+" পাসের সাল ঠিকভাবে দাও।";
    if(!d[k+"Board"]) return n+" বোর্ড বেছে নাও।";
  }
  return "";
}
export const eduText=p=>exams.map(([k,n])=>`<p><b>${n}:</b> ${p[k+"Result"]?`GPA ${esc(p[k+"Result"])}, ${esc(p[k+"Year"])}, ${esc(p[k+"Board"])}`:"দেওয়া হয়নি"}</p>`).join("");
