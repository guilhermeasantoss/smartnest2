//fazer uma referencia a cada botão de navegação 
const start = document.getElementById("avancar");
const login = document.getElementsByTagName("input")[3];
const setvoltar = document.getElementById("setvoltar");

if(star!=start)
start.onclick =()=>{
    window.location.href="login.html";
}
if(login!=null)
login.onclick = () =>{
    window.location.href="salvarcomo.html"
}
if(setvoltar!=null)
setvoltar.onclick =() =>{
    window.location.href="index.html";
}
