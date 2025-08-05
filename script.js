const menuDOM = document.querySelector(".menu");
const lista = document.querySelector(".lista");


menuDOM.addEventListener("mouseover",function(){
    lista.style.visibility = "visible";
})

menuDOM.addEventListener("mouseout",function(){
    lista.style.visibility = "hidden";
})
