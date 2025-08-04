
// const domb={
//     user: document.querySelector("#user"),
//     date: document.querySelector("#date"),
//     tel:document.querySelector("#tel"),
//     button:document.querySelector("#submit")
// }
/////ניסוי login
const loginn=document.querySelector(".loginn")
// const drowlogin=()=>{
const fromm=document.createElement("div")

fromm.classList.add(`form`)
loginn.appendChild(fromm)
const botmstop=document.createElement("button")
botmstop.innerHTML="❌"
   fromm.appendChild(botmstop)
   botmstop.classList.add(`x`)
const titlee=document.createElement("div")
titlee.innerHTML="שלום וברכה"
const subtitle=document.createElement("div")
subtitle.innerHTML+= "בא נבדוק אם יש לך תאריך פנוי"

titlee.classList.add(`title`)
subtitle.classList.add(`subtitle`)
fromm.appendChild(titlee)
fromm.appendChild(subtitle)
const divr=document.createElement("div")
fromm.appendChild(divr)
divr.classList.add(`input-container`)
divr.classList.add(`ic1`)

 const label=document.createElement("label")
 label.innerText=" נא הכנס שם"
 label.classList.add(`iLabel`)
 const divt=document.createElement("div")
divr.appendChild(label) 
const inputuzer=document.createElement("input")
inputuzer.type="text";
inputuzer.classList.add(`inputt`)
divr.appendChild(inputuzer)
//////////////////////////////////
const divtk=document.createElement("div")
fromm.appendChild(divtk)
divtk.classList.add(`input-container`)
divtk.classList.add(`ic2`)

 const labeltel=document.createElement("label")
 labeltel.innerText="טלפון"
 labeltel.classList.add(`iLabel`)
divtk.appendChild(labeltel)
const inputtel=document.createElement("input")
inputtel.type="number";
inputtel.classList.add(`inputt`)
divtk.appendChild(inputtel)
///////////////////////////////////////
const divdete=document.createElement("div")
fromm.appendChild(divdete)
divdete.classList.add(`input-container`)
divdete.classList.add(`ic2`)

 const labedete=document.createElement("label")
 labedete.innerText="תאריך הזמנה"
 labedete.classList.add(`iLabel`)
divdete.appendChild(labedete)
const inputdete=document.createElement("input")
inputdete.type="date";
inputdete.classList.add(`inputt`)
divdete.appendChild(inputdete)
const submit=document.createElement("button")
submit.classList.add(`submit`)
fromm.appendChild(submit)
submit.innerHTML="לבדיקה";


// }

// drowlogin();
botmstop.onclick=()=>{
    // location.href="../html/html1.html"
    history.back()
}

const arr=[];
const get =async()=>{
    console.log("here");
  const data=await fetch("../js/users.json");
 const users=await data.json();
  // console.log(users);
  localStorage.setItem("users", JSON.stringify(users))
  
}

const get1=()=>{
const users=localStorage.getItem("users");
users? localStorage.setItem("users",users):get();
}
get1();
const  login=()=>{
    console.log("dfg")
    const user={
    deta:inputdete.value,
         uzer:inputuzer.value,
    tel:inputtel.value,
    //  sal:[],
  
        // data:domb.date
    }
    
    const users=JSON.parse(localStorage.getItem('users'));
    const index= users.findIndex((u)=>u.deta==user.deta);
    ///////
//     const div=document.querySelector(".divlog")
// const divlo=document.createElement("div")
// div.appendChild(divlo)
// div.classList.add(`.divlo`)
// const textt=document.createElement("p")
// const  textty=document.createElement("p")
// textt.classList.add(`.pp`)
// textty.classList.add(`.pp`)
// div.appendChild(textt)
// div.appendChild(textty)
// textt.innerHTML=sessionStorage.getItem('user.deta'+" גגגגגג")
// console.log(textt)
//////////////////
  const div=document.querySelector(".divlog")
                   const loginnnkkk=()=>{
                  
                          location.href="../html/log.html"
                //    const dd=document.createElement("div")
                //    dd.classList.add(`dd`)
                //    div.appendChild(dd)
                //     const divlo=document.createElement("p")
                //     divlo.innerHTML="akuo"
                //     dd.appendChild(divlo)
                // divlo.classList.add(`.divlo`)
               
              }
    // index==-1?users.push(user):loginnnkkk()//null;
    // console.log(user.tel)
    if(index==-1){
      users.push(user)
      alert("שלום")
    
      const g=sessionStorage.getItem(user.tel)
      alert(`שלום ל${user.uzer}מספר הטלפון שלך ${user.tel}תאריך ההזמנה${user.deta}`)
      location.href="../html/html1.html"
    }
    else{
      // loginnnkkk()
      alert(`שלום ל${user.uzer}מספר הטלפון שלך ${user.tel}תאריך ההזמנה${user.deta}`+"   תאריך זה טפוס כבר אתם יכולים לנסות תאריך אחר")
    }
    // if(user.deta!=null){
    //  removeEventListener(lin())
    // }
    localStorage.setItem("users", JSON.stringify(users));
       
    const userJson=JSON.stringify(user);
         console.log(userJson)
    // arr=localStorage.getItem("users");

    sessionStorage.setItem("user",userJson);
    arr.push(sessionStorage.getItem("user"));
//   sessionStorage.setItem("users",arr)


}

submit.addEventListener("click",login)
// const body=document.querySelector('body')
// const alt=document.querySelector('.alt')
// const form=document.createElement('label')
// form.classList.add('.a')
// body.appendChild(form)
// form.innerHTML='fdfd'

// const timeoutId = setTimeout(() => {
//   mkpiza(),3000})

// const mkpiza=()=>{
   
//     alt.classList.remove('.alt')
// }