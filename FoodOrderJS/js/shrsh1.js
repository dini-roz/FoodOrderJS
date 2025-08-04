
const warp=document.querySelector(".warp")
const wau=document.querySelector(".body")
const dd=(element)=>{
warp.classList.remove(`we`)
    const containBook=document.createElement("div")
         
     const book=document.createElement("div");
     warp.appendChild(containBook)
    book.classList.add("book");
   book.classList.add(`cover`)

         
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
   
    
    const img=document.createElement("img")
    img.classList.add(`book`)
    book .appendChild(img)
    img.src=element.src
  
  
  //    img.classList.add(`cover`)
    // buttom.appendChild(insertSal);
    //          buttom.addEventListener("click",addToInvite)
          
                
  }
//   const z=document.createElement("a")
// wau.appendChild(z)
const botum=document.querySelector(".btn-icon-content")
const input=document.querySelector(".input")
const delitepic=(e)=>{

}
let x=0;
botum.onclick=()=>{


  // alert("f")
  // delitepic() 
  //   z.href=botum.onclick=()=>{
     
  //      dd(e)  
    

let y=0
 const  textf=input.value;
 console.log(textf)
    const ff=localStorage.getItem("foods")
    const fff=JSON.parse(ff)
    warp.innerHTML=""
    fff.forEach(e=> {
   

     
        if(e.name==textf){
      

         y++
         dd(e)
      
        
      }})
        if(y===0){
          warp.innerHTML=""
          alert("המוצר שחיפסת אינו קיים")
        }
      }
        
       ////
      //  function filterProducts() {
      //   var category = document.getElementById('category').value; // קיבלת את הקטגוריה שנבחרה
      //   var products = document.querySelectorAll('#productList li'); // קיבלת את כל המוצרים
    
        // fff.forEach(e>{

        
        //     // אם הקטגוריה היא "all", אז תראה את כל המוצרים
        //     if (category === 'all') {
        //       product.style.display = 'list-item';
        //   } else {
        //       // השווה את הקטגוריה של המוצר לקטגוריה שנבחרה
        //       if (product.getAttribute('data-category') === category) {
        //           product.style.display = 'list-item'; // הצג את המוצר
        //       } else {
        //           product.style.display = 'none'; // הסתר את המוצר
        //       }
        //   }
        // });
    
         
       
        
     
        
     
      
       
  
