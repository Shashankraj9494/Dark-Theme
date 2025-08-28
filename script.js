const modebtn = document.querySelector("button")


function themeblack(){
   document.body.style.backgroundColor="black"
   modebtn.style.backgroundColor ="white"
   modebtn.style.color ="black"
   modebtn.innerText ="Light Theme"
}

function themewhite(){
    document.body.style.backgroundColor="white"
    modebtn.style.backgroundColor ="black"
    modebtn.style.color ="white"
   modebtn.innerText ="Dark Theme"
}
