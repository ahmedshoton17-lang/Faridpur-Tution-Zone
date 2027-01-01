import {auth,db} from "./firebase.js";
import {onAuthStateChanged,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {doc,getDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {updateDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {toPhoto} from "./photo.js";
import {eduFields,eduError,eduText} from "./education.js";
import {editor,read} from "./teaching.js";
const $=id=>document.getElementById(id);
$("logoutBtn").addEventListener("click",async()=>{await signOut(auth);location.href="index.html";});
onAuthStateChanged(auth,async user=>{
 if(!user){location.href="login.html";return;}
 try{
  const snap=await getDoc(doc(db,"users",user.uid));
  if(!snap.exists()){$("profile").textContent="Profile পাওয়া যায়নি। আবার signup করো অথবা support-এর সঙ্গে যোগাযোগ করো।";return;}
  const p=snap.data();$("welcome").textContent=`Welcome, ${p.name}`;
  $("roleText").textContent=p.role==="tutor"?"Tutor dashboard":"Student dashboard";
  if(p.role==="tutor"){
   $("profile").innerHTML=`<h2>Your tutor profile</h2><p><b>Status:</b> <span class="status">${p.status}</span></p><p><b>Subjects:</b> ${safe(p.subjects)}</p><p><b>Classes:</b> ${safe(p.classes)}</p><p><b>Upazila:</b> ${safe(p.upazila)}</p><p><b>Fee:</b> ৳${Number(p.fee||0).toLocaleString("en-BD")}</p><p><b>Mode:</b> ${safe(p.mode)}</p>${p.status==="pending"?"<p>Your profile will appear after admin approval.</p>":p.status==="approved"?"<p>Your profile is approved and visible in tutor search.</p>":"<p>Your profile was not approved and is not visible in tutor search.</p>"}`;
   $("profile").insertAdjacentHTML("afterbegin",`<img class="avatar" id="preview" alt="Tutor photo" ${p.photo?`src="${safe(p.photo)}"`:"hidden"}><label>Add / change photo <input id="photo" type="file" accept="image/*"></label><p id="photoMsg" role="status"></p>`);
   $("photo").addEventListener("change",async e=>{
    const file=e.target.files[0]; if(!file)return;
    try{$("photoMsg").textContent="Uploading…";const photo=await toPhoto(file);
     await updateDoc(doc(db,"users",user.uid),{photo});
     $("preview").src=photo;$("preview").hidden=false;$("photoMsg").textContent="ছবি save হয়েছে।";
    }catch(err){$("photoMsg").textContent="Photo save হয়নি: "+err.message;}
   });
   const ups=["Faridpur Sadar","Boalmari","Alfadanga","Madhukhali","Bhanga","Nagarkanda","Sadarpur","Charbhadrasan","Saltha"];
   const opts=(list,cur)=>list.map(o=>`<option${o===cur?" selected":""}>${o}</option>`).join("");
   $("profile").insertAdjacentHTML("beforeend",`${eduText(p)}<h3>Edit profile</h3><form id="editForm">
    <label>Name<input name="name" required value="${safe(p.name)}"></label>
    <div id="teachBox"></div>
    <label>Upazila<select name="upazila"><option value="">Select upazila</option>${opts(ups,p.upazila)}</select></label>
    <label>Monthly fee (BDT)<input name="fee" type="number" min="0" value="${Number(p.fee||0)}"></label>
    <label>Teaching mode<select name="mode">${opts(["In-person","Online","Both"],p.mode)}</select></label>
    ${eduFields(p)}
    <button class="btn full">Save changes</button><p id="editMsg" class="message" role="status"></p></form>`);
   editor($("teachBox"),p.teach);
   $("editForm").addEventListener("submit",async e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(e.target));
    data.name=data.name.trim();data.fee=Number(data.fee||0);
    if(!data.name){$("editMsg").textContent="নাম লেখো।";return;}
    const bad=eduError(data);if(bad){$("editMsg").textContent=bad;return;}
    const t=read($("teachBox"));if(t.error){$("editMsg").textContent=t.error;return;}Object.assign(data,t.data);
    try{$("editMsg").textContent="Saving…";await updateDoc(doc(db,"users",user.uid),data);location.reload();}
    catch(err){$("editMsg").textContent="Save হয়নি: "+err.message;}
   });
  }else{$("profile").innerHTML=`<h2>Student account</h2><p><b>Name:</b> ${safe(p.name)}</p><p><b>Email:</b> ${safe(user.email)}</p><p>Use Find Tutors to browse approved tutors.</p>`;}
 }catch(err){$("profile").textContent="Profile load error: "+err.message;}
});
function safe(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}