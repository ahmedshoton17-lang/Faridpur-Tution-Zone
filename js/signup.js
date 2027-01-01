import {auth,db,configured} from "./firebase.js";
import {createUserWithEmailAndPassword,updateProfile} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {doc,setDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {toPhoto} from "./photo.js";
import {eduFields,eduKeys,eduError} from "./education.js";
import {editor,read} from "./teaching.js";
const $=id=>document.getElementById(id), form=$("signupForm"), role=$("role"), msg=$("message");
const requestedRole=new URLSearchParams(location.search).get("role");
if(["student","tutor"].includes(requestedRole)) role.value=requestedRole;
$("tutorFields").insertAdjacentHTML("beforeend",eduFields({},false));
editor($("teachBox"));
function toggle(){ $("tutorFields").hidden=role.value!=="tutor"; }
role.addEventListener("change",toggle); toggle();
form.addEventListener("submit",async e=>{
 e.preventDefault(); msg.className="message"; msg.textContent="";
 if(!configured){msg.classList.add("error");msg.textContent="Firebase config বসানো হয়নি। js/firebase.js ফাইল সম্পাদনা করো।";return;}
 const name=$("name").value.trim(),email=$("email").value.trim(),password=$("password").value,r=role.value;
 const t=read($("teachBox"));
 if(r==="tutor" && (t.error||!$("upazila").value)){msg.classList.add("error");msg.textContent=t.error||"Upazila বেছে নিন।";return;}
 const edu=Object.fromEntries(eduKeys.map(k=>[k,form.querySelector(`[name="${k}"]`).value]));
 const bad=r==="tutor"?eduError(edu):"";
 if(bad){msg.classList.add("error");msg.textContent=bad;return;}
 const btn=$("submitBtn");btn.disabled=true;btn.textContent="Creating account…";
 try{
  const file=r==="tutor"?$("photo").files[0]:null, photo=file?await toPhoto(file):"";
  const cred=await createUserWithEmailAndPassword(auth,email,password);
  await updateProfile(cred.user,{displayName:name});
  const profile={uid:cred.user.uid,name,role:r,status:r==="tutor"?"pending":"active",createdAt:serverTimestamp()};
  if(r==="tutor") Object.assign(profile,{...t.data,upazila:$("upazila").value,fee:Number($("fee").value||0),mode:$("mode").value},edu);
  if(photo) profile.photo=photo;
  await setDoc(doc(db,"users",cred.user.uid),profile);
  location.href="dashboard.html";
 }catch(err){msg.classList.add("error");msg.textContent=err.code==="auth/email-already-in-use"?"এই Email দিয়ে আগে account খোলা হয়েছে। Login করো।":err.message;}
 finally{btn.disabled=false;btn.textContent="Create account";}
});