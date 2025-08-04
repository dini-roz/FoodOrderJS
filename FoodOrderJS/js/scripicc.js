
console.log("swd")
 const  opt=document.querySelector('.opt')


  
const options=document.createElement("div")
opt.appendChild(options)
options.classList.add(`options`)

const p1=document.createElement("button")
options.appendChild(p1)
p1.innerHTML="מנות ראשונות"
p1.classList.add(`optionsHover`)
const p2=document.createElement("button")
options.appendChild(p2)
p2.innerHTML="סלטים"
p2.classList.add(`optionsHover`)
const p3=document.createElement("button")
options.appendChild(p3)
p3.innerHTML="מנות עיקריות"
p3.classList.add(`optionsHover`)
const p4=document.createElement("button")
options.appendChild(p4)
p4.innerHTML="תוספות"
p4.classList.add(`optionsHover`)
const p60=document.createElement("button")
options.appendChild(p60)
p60.innerHTML="קינוחים"
p60.classList.add(`optionsHover`)
// const items=[];
//  console.log("rtrtrt")
// const drow1=()=>{
 
  

  
// }

// p1.addEventListener("click",drow1)
///////////
const warp=document.querySelector(".warp")
// console.log("swd")
//  const  opt=document.querySelector('.opt')


  
// const options=document.createElement("div")
// opt.appendChild(options)
// options.classList.add(`options`)

// const p1=document.createElement(`p`)
// options.appendChild(p1)
// p1.innerHTML="מנות ראשונות"
// p1.classList.add(`optionsHover`)
// const p2=document.createElement("p")
// options.appendChild(p2)
// p2.innerHTML="סלטים"
// p2.classList.add(`optionsHover`)
// const p3=document.createElement(`p`)
// options.appendChild(p3)
// p3.innerHTML="מנות עיקריות"
// p3.classList.add(`optionsHover`)
// const p4=document.createElement(`p`)
// options.appendChild(p4)
// p4.innerHTML="תוספות"
// p4.classList.add(`optionsHover`)
// const p5=document.createElement("p")
// options.appendChild(p5)
// p5.innerHTML="קינוחים"
// p5.classList.add(`optionsHover`)








const arr=[];
const getFood=async()=>{
    console.log("here");
  const data=await fetch("../js/food.json");
 const food=await data.json();
  // console.log(food); 
 
 const ff= localStorage.setItem("foods", JSON.stringify(food))
}
// const arrr=[]
// const drow=()=>{

//   const addToInvite=()=>{
//     console.log("huy5rt56i99")
   
//     // const invited=localStorage.setItem()
//   }
 
const ffff=localStorage.getItem("foods")
 
 
 
const fff=JSON.parse(ffff)
 console.log(fff)

//  fff.forEach(element => {
 
    // const containBook=document.createElement("div");
    // const book=document.createElement("div");
    // book.classList.add("book");
    // warp.appendChild(containBook);
    // containBook.appendChild(book);
    // const div=document.createElement("div");
    // book.appendChild(div);
    // const title=document.createElement("p");
    // title.innerText=element.name;
    // div.appendChild(title);
    // const price=document.createElement("p");
    // price.innerText=element.price;
    // div.appendChild(price);
    // const buttom=document.createElement("input");
    // buttom.type="checkbox"
    // div.appendChild(buttom);
    // const insertSal=document.createElement("p");
    // insertSal.innerText="הוספה לסל";
    // buttom.appendChild(insertSal);
    //          buttom.addEventListener("click",addToInvite)
              
                
            
  

 

//  });
    
//  p5.removeEventListener("click",a)
 
// }

// const gg=document.querySelector(".cg")
console.log(fff)
const d=(element)=>{

  const containBook=document.createElement("div");
 
   const book=document.createElement("div");
  book.classList.add("book");
 book.classList.add(`cover`)
 warp.appendChild(containBook);
//  
  containBook.classList.add(`book`)
   containBook.appendChild(book);
   const div=document.createElement("div")
   containBook.appendChild(div)
  const title=document.createElement("p");
  title.innerText=element.name;
  div.appendChild(title);
  const price=document.createElement("p");
  price.innerText=element.price;
  div.appendChild(price);
  const insertSal=document.createElement("p");
  insertSal.innerText="הוספה לסל";
  div.appendChild(insertSal)
  const buttom=document.createElement("input");
  buttom.type="checkbox"
  div.appendChild(buttom);
  buttom.onchange=()=>{
    const invite=sessionStorage.getItem("invention")
    let invt;
    if(invite)
      invt=JSON.parse(invite)
    else
      invt=[]
    invt.push(element)
    const str=JSON.stringify(invt)
    sessionStorage.setItem("invention",str)
    }
  
  const img=document.createElement("img")
  img.classList.add(`book`)
  book .appendChild(img)
  img.src=element.src
  // const arrr=[]
  // // fff.forEach(e=>{
  //   img.onclick=()=>{
  //     alert("f")
  //     arrr.push(e)
  //     alert("f")
  //   }
          
  // })
  
  }
 

 

//    img.classList.add(`cover`)
  // buttom.appendChild(insertSal);
  //          buttom.addEventListener("click",addToInvite)
        
              


 
 

 
   

p1.onclick=()=>{
  warp.innerHTML=""
  fff.forEach(element => {
    if(element.category==1){
      d(element)
    }
  });
  
 
 }
 p2.onclick=()=>{
 
  warp.innerHTML=""
  fff.forEach(element => {
    if(element.category==2){
      d(element)
    }
  });
 }
 p3.onclick=()=>{
  warp.innerHTML=""
  fff.forEach(element => {
    if(element.category==3){
      d(element)
    }
  });
 }
 p4.onclick=()=>{
  warp.innerHTML=""
  fff.forEach(element => {
    if(element.category==4){
      d(element)
    }
  });
 }
p60.onclick=()=>{
  warp.innerHTML=""
  fff.forEach(element => {
    if(element.category==6){
      d(element)
    }
  });
}
getFood()