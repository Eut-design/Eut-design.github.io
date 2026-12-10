function changeTitleColor(){
   document.getElementById("pageTitle").classList.add("blue");
   document.getElementById("pageTitle").classList.remove("red");
}

function changeParagraph2(){
    document.getElementById("paragraph2").classList.add("bold");
}

function changeContent(){
    document.getElementById("paragraph1").innerHTML = "this content has been changed"
}