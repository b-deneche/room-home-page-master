/*menu button*/
const openMenu = document.querySelector("#open")
const closeMenu = document.querySelector("#close")
/*menu */
const ulLinks = document.querySelector(".links")
const navBar = document.querySelector(".nav-bar")

const liS = document.querySelectorAll("li");

/* section button */
const btnLeft = document.querySelectorAll(".left")
const btnright = document.querySelectorAll(".right")
console.log(btnright)   
/*sections*/
const sections = document.querySelectorAll(".sec")
console.log(sections)

/* open & close menu */
closeMenu.addEventListener('click', ()=>{
    liS.forEach((elmnt) =>{
        elmnt.classList.remove("visible");
        elmnt.classList.add("hidden");  
    })
    navBar.classList.replace("h-white","transparent");
    openMenu.classList.replace("hidden","visible")
    closeMenu.classList.replace("visible","hidden")
})

openMenu.addEventListener('click', ()=>{
liS.forEach((elmnt) =>{
        elmnt.classList.add("visible");
        elmnt.classList.remove("hidden");  
    })
    navBar.classList.replace("transparent","h-white");
    closeMenu.classList.replace("hidden","visible");
    openMenu.classList.replace("visible","hidden")
})


    let i = 1;
    btnright.forEach(element =>{
        element.addEventListener('click', ()=>{
            i = Math.abs(i++%3)
                console.log(i)
                sections.forEach(element =>{element.classList.add("hidden")})
                sections[(i++ % 3)].classList.remove("hidden")
        })
    })
    btnLeft.forEach(element =>{
        element.addEventListener('click', ()=>{
                console.log(i)
                sections.forEach(element =>{element.classList.add("hidden")})
                sections[(Math.abs(i--) % 3)].classList.remove("hidden")
                console.log(i)
        })
    })
