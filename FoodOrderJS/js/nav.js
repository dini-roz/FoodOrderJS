
//פונקציה מצירת- ניווט
const dombb={
    nav:document.querySelector(".nav")
}
const navv=document.createElement("div")
navv.classList.add(`navv`)
dombb.nav.appendChild(navv);
const main=document.createElement("p")
main.innerHTML="ראשי"

navv.appendChild(main)
main.classList.add(`ppp`);
const taprit=document.createElement("p")
taprit.innerHTML="תפריט";
navv.appendChild(taprit)
taprit.classList.add(`ppp`);
const loginnn=document.createElement("p")
loginnn.innerHTML="רישום";
navv.appendChild(loginnn)
loginnn.classList.add(`ppp`);
const inviting=document.createElement("p");
inviting.innerHTML="להזמנה";
navv.appendChild(inviting)
inviting.classList.add(`ppp`);
const link=()=>{
  
    location.href="../html/html1.html"
   
}
main.addEventListener("click",link)
const linkk=()=>{
    location.href="../html/htmldrow.html"
    
}
taprit.addEventListener("click",linkk)

const lin =()=>{
    const e=sessionStorage.getItem("user")
    // e?: location.href="../html/login.html"
   if(e!=null){
    location.href="../html/html1.html"
    alert(e)
   }
   else{
    location.href="../html/login.html"
   
   }
}

loginnn.addEventListener("click",lin)
const l=()=>{
    const e=sessionStorage.getItem("user")
    if(e==null){
        location.href="../html/login.html"
    }
    else
    location.href="../html/ff.html"
}
inviting.addEventListener("click",l)
const timeoutIde = setTimeout(() => {
    console.log("tt");
    const exist=sessionStorage.getItem("user")
    exist?null:location.href="../html/login.html";
 },6000)