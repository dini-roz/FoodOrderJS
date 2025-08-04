const inv=document.querySelector('.invention')
const btn=document.querySelector('.forPay')
const invention=sessionStorage.getItem("invention")
const invnt=JSON.parse(invention)
 const d=(element)=>{
    const containBook=document.createElement("div");
     const book=document.createElement("div");
    book.classList.add("book");
   book.classList.add(`cover`)
   inv.appendChild(containBook);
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
    const btn=document.createElement("button");
    btn.innerText="להסרה";
    btn.classList.add('b')
    div.appendChild(btn)
    btn.onclick=()=>{
     invnt.splice(invnt.indexOf(element),1)
        const str=JSON.stringify(invnt)
        sessionStorage.setItem("invention",str)
        inv.innerHTML=""
      drow()
    }
    const img=document.createElement("img")
    img.classList.add(`book`)
    book .appendChild(img)
    img.src=element.src
}
const drow=()=>{

  invnt.forEach(element => {
     d(element)
  });

}

drow()