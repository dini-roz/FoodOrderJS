const divv=document.   querySelector(".divvv")
const idd=document.querySelector(".iid")
const idh=document.querySelector(".iih")
let u=1
const purchase=document.querySelector(".purchase--btn")
const f=sessionStorage.getItem("user")
const p=sessionStorage.getItem("invention")
const ppp=JSON.parse(p)
let s=0
const sum=()=>{
  
    ppp.forEach(element => {
      
         s+=element.price
        
    });
    s=s*u

  alert("מספר המנות שהזמנתה"+`${u}`)
alert(f+"הסכום לתשלום ל:"+u+"="+s)
purchase. onclick=() =>{
alert("!!!!!!!!!!!!!!!!!!!!!!!!!!!!תשלום בוצע בהצלחה")
location.href="../html/html1.html"
alert("פרטים ישלחו בהמשך תודההה ")
}
}
idh.onclick=()=>{
    u=idd.value
  sum()
}
// const body=document.querySelector(".body")


 

// alert(f)
// const div =document.createElement("div")
// divv.appendChild(div)
// const p=document.createElement("p")
// div.classList.add(`df`)
// p.classList.add(    `p`)
// div.appendChild(p)
// p.innerHTML="שלום ל:"+`${f}`
// alert(f)
// const pp=document.createElement("p")

// pp.classList.add(    `p`)
// div.appendChild(pp)
// pp.innerHTML="מספר טלפון"+`${f}`
// const ppp=document.createElement("p")

// ppp.classList.add(    `p`)
// div.appendChild(ppp)
// ppp.innerHTML="תאריך הזמנה"+`${f}`
// purchase.onclick=()=>{
   
//     location.href="../html/html1.html"
//  }
  