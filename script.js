const chatBox=document.getElementById("chat-box");
const input=document.getElementById("user-input");
const sendBtn=document.getElementById("send-btn");

sendBtn.onclick=sendMessage;
input.addEventListener("keypress",e=>{if(e.key==="Enter")sendMessage();});

function sendMessage(){
let text=input.value.trim();
if(!text) return;
addMessage(text,"user");
input.value="";
setTimeout(()=>{addMessage(generateResponse(text.toLowerCase()),"ai");},400);
}

function addMessage(text,type){
let msg=document.createElement("div");
msg.className="message "+type;
msg.innerHTML=text;
chatBox.appendChild(msg);
chatBox.scrollTop=chatBox.scrollHeight;
}

function generateResponse(text){

if(text.includes("برمجة"))
return "ابدأ بـ HTML و CSS ثم JavaScript وبعدها React أو Backend.";

if(text.includes("فلوس"))
return "ممكن تكسب فلوس من العمل الحر، البرمجة، التجارة الإلكترونية أو صناعة المحتوى.";

if(text.includes("تخسيس"))
return "التخسيس الصحي يعتمد على أكل متوازن + رياضة + شرب مياه.";

if(text.includes("ذكاء اصطناعي"))
return "الذكاء الاصطناعي مجال يخلي الكمبيوتر يتعلم ويتخذ قرارات.";

if(text.includes("ازاي اذاكر"))
return "ذاكر 45 دقيقة وخد راحة 10 دقايق وراجع أسبوعيًا.";

if(text.match(/^[0-9+\-*/(). ]+$/)){
try{return "الناتج: "+eval(text);}
catch{return "عملية غير صحيحة";}
}

return "اسألني عن برمجة، فلوس، تخسيس، مذاكرة، ذكاء اصطناعي أو عملية حسابية.";
}

function toggleTheme(){
document.body.classList.toggle("light");
}

let deferredPrompt;
const installBtn=document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt",(e)=>{
e.preventDefault();
deferredPrompt=e;
installBtn.style.display="inline-block";
});

installBtn.addEventListener("click",()=>{
deferredPrompt.prompt();
});

if("serviceWorker" in navigator){
navigator.serviceWorker.register("service-worker.js");
}