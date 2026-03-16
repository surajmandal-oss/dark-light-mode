let model = document.getElementById("model");
let ldmode = document.getElementById("ldmode");
let sun = document.getElementById("sun");
let moon = document.getElementById("moon");

ldmode.addEventListener("click", function(){
    if(window.getComputedStyle(model).backgroundColor === "rgb(255, 255, 255)"){
        model.style.backgroundColor = "#000000";
        ldmode.style.backgroundColor = "rgb(12, 7, 38)";
        sun.style.display = "none";
        moon.style.display = "block";
        ldmode.addEventListener("mouseenter", () =>{
            ldmode.style.boxShadow = "0 0 20px #ffffff";
        });
        ldmode.addEventListener("mouseleave", () =>{
            ldmode.style.boxShadow = "none";
        });
    }
    else if(window.getComputedStyle(model).backgroundColor === "rgb(0, 0, 0)"){
        model.style.backgroundColor = "#ffffff";
        ldmode.style.backgroundColor = "#ffb300";
        sun.style.display = "block";
        moon.style.display = "none";
        ldmode.addEventListener("mouseenter", () =>{
            ldmode.style.boxShadow = "0 0 20px #000000";
        });
        ldmode.addEventListener("mouseleave", () =>{
            ldmode.style.boxShadow = "none";
        });
    }
});